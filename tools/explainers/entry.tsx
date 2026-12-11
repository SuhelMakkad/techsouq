import { useMemo } from 'react';
import { Composition, registerRoot } from 'remotion';

import { fontFaceRules } from '../../src/common/utils/licensed-fonts';
import {
  FPS,
  totalFrames,
  validateStory,
  type Explainer,
} from '../../src/modules/blog/utils/explainer';
import { sceneRegistry, validateRenderer } from '../../src/modules/blog/utils/scene-registry';
import { BlogFilm } from './film';
import type { SceneRenderer } from './scene-renderer';

// Remotion's Webpack bundler watches the same per-article storyboards that Astro discovers.
declare const require: {
  context<T>(
    path: string,
    recursive: boolean,
    match: RegExp,
  ): {
    keys(): string[];
    (path: string): T;
  };
};

const stories = require.context<{ default: Explainer }>(
  '../../src/modules/blog/explainers',
  false,
  /\.ts$/,
);
const scenes = require.context<{ default: SceneRenderer }>('./scenes', true, /\.tsx$/);
const resolve = sceneRegistry(
  scenes.keys().map((file) => [file, () => scenes(file).default] as const),
);

// Remotion serializes composition props. Keep React components in the bundle.
function Film({ slug, story }: { slug: string; story: Explainer }) {
  const renderers = useMemo(() => {
    validateStory(story);
    return story.scenes.map((scene) => {
      const load = resolve(slug, scene);
      const renderer = load();
      validateRenderer(scene, renderer);
      return renderer;
    });
  }, [slug, story]);
  return <BlogFilm story={story} renderers={renderers} />;
}

const fonts = require.context<string>('../../src/assets/fonts/roobert', false, /\.woff2$/);
const { css } = fontFaceRules(
  'Roobert',
  Object.fromEntries(fonts.keys().map((path) => [path, fonts(path)])),
);
if (css) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
}

function Studio() {
  return stories.keys().map((file) => {
    const slug = file.slice(2, -3);
    const story = stories(file).default;

    return (
      <Composition
        key={slug}
        id={slug}
        component={Film}
        defaultProps={{ slug, story }}
        durationInFrames={totalFrames(story)}
        width={1280}
        height={720}
        fps={FPS}
      />
    );
  });
}

registerRoot(Studio);
