import type { Scene } from './explainer.ts';

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Only the storyboard filename can select an article folder. Never fall back across scopes. */
function sceneFile(slug: string, scene: Scene): string {
  if (!slugPattern.test(slug)) throw new Error(`Invalid article slug "${slug}".`);
  const name = scene.renderer ?? `shared/${scene.kind}`;
  const [scope, key, ...rest] = name.split('/');
  if (
    (scope !== 'shared' && scope !== 'article') ||
    !key ||
    !slugPattern.test(key) ||
    rest.length
  ) {
    throw new Error(`${slug}: invalid renderer "${name}". Use shared/<name> or article/<name>.`);
  }
  return scope === 'article' ? `./${slug}/${key}.tsx` : `./${key}.tsx`;
}

/** Use the same lookup in Studio, the CLI and tests without loading React in the site build. */
export function sceneRegistry<T>(files: Iterable<readonly [string, T]>) {
  const registry = new Map(files);
  return (slug: string, scene: Scene): T => {
    const file = sceneFile(slug, scene);
    const renderer = registry.get(file);
    if (renderer === undefined) {
      throw new Error(
        `${slug} — ${scene.heading}: missing renderer tools/explainers/scenes/${file.slice(2)}.`,
      );
    }
    return renderer;
  };
}

/** Check the renderer contract when Studio opens this article, including edited props. */
export function validateRenderer(
  scene: Scene,
  renderer:
    { kind: Scene['kind']; Component: unknown; validate?: (scene: Scene) => void } | undefined,
) {
  if (renderer?.kind !== scene.kind || typeof renderer.Component !== 'function') {
    throw new Error(
      `${scene.heading}: expected a ${scene.kind} renderer for ${scene.renderer ?? scene.kind}.`,
    );
  }
  renderer.validate?.(scene);
}
