import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const MAC_APPS = [
  'Google Chrome.app/Contents/MacOS/Google Chrome',
  'Chromium.app/Contents/MacOS/Chromium',
  'Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  'Brave Browser.app/Contents/MacOS/Brave Browser',
];

const PATH_NAMES = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'];

/** Where a Playwright download keeps its browser, relative to its `chromium-<revision>` folder. */
const PLAYWRIGHT_BUILDS = [
  'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  'chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  'chrome-mac/Chromium.app/Contents/MacOS/Chromium',
  'chrome-linux64/chrome',
  'chrome-linux/chrome',
];

function playwrightBrowsers(): string[] {
  const caches = [
    join(homedir(), 'Library/Caches/ms-playwright'),
    join(homedir(), '.cache/ms-playwright'),
  ];

  return caches.filter(existsSync).flatMap((cache) =>
    readdirSync(cache)
      .filter((entry) => /^chromium-\d+$/.test(entry))
      .sort()
      .reverse()
      .flatMap((entry) => PLAYWRIGHT_BUILDS.map((build) => join(cache, entry, build))),
  );
}

/**
 * Finds a Chromium-based browser to draw social images with: `CHROME_PATH` if it is set, then an
 * installed browser, then one downloaded by Playwright.
 */
export function findChrome(): string | undefined {
  const fromPath = (process.env.PATH ?? '')
    .split(delimiter)
    .flatMap((folder) => PATH_NAMES.map((name) => join(folder, name)));

  const candidates = [
    process.env.CHROME_PATH,
    ...MAC_APPS.map((app) => join('/Applications', app)),
    ...fromPath,
    ...playwrightBrowsers(),
  ];

  return candidates.find((candidate) => candidate !== undefined && existsSync(candidate));
}

/** Opens a page in headless Chrome with a throwaway profile, so no browser the user has open is touched. */
function openPage(chrome: string, html: string, flags: string[]): string {
  const folder = mkdtempSync(join(tmpdir(), 'techsouq-covers-'));
  const page = join(folder, 'page.html');

  writeFileSync(page, html);

  try {
    return execFileSync(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        `--user-data-dir=${join(folder, 'profile')}`,

        // Lets web fonts finish loading before the page is read or captured.
        '--virtual-time-budget=5000',
        ...flags,
        pathToFileURL(page).href,
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 120_000 },
    );
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

/** Returns the page's markup after its scripts have run. */
export function readPage(chrome: string, html: string): string {
  return openPage(chrome, html, ['--dump-dom']);
}

/** Captures the top-left `width` by `height` pixels of the page as a PNG file. */
export function capturePage(
  chrome: string,
  html: string,
  size: { width: number; height: number },
  output: string,
): void {
  openPage(chrome, html, [`--window-size=${size.width},${size.height}`, `--screenshot=${output}`]);
}
