/*
 * Draws the blog covers. Run it with `pnpm covers`, or `pnpm covers <slug>` for single articles.
 *
 * For each design in src/modules/blog/covers/ it writes the cover file the article's frontmatter
 * points to, checks in a browser that the text fits, and captures the 1200 by 630 social image.
 * `pnpm covers --metrics` first measures the site's fonts again, which is needed after a font
 * changes or Roobert is installed.
 */
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import sharp from 'sharp';

import { capturePage, findChrome, readPage } from './chrome.ts';
import type { CoverDesign } from './frame.ts';
import { measureFonts } from './measure-fonts.ts';
import { pageHtml, pageReport, ROOT, siteStyles, standaloneStylesheet } from './page.ts';

const DESIGNS = 'src/modules/blog/covers';
const COVERS = 'src/assets/blog';
const SOCIAL_IMAGES = 'public/images/blog';

/** How many covers share one browser capture. */
const SHEET = 10;

/** Reports each cover's text as the browser draws it, and which fonts it loaded to do so. */
const INSPECT = `
  document.fonts.ready.then(() => {
    const covers = [...document.querySelectorAll('svg[data-slug]')].map((cover) => ({
      slug: cover.dataset.slug,
      texts: [...cover.querySelectorAll('text')].map((node) => ({
        value: node.textContent,
        className: node.classList[0],
        size: Number(node.getAttribute('font-size')),
        width: node.getComputedTextLength(),
      })),
    }));

    const fonts = [...document.fonts]
      .filter((font) => font.status === 'loaded')
      .map((font) => font.family.replaceAll('"', ''));

    document.getElementById('cover-report').textContent = JSON.stringify({ covers, fonts });
  });
`;

interface Inspection {
  covers: {
    slug: string;
    texts: { value: string; className: string; size: number; width: number }[];
  }[];
  fonts: string[];
}

function fail(message: string): never {
  console.error(`\n${message}\n`);
  process.exit(1);
}

const flags = process.argv.slice(2).filter((argument) => argument.startsWith('--'));
const requested = process.argv.slice(2).filter((argument) => !argument.startsWith('--'));

const chrome = findChrome();

if (flags.includes('--metrics')) {
  if (!chrome) fail('Measuring fonts needs Chrome or Chromium. Install one, or set CHROME_PATH.');

  await measureFonts(chrome);
}

// The kit reads the font measurements, so it is loaded only once they are up to date.
const { coverArt, coverSvg, WIDTH, HEIGHT } = await import('./frame.ts');
const { DISPLAY_FAMILY } = await import('./metrics.ts');
const { CoverError, measure, ROLES } = await import('./text.ts');

const available = readdirSync(join(ROOT, DESIGNS))
  .filter((file) => file.endsWith('.ts'))
  .map((file) => file.replace(/\.ts$/, ''))
  .sort();

const unknown = requested.filter((slug) => !available.includes(slug));

if (unknown.length) {
  fail(`No cover design named ${unknown.join(', ')}. Designs live in ${DESIGNS}/<slug>.ts.`);
}

const slugs = requested.length ? requested : available;
const styles = siteStyles();
const stylesheet = standaloneStylesheet(styles);

if (styles.displayFamily !== DISPLAY_FAMILY) {
  fail(
    `Headings are now set in ${styles.displayFamily}, but the covers were measured for ${DISPLAY_FAMILY}. Run \`pnpm covers --metrics\` to measure the fonts again and redraw every cover.`,
  );
}

const covers: { slug: string; art: string; file: string }[] = [];
const problems: string[] = [];

for (const slug of slugs) {
  const module = await import(pathToFileURL(join(ROOT, DESIGNS, `${slug}.ts`)).href);
  const design = module.default as CoverDesign;

  try {
    covers.push({ slug, art: coverArt(design), file: coverSvg(design, stylesheet) });
  } catch (error) {
    if (!(error instanceof CoverError)) throw error;

    problems.push(`${slug}: ${error.message}`);
  }
}

if (problems.length) fail(problems.join('\n'));

for (const { slug, file } of covers) {
  writeFileSync(join(ROOT, COVERS, `${slug}.svg`), file);
}

console.log(`Wrote ${covers.length} cover ${covers.length === 1 ? 'file' : 'files'} to ${COVERS}`);

if (!chrome) {
  fail(
    'The social images were not drawn, because that needs Chrome or Chromium. Install one, or set CHROME_PATH, and run the command again.',
  );
}

const sheetOf = (items: typeof covers) =>
  items
    .map(
      ({ slug, art }) =>
        `<svg class="blog-cover" data-slug="${slug}" viewBox="0 0 ${WIDTH} ${HEIGHT}">${art}</svg>`,
    )
    .join('\n');

const inspection = pageReport<Inspection>(
  readPage(chrome, pageHtml(styles, sheetOf(covers), INSPECT)),
);

for (const family of [styles.displayFamily, 'Inter Variable']) {
  if (!inspection.fonts.includes(family)) {
    fail(`The browser did not load ${family}, so the covers would be drawn in the wrong font.`);
  }
}

const roles = Object.entries(ROLES) as [keyof typeof ROLES, (typeof ROLES)[keyof typeof ROLES]][];

for (const { slug, texts } of inspection.covers) {
  for (const { value, className, size, width } of texts) {
    const role = roles.find(([, { className: name }]) => name === className)?.[0];

    if (!role) {
      problems.push(`${slug}: "${value}" uses the class ${className}, which is not a text role.`);
      continue;
    }

    const expected = measure(value, role, size);

    if (width > expected + Math.max(1.5, expected * 0.01)) {
      problems.push(
        `${slug}: "${value}" is drawn ${Math.ceil(width - expected)} units wider than the kit measured.`,
      );
    }
  }
}

if (problems.length) {
  fail(
    `${problems.join('\n')}\n\nThe font measurements are out of date. Run \`pnpm covers --metrics\` to measure the fonts again and redraw every cover.`,
  );
}

const folder = mkdtempSync(join(tmpdir(), 'techsouq-cover-sheets-'));

try {
  for (let start = 0; start < covers.length; start += SHEET) {
    const sheet = covers.slice(start, start + SHEET);
    const capture = join(folder, `sheet-${start}.png`);

    capturePage(
      chrome,
      pageHtml(styles, sheetOf(sheet)),
      { width: WIDTH, height: HEIGHT * sheet.length },
      capture,
    );

    // A 256-colour palette halves the files, and the flat colours of a cover lose nothing to it.
    for (const [index, { slug }] of sheet.entries()) {
      await sharp(capture)
        .extract({ left: 0, top: index * HEIGHT, width: WIDTH, height: HEIGHT })
        .png({ palette: true, colours: 256, effort: 10 })
        .toFile(join(ROOT, SOCIAL_IMAGES, `${slug}.png`));
    }
  }
} finally {
  rmSync(folder, { recursive: true, force: true });
}

console.log(
  `Drew ${covers.length} social ${covers.length === 1 ? 'image' : 'images'} in ${SOCIAL_IMAGES}`,
);
