import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

import { coverArt, coverSvg, HEIGHT, WIDTH, type CoverDesign } from '../../lib/covers/frame.ts';
import { DISPLAY_FAMILY } from '../../lib/covers/metrics.ts';
import { ROOT, siteStyles, standaloneStylesheet } from '../../lib/covers/page.ts';
import { MONOGRAM } from '../../lib/covers/shapes.ts';
import { CoverError, fitText, measure, ROLES, wrap } from '../../lib/covers/text.ts';
import { themeTokens, tokensUsed } from '../../lib/covers/tokens.ts';

const REDRAW = 'Run `pnpm covers` to redraw the covers.';

/** The font weight each measured face is set in. */
const FACE_WEIGHTS = { display: '500', sans: '400', sansMedium: '500', sansSemibold: '600' };

const slugsIn = (folder: string, extension: string) =>
  readdirSync(join(ROOT, folder))
    .filter((file) => file.endsWith(extension))
    .map((file) => file.slice(0, -extension.length))
    .sort();

const articles = slugsIn('src/content/blog', '.mdx');
const slugs = slugsIn('src/modules/blog/covers', '.ts');

const designs = new Map<string, CoverDesign>();

for (const slug of slugs) {
  const module = await import(pathToFileURL(join(ROOT, `src/modules/blog/covers/${slug}.ts`)).href);

  designs.set(slug, module.default);
}

const styles = siteStyles();
const theme = readFileSync(join(ROOT, 'src/common/styles/global.css'), 'utf8');

/** Collects what a stylesheet declares for one selector, across every rule that names it. */
function declarations(stylesheet: string, selector: string): Record<string, string> {
  const rules = stylesheet.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g);
  const declared: Record<string, string> = {};

  for (const [, selectors, body] of rules) {
    const names = selectors.split(',').map((name) => name.trim());

    if (!names.includes(selector)) continue;

    for (const [, property, value] of body.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) {
      declared[property] = value.trim();
    }
  }

  return declared;
}

test('every article has a cover design, and every design has an article', () => {
  assert.deepEqual(slugs, articles);
});

test('each article points to its own cover file and social image', () => {
  for (const slug of articles) {
    const article = readFileSync(join(ROOT, `src/content/blog/${slug}.mdx`), 'utf8');

    assert.ok(article.includes(`heroImage: '../../assets/blog/${slug}.svg'`), slug);
    assert.ok(article.includes(`socialImage: '/images/blog/${slug}.png'`), slug);
  }
});

test('each cover file is the current drawing of its design', () => {
  const stylesheet = standaloneStylesheet(styles);

  for (const [slug, design] of designs) {
    const file = join(ROOT, `src/assets/blog/${slug}.svg`);

    assert.ok(existsSync(file), `${slug} has no cover file. ${REDRAW}`);
    assert.equal(
      readFileSync(file, 'utf8'),
      coverSvg(design, stylesheet),
      `The cover file for ${slug} is out of date. ${REDRAW}`,
    );
  }
});

test('each social image is a 1200 by 630 PNG', () => {
  for (const slug of slugs) {
    const file = join(ROOT, `public/images/blog/${slug}.png`);

    assert.ok(existsSync(file), `${slug} has no social image. ${REDRAW}`);

    // A PNG stores its width and height as the first two fields of its header chunk.
    const header = readFileSync(file).subarray(0, 24);

    assert.equal(header.toString('latin1', 1, 4), 'PNG', slug);
    assert.deepEqual([header.readUInt32BE(16), header.readUInt32BE(20)], [WIDTH, HEIGHT], slug);
  }
});

test('covers use only the kit’s text styles, at sizes that stay readable', () => {
  const classes = new Set(Object.values(ROLES).map((role) => role.className));

  for (const [slug, design] of designs) {
    const drawn = [...coverArt(design).matchAll(/<text class="([\w-]+)[^>]*font-size="([\d.]+)"/g)];

    assert.ok(drawn.length > 0, slug);

    for (const [, className, size] of drawn) {
      assert.ok(classes.has(className), `${slug} draws text as ${className}`);
      assert.ok(Number(size) >= 21, `${slug} draws text at ${size} units`);
    }
  }
});

test('cover text is measured from the font the headings are set in', () => {
  assert.equal(
    DISPLAY_FAMILY,
    styles.displayFamily,
    'The headings font changed. Run `pnpm covers --metrics` to measure it and redraw the covers.',
  );
});

test('measure adds up character widths and letter spacing', () => {
  const single = measure('A', 'title', 100);

  assert.ok(single > 0);
  assert.equal(measure('', 'title', 100), 0);

  assert.ok(Math.abs(measure('AA', 'title', 100) - single * 2) < 1e-9);
  assert.ok(Math.abs(measure('A', 'title', 50) - single / 2) < 1e-9);
});

test('measure rejects characters the fonts cannot draw', () => {
  assert.throws(() => measure('Upload → Preview', 'title'), CoverError);
  assert.throws(() => measure('Saved ✓', 'detail'), CoverError);

  assert.doesNotThrow(() => measure('15 × USD 45 = “USD 675” – café', 'detail'));
});

test('wrap keeps words whole and lines within the width', () => {
  const value = 'Agree what a CSV import will change';
  const width = measure('Agree what a CSV', 'detail', 24) + 1;

  const lines = wrap(value, 'detail', 24, width);

  assert.deepEqual(lines, ['Agree what a CSV', 'import will change']);
  assert.equal(lines.join(' '), value);
});

test('fitText shrinks text to fit, then asks for shorter text', () => {
  const value = 'Fix and retest';
  const full = measure(value, 'title', ROLES.title.size);

  assert.equal(fitText(value, 'title', full + 1).size, ROLES.title.size);

  const tight = fitText(value, 'title', full * 0.8);

  assert.ok(tight.size < ROLES.title.size);
  assert.ok(measure(value, 'title', tight.size) <= full * 0.8);

  assert.throws(() => fitText(value, 'title', full * 0.2), CoverError);
});

test('each text role is spaced and weighted the way its class is styled', () => {
  for (const [name, role] of Object.entries(ROLES)) {
    const declared = declarations(styles.cover, `.${role.className}`);

    assert.equal(declared['letter-spacing'], `${role.tracking}em`, name);
    assert.equal(declared['font-weight'], FACE_WEIGHTS[role.face], name);

    const stack = role.face === 'display' ? 'var(--font-display)' : 'var(--font-sans)';

    assert.equal(declared['font-family'], stack, name);
  }
});

test('the cover styles read only tokens the theme defines', () => {
  const tokens = themeTokens(theme);
  const own = new Set([...styles.cover.matchAll(/(--cover-[\w-]+)\s*:/g)].map(([, name]) => name));

  for (const name of tokensUsed(styles.cover)) {
    assert.ok(name in tokens || own.has(name), `${name} is not defined`);
  }
});

test('the site loads the cover styles', () => {
  assert.match(theme, /@import '\.\.\/\.\.\/modules\/blog\/lib\/covers\/cover\.css';/);
});

test('the mark on a cover is the site’s monogram', () => {
  const component = readFileSync(join(ROOT, 'src/common/components/monogram.astro'), 'utf8');
  const paths = [...component.matchAll(/\sd="([^"]+)"/g)].map(([, path]) => path);

  assert.deepEqual(MONOGRAM, paths);
});
