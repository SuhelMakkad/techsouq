import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { fontFaceRules } from '../../../../common/utils/licensed-fonts.ts';
import { themeTokens, tokenDeclarations, tokensUsed } from './tokens.ts';

/** The repository root, so the generator works from any working directory. */
export const ROOT = fileURLToPath(new URL('../../../../../', import.meta.url));

const ROOBERT_FOLDER = 'src/assets/fonts/roobert';

/** The Latin files behind the families named in the site's font stacks. */
const SITE_FONTS = [
  {
    family: 'Figtree Variable',
    weight: '300 900',
    file: 'node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2',
  },
  {
    family: 'Inter Variable',
    weight: '100 900',
    file: 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  },
];

export interface SiteStyles {
  /** `@font-face` rules that load the site's fonts from disk. */
  fonts: string;

  /** The site's theme tokens as declarations for a `:root` rule. */
  tokens: string;

  /** The stylesheet shared by every cover. */
  cover: string;

  /** The family headings are drawn in: Roobert when its files are installed, otherwise Figtree. */
  displayFamily: string;
}

function roobertFiles(): Record<string, string> {
  const folder = join(ROOT, ROOBERT_FOLDER);

  if (!existsSync(folder)) return {};

  const files = readdirSync(folder).filter((file) => file.endsWith('.woff2'));

  return Object.fromEntries(files.map((file) => [file, pathToFileURL(join(folder, file)).href]));
}

/** Collects what a page outside the site needs to draw a cover the way the site does. */
export function siteStyles(): SiteStyles {
  const roobert = fontFaceRules('Roobert', roobertFiles());

  const siteFonts = SITE_FONTS.map(
    ({ family, weight, file }) =>
      `@font-face{font-family:'${family}';font-weight:${weight};src:url('${pathToFileURL(join(ROOT, file)).href}') format('woff2')}`,
  );

  const theme = readFileSync(join(ROOT, 'src/common/styles/global.css'), 'utf8');

  const cover = readFileSync(join(ROOT, 'src/modules/blog/lib/covers/cover.css'), 'utf8');
  const tokens = themeTokens(theme);

  // Only the tokens the covers read are carried along, so the files stay small.
  const used = Object.fromEntries(
    tokensUsed(cover)
      .filter((name) => name in tokens)
      .map((name) => [name, tokens[name]]),
  );

  return {
    fonts: [roobert.css, ...siteFonts].join('\n'),
    tokens: tokenDeclarations(used),
    cover,
    displayFamily: roobert.css ? 'Roobert' : 'Figtree Variable',
  };
}

/** The tokens and cover styles a cover file carries. Fonts are left out; see `coverSvg`. */
export function standaloneStylesheet(styles: SiteStyles): string {
  return `:root {\n${styles.tokens}\n}\n\n${styles.cover}`;
}

/** Wraps content in a bare page that carries the site's fonts, tokens and cover styles. */
export function pageHtml(styles: SiteStyles, body: string, script = ''): string {
  return [
    '<!doctype html>',
    '<html>',
    '<head>',
    '<meta charset="utf-8">',
    `<style>${styles.fonts}\n:root{${styles.tokens}}\n${styles.cover}\nhtml,body{margin:0}</style>`,
    '</head>',
    '<body>',
    body,
    '<pre id="cover-report" hidden></pre>',
    `<script>${script}</script>`,
    '</body>',
    '</html>',
  ].join('\n');
}

/** Reads the JSON a page script left in the report element. */
export function pageReport<T>(markup: string): T {
  const report = markup.match(/<pre id="cover-report"[^>]*>([\s\S]*?)<\/pre>/)?.[1];

  if (!report) throw new Error('The browser did not report back. Run the command again.');

  const decoded = report
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&amp;', '&');

  return JSON.parse(decoded) as T;
}
