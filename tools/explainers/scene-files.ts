import { readdirSync } from 'node:fs';
import { sep } from 'node:path';

import { sceneRegistry } from '../../src/modules/blog/utils/scene-registry.ts';
import type { Explainer } from '../../src/modules/blog/utils/explainer.ts';

// Node cannot import TSX directly. Verify exact filenames before launching a browser.
export function checkSceneFiles(slug: string, story: Explainer) {
  const files = readdirSync(new URL('./scenes/', import.meta.url), {
    recursive: true,
    encoding: 'utf8',
  });
  const resolve = sceneRegistry(
    files
      .filter((file) => file.endsWith('.tsx'))
      .map((file) => [`./${file.split(sep).join('/')}`, true] as const),
  );
  for (const scene of story.scenes) resolve(slug, scene);
}
