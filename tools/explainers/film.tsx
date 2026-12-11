import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';

import {
  chapters,
  sceneFrames,
  type Explainer,
  type Scene,
} from '../../src/modules/blog/utils/explainer';
import { progress } from './progress';
import type { SceneRenderer, SceneProps } from './scene-renderer';
import './film.css';

interface Layer {
  scene: Scene;
  renderer: SceneRenderer;
}

function Sheet({ renderer, ...props }: SceneProps & Layer) {
  const { Component, background } = renderer;
  if (background !== 'grid') return <Component {...props} />;
  const { id } = props;

  return (
    <g>
      <defs>
        <radialGradient id={id + '-blue'} cx="76%" cy="35%" r="84%">
          <stop stopColor="#3276ff" />
          <stop offset="0.58" stopColor="#154dd3" />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
        <pattern id={id + '-grid'} width="46" height="46" patternUnits="userSpaceOnUse">
          <path d="M0 46 V0 H46" stroke="#fff" strokeOpacity="0.09" fill="none" />
          <circle r="2" fill="#fff" fillOpacity="0.24" />
        </pattern>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id}-blue)`} />
      <rect width="1280" height="720" fill={`url(#${id}-grid)`} />
      <Component {...props} />
    </g>
  );
}

interface ShotProps {
  current: Layer;
  previous?: Layer;
}

// Hold the preceding scene under the wipe. Captions and audio stay on their original cuts.
export function Picture({ current, previous, frame }: ShotProps & { frame: number }) {
  const { transition = 'rise' } = current.scene;
  const reveal = previous && transition !== 'cut' ? progress(frame, 0, 16) : 1;
  return (
    <svg
      className="film"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1280 720"
      width="1280"
      height="720"
    >
      {previous && reveal < 1 && (
        <>
          <Sheet {...previous} frame={sceneFrames(previous.scene) - 1} id="previous" />
          <clipPath id="wipe">
            {typeof transition === 'object' ? (
              <circle
                cx={transition.iris[0]}
                cy={transition.iris[1]}
                r={reveal * transition.iris[2]}
              />
            ) : (
              <rect width="1280" height="720" y={720 * (1 - reveal)} />
            )}
          </clipPath>
        </>
      )}
      <g clipPath={reveal < 1 ? 'url(#wipe)' : undefined}>
        <Sheet {...current} frame={frame} id="current" />
      </g>
    </svg>
  );
}

function Shot(props: ShotProps) {
  return <Picture {...props} frame={useCurrentFrame()} />;
}

export function BlogFilm({ story, renderers }: { story: Explainer; renderers: SceneRenderer[] }) {
  const shots = chapters(story).map((chapter, index) => ({
    ...chapter,
    layer: { scene: chapter.scene, renderer: renderers[index] },
  }));
  return (
    <AbsoluteFill>
      {story.audio && <Html5Audio src={staticFile(story.audio)} />}
      {story.sounds?.map((sound) => (
        <Sequence key={sound.file + sound.from} from={sound.from} layout="none">
          <Html5Audio src={staticFile(sound.file)} volume={sound.volume} />
        </Sequence>
      ))}
      {shots.map(({ scene, from, duration, layer }, index) => (
        <Sequence key={from} from={from} name={scene.heading} durationInFrames={duration}>
          <Shot current={layer} previous={shots[index - 1]?.layer} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
