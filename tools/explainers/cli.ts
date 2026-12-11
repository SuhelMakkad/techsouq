import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';

import { findChrome } from '../../src/modules/blog/lib/covers/chrome.ts';
import { captions, validateStory, type Explainer } from '../../src/modules/blog/utils/explainer.ts';
import { checkSceneFiles } from './scene-files.ts';

const [slug] = process.argv.slice(2);
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? '')) {
  throw new Error('Use pnpm video:render <article-slug>.');
}

const dir = import.meta.dirname;
const { default: story }: { default: Explainer } = await import(
  `../../src/modules/blog/explainers/${slug}.ts`
);
validateStory(story);
checkSceneFiles(slug, story);
const vtt = captions(story);

const require = createRequire(import.meta.url);
const cli = join(dirname(require.resolve('@remotion/cli/package.json')), 'remotion-cli.js');
const target = resolve(dir, '../../public/videos/blog', slug);
mkdirSync(target, { recursive: true });

const cache = resolve(dir, '../../.astro');
mkdirSync(cache, { recursive: true });
const staging = mkdtempSync(join(cache, 'video-render-'));

const chrome = findChrome();
const browser = chrome ? [`--browser-executable=${chrome}`] : [];

function run(command: string, file: string, flags: string[]) {
  const args = [cli, command, 'entry.tsx', slug, join(staging, file), ...flags, ...browser];
  execFileSync(process.execPath, args, { cwd: dir, stdio: 'inherit' });
}

try {
  run('still', 'poster.jpg', [`--frame=${story.posterFrame}`]);
  run('render', 'explainer.mp4', [
    '--codec=h264',
    '--pixel-format=yuv420p',
    '--audio-bitrate=128k',
    '--image-format=png',
  ]);
  writeFileSync(join(staging, 'captions.vtt'), vtt);

  for (const file of ['poster.jpg', 'captions.vtt', 'explainer.mp4']) {
    renameSync(join(staging, file), join(target, file));
  }
} finally {
  rmSync(staging, { recursive: true, force: true });
}
