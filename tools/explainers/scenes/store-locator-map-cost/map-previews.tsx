import type { LocatorScene } from '../../../../src/modules/blog/explainers/store-locator-map-cost';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const ink = '#0e1428';
const blue = '#164dd0';
const gold = '#ffb938';

type Cue = NonNullable<LocatorScene['cues'][number]['action']>;

function StreetMap({ id, split }: { id: string; split: number }) {
  // Three adjacent sections share the same street grid and river at the joins.
  return (
    <g transform="translate(640 175)">
      <defs>
        <clipPath id={id}>
          <rect x="-161" width="322" height="182" rx={22 * split} />
        </clipPath>
      </defs>

      {['A', 'B', 'C'].map((shop, i) => (
        <g key={shop} transform={`translate(${(i - 1) * (320 + 54 * split)} 0)`}>
          <g clipPath={`url(#${id})`}>
            <rect x="-161" width="322" height="182" fill="#e1e9ff" />
            <rect x={i === 1 ? 74 : -143} y="15" width="86" height="69" rx="13" fill="#a3ddca" />

            <path
              d="M-160 66H160 M-160 134H160 M-64 0V182 M90 0V182 M-155 172L62 -8"
              stroke="white"
              strokeWidth="13"
            />
            <path
              d="M-165 116 C-58 116 63 202 165 116"
              fill="none"
              stroke="#8fc8ff"
              strokeWidth="16"
            />
            <path d="M-160 34H-95L-24 142H160" fill="none" stroke="#fff" strokeWidth="8" />
          </g>

          <g transform={`translate(${[37, -35, 12][i]} ${[76, 64, 88][i]})`}>
            <path
              d="M0 68C-9 55 -44 23 -44 0a44 44 0 1 1 88 0C44 23 9 55 0 68"
              fill={ink}
              stroke="white"
              strokeWidth="5"
            />
            <Label size={44} weight={700} x={0} y={15} align="middle" color="white">
              {shop}
            </Label>
          </g>
        </g>
      ))}
    </g>
  );
}

function MapPreviews({ scene, frame, id }: SceneProps<LocatorScene>) {
  const { layout } = scene.data;
  const at = (cue: Cue) => actionFrames(scene, cue)[0] ?? Infinity;
  const shown = (cue: Cue) => frame >= at(cue);

  const direct = layout === 'direct';
  const shared = layout === 'shared';
  const combined = shared && shown('combine');

  const split = direct
    ? 1 - progress(frame, at('count'), at('count') + 24)
    : shared
      ? 1 - progress(frame, at('combine'), at('combine') + 24)
      : progress(frame, 0, 24);

  let detail = 'Three shops in one city';
  let result = 'Which costs less?';

  if (direct) {
    if (shown('visits')) detail = 'Global pay-as-you-go rates';
    if (shown('free')) result = '10,000 free of each kind';

    if (shown('count')) {
      detail = shown('included') ? '20,000 loads − 10,000 free' : '20,000 interactive loads';
      result = 'One map per visit';
    }

    if (shown('rate')) result = '10 × $7';
    if (shown('cost')) result = '10 × $7 = $70';
  } else if (shared) {
    detail = combined ? '20,000 images − 10,000 free' : '4,000 opens still free';
    result = combined ? 'One image per visit' : 'Same shops, fewer images?';

    if (shown('cost')) result = '10 × $2 + $0 = $20';
  } else {
    detail = shown('count') ? '3 × 20,000 = 60,000 images' : 'One image per shop';
    result = 'Interactive first costs $70';

    if (shown('free')) detail = '60,000 images − 10,000 free';
    if (shown('rate')) result = '50 × $2';
    if (shown('cost')) result = '50 × $2 = $100';

    if (shown('opens')) detail = 'Both preview layouts get 4,000 opens';
    if (shown('included')) result = '$100 + $0 = $100';
  }

  const field = `${id}-field-${layout}`;
  const title = direct && shown('count') ? 'Interactive map first' : scene.heading;
  const context =
    direct && !shown('visits') ? 'Illustrative Google Maps costs' : '20,000 visits a month  ·  USD';
  const reveal = shown('cost') ? progress(frame, at('cost'), at('cost') + 14) : 0;

  return (
    <>
      <defs>
        <radialGradient id={field} cx="70%" cy="22%" r="96%">
          <stop stopColor="#3173fa" />
          <stop offset="0.55" stopColor={blue} />
          <stop offset="1" stopColor="#0f37a8" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${field})`} />

      <Label x={640} y={90} size={80} display align="middle" color="white">
        {title}
      </Label>
      <Label x={640} y={143} size={38} align="middle" color="white">
        {context}
      </Label>

      <StreetMap id={`${id}-streets-${layout}`} split={split} />
      <Label x={640} y={421} size={46} align="middle" color="white">
        {detail}
      </Label>

      <g transform={`translate(0 ${shown('cost') ? 12 * (1 - reveal) : 0})`}>
        <rect
          x="222"
          y="452"
          rx="26"
          width="836"
          height="92"
          fill={layout === 'three' && shown('cost') ? gold : 'white'}
        />
        <Label
          x={640}
          y={516}
          size={55}
          weight={700}
          align="middle"
          color={shared && shown('cost') ? blue : ink}
        >
          {result}
        </Label>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: MapPreviews,
  validate(scene) {
    const actions = {
      direct: ['visits', 'free', 'count', 'included', 'rate', 'cost'],
      three: ['count', 'free', 'rate', 'cost', 'opens', 'included'],
      shared: ['combine', 'cost'],
    };

    const cues = scene.cues.flatMap(({ action }) => (action ? [action] : []));

    if (cues.join() !== actions[scene.data.layout].join()) {
      throw new Error('Map preview cues must follow the cost comparison.');
    }
  },
} satisfies SceneRenderer<LocatorScene>;
