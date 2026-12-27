import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const actions = {
  start: ['family', 'pairs', 'fit', 'offer'],
  third: ['third', 'spare', 'wait'],
  fourth: ['fourth', 'empty', 'both'],
  compare: ['remove', 'common', 'fixed', 'now'],
};

type Tour = CustomScene<{ mode: keyof typeof actions }>;
type Party = 'A' | 'B' | 'C';

const navy = '#101a34';
const gold = '#ffbf47';
const blue = '#154dd3';
const pitch = 160;

function Ticket({ party, highlight = false }: { party: Party; highlight?: boolean }) {
  const count = party === 'A' ? 3 : 2;
  const width = count * pitch - 12;
  const dark = party === 'C' || highlight;
  const ink = dark ? 'white' : navy;

  return (
    <g>
      <rect y="6" width={width} height="108" rx="22" fill={navy} opacity="0.28" />
      <rect width={width} height="108" rx="22" fill={dark ? navy : 'white'} />

      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${i * pitch} 0)`}>
          {i > 0 && (
            <path d="M-6 8V100" stroke={ink} strokeWidth="3" strokeDasharray="6 7" opacity="0.32" />
          )}

          <circle cx="43" cy="36" r="16" fill={dark ? 'white' : blue} />
          <path d="M15 83 Q15 58 43 58 T71 83 Z" fill={dark ? 'white' : blue} />
          <Label x={88} y={75} display size={60} color={ink}>
            {party}
          </Label>
        </g>
      ))}
    </g>
  );
}

function Compare({ step }: { step: (action: string) => number }) {
  const remove = step('remove');
  const selected = step('common') > 0.5;
  const note = step('now') ? 'Offer B two seats now' : 'Fixed list · Protected seats';

  return (
    <>
      {[2, 3, 4].map((n, i) => {
        const y = 133 + i * 132 - (i - 1) * 50 * remove;

        return (
          <g key={n} transform={`translate(165 ${y})`} opacity={n === 3 ? 1 - remove : 1}>
            <Label x={0} y={72} size={56} color="white">
              {n + ' seats'}
            </Label>
            <g transform="translate(300 0)">
              <Ticket party={n === 3 ? 'A' : 'B'} highlight={selected} />
            </g>

            {n === 4 && (
              <g transform="translate(620 0)">
                <Ticket party="C" />
              </g>
            )}
          </g>
        );
      })}

      <g opacity={step('fixed')}>
        <Label x={640} y={539} size={52} align="middle" color="white">
          {note}
        </Label>
      </g>
    </>
  );
}

function Passengers({ scene, frame, id }: SceneProps<Tour>) {
  const { mode } = scene.data;
  const sky = id + '-' + mode;
  const start = mode === 'start';
  const fourth = mode === 'fourth';

  function step(action: string) {
    const [from] = actionFrames(scene, action);
    return from === undefined ? 0 : progress(frame, from, from + 18);
  }

  const three = fourth ? 1 : step('third');
  const family = fourth ? 1 - step('both') : step('wait');
  const b = start ? step('offer') : fourth ? step('both') : 1 - family;
  const spare = fourth ? step('empty') * family : step('spare') * b;
  const total = fourth ? 4 : three ? 3 : 2;

  const result =
    spare > 0.5
      ? 'One spare'
      : family > 0.5
        ? 'Family A'
        : b > 0.5
          ? fourth
            ? 'B and C'
            : 'Couple B'
          : 'Who fits?';

  return (
    <>
      <defs>
        <radialGradient id={sky} cx="76%" cy="35%" r="84%">
          <stop stopColor="#3276ff" />
          <stop offset="0.58" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={'url(#' + sky + ')'} />

      <Label x={640} y={93} size={80} display align="middle" color="white">
        {scene.heading}
      </Label>

      {mode === 'compare' ? (
        <Compare step={step} />
      ) : (
        <>
          {(['A', 'B', 'C'] as const).map((name, i) => {
            const x = [66, 560, 894][i];
            const center = name === 'A' ? 234 : 154;
            const chosen = name === 'A' ? family : name === 'B' ? b : step('both');
            const focus =
              name === 'A' ? step('family') - step('pairs') : step('pairs') - step('fit');
            const dim = start && step('fit') && name !== 'B';

            return (
              <g key={name} transform={`translate(${x} ${187 - 7 * focus})`}>
                <Label x={center} y={-20} align="middle" size={43} color="white">
                  {['Family of 3', 'First pair', 'Next pair'][i]}
                </Label>
                <g opacity={dim ? 0.55 : 1 - chosen * 0.48}>
                  <Ticket party={name} />
                </g>
              </g>
            );
          })}

          <g transform="translate(68 383)">
            <Label x={0} y={40} size={62} display color="white">
              {total + ' seats'}
            </Label>
            <Label x={0} y={106} size={50} color={spare > 0.5 ? gold : 'white'}>
              {result}
            </Label>
          </g>

          {[0, 1, 2, 3].map((i) => (
            <g
              key={i}
              transform={`translate(${500 + i * pitch} 389)`}
              opacity={i < 2 ? 1 : i === 2 ? three : step('fourth')}
            >
              <rect
                width="148"
                height="108"
                rx="22"
                stroke="white"
                strokeWidth="4"
                strokeDasharray="10 9"
                fill={navy}
                fillOpacity="0.22"
              />
              <path d="M46 52H102M74 24V80" stroke="white" strokeWidth="7" strokeLinecap="round" />

              {i === total - 1 && (
                <g opacity={spare}>
                  <rect width="148" height="108" rx="22" fill={gold} />
                  <Label x={74} y={67} size={38} align="middle">
                    Empty
                  </Label>
                </g>
              )}
            </g>
          ))}

          <g opacity={b} transform={`translate(${500 + 60 * (1 - b)} ${389 - 202 * (1 - b)})`}>
            <Ticket party="B" highlight />
          </g>
          <g
            opacity={family}
            transform={`translate(${500 - 434 * (1 - family)} ${389 - 202 * (1 - family)})`}
          >
            <Ticket party="A" />
          </g>
          <g opacity={step('both')} transform={`translate(820 ${389 - 202 * (1 - step('both'))})`}>
            <Ticket party="C" />
          </g>
        </>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: Passengers,
  validate(scene) {
    const order = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));
    if (order.join() !== actions[scene.data.mode]?.join()) {
      throw new Error('The tour needs its group and seat cues in order.');
    }
  },
} satisfies SceneRenderer<Tour>;
