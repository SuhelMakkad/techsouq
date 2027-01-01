import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const cues = {
  paired: ['group', 'total'],
  mixed: ['swap', 'guess', 'expand', 'total', 'split', 'price'],
  quote: ['offer', 'spare', 'divide', 'keep'],
  busier: ['more', 'buy'],
} as const;

type View = keyof typeof cues;
type Dispatch = CustomScene<{ view: View }, (typeof cues)[View][number]>;
type Props = SceneProps<Dispatch>;

const ink = '#101a34';
const blue = '#154dd3';
const gold = '#ffbb3e';

function motion({ scene, frame }: Props) {
  return (name: Dispatch['cues'][number]['action'], delay = 0, duration = 16) => {
    if (!name) return 0;
    const [at] = actionFrames(scene, name);
    if (at === undefined) return 0;

    return progress(frame, at + delay, at + delay + duration);
  };
}

const x = (column: number) => 250 + column * 105;
const y = (row: number) => 208 + row * 92;
const vans = ['A', 'B', 'C', 'D'];

function Roster(props: Props) {
  const mixed = props.scene.data.view === 'mixed';
  const move = motion(props);

  const swap = move('swap', 2, 29);
  const split = move('split', 4, 18);
  const total = move('total');

  const top = mixed ? move('expand') : move('group');
  const bottom = mixed ? move('expand', 32) : move('group', 43);
  const columns = [0, 1, 2, 3];

  // Only B and D exchange eligibility. Each dot stays with its own van.
  const jobs = [
    [0, 1],
    [2 * swap, 1],
    [2, 3],
    [2 - 2 * swap, 3],
  ];
  const extra = [
    [0, 2],
    [1, 0],
    [2, 0],
    [3, 2],
  ];

  const headline = split ? 'One per van' : mixed ? 'Mixed lists' : 'Paired lists';
  const answer = mixed && !split ? '12 returned' : '8 returned';

  return (
    <>
      <rect x={60} y={50} width={592} height={498} rx={38} fill="white" />
      <Label x={130} y={116} size={32} align="middle">
        Van
      </Label>

      {vans.map((van, i) => (
        <g key={van}>
          <Label x={x(i)} y={121} size={45} align="middle">
            {String(i + 1)}
          </Label>
          <Label x={130} y={y(i) + 15} size={44} align="middle">
            {van}
          </Label>

          {columns.map((column) => (
            <rect
              key={column}
              x={x(column) - 47}
              y={y(i) - 39}
              rx={14}
              width={94}
              height={78}
              fill="#eef3ff"
            />
          ))}
        </g>
      ))}

      <g stroke={blue} strokeWidth={6} fill="#cdddff">
        <rect
          x={202}
          y={168}
          width={mixed ? 306 : 201}
          height={172}
          rx={17}
          opacity={top * (1 - split)}
        />

        <g opacity={bottom * (1 - split)}>
          <rect x={412} y={352} width={201} height={172} rx={17} />

          {/* The second mixed call covers pickups 1, 3 and 4. Skip column 2. */}
          {mixed && (
            <>
              <rect x={202} y={352} width={96} height={172} rx={17} />
              <path d="M298 438H412" strokeDasharray="9 8" />
            </>
          )}
        </g>
      </g>

      {jobs.map((pair, row) => (
        <g key={row}>
          {pair.map((column, index) => {
            const moving = index === 0 && (row === 1 || row === 3);
            const lift = moving ? Math.sin(Math.PI * swap) : 0;

            return (
              <g key={index} transform={`translate(${x(column)} ${y(row) - 43 * lift})`}>
                <rect x={-46} y={-38} width={92} height={76} rx={14} fill={blue} opacity={split} />
                <circle r={21} fill={ink} stroke="white" strokeWidth={Math.max(lift, split) * 5} />
              </g>
            );
          })}
        </g>
      ))}

      {mixed &&
        extra.map(([row, col]) => (
          <g
            key={row}
            opacity={(row < 2 ? top : bottom) * (1 - split)}
            transform={`translate(${x(col)} ${y(row)})`}
          >
            <circle r={29} fill={gold} />
            <path d="M-13 0H13M0 -13V13" stroke={ink} strokeWidth={7} strokeLinecap="round" />
          </g>
        ))}

      <Label x={725} y={135} size={83} color="white" display>
        {headline}
      </Label>
      <Label x={728} y={208} size={43} color="white">
        {mixed && total && !split ? '4 extra routes' : '4 vans × 4 pickups'}
      </Label>
      <circle cx={751} cy={278} r={18} fill={ink} stroke="white" strokeWidth={3} />
      <Label x={794} y={293} size={45} color="white">
        8 needed
      </Label>

      <Label x={728} y={387} size={54} color="white" display>
        {split ? '4 calls' : mixed && move('guess') && !top ? '2 calls. How many?' : '2 calls'}
      </Label>

      {top > 0 && !total && (
        <Label x={728} y={488} size={66} color="white" display>
          {mixed ? (bottom ? '6 + 6' : '6') : bottom ? '4 + 4' : '4'}
        </Label>
      )}

      <g opacity={total}>
        <rect
          x={723}
          y={418}
          width={484}
          height={110}
          rx={22}
          fill={mixed && !split ? gold : 'white'}
        />
        <Label x={965} y={489} size={53} align="middle" display>
          {move('price') ? 'Save $0.02 here' : answer}
        </Label>
      </g>
    </>
  );
}

function Quote(props: Props) {
  const move = motion(props);
  const more = props.scene.data.view === 'busier';
  const covered = more ? 1 : move('divide', 41, 24);

  const buy = move('buy');
  const keep = move('keep');
  const spare = move('spare');

  const caption = more ? '2,000 mixed refreshes' : '1,500 mixed refreshes';
  const slide = move('more', 1, 22);
  const offer = move('offer');

  let heading = '$30 before spare calls';
  let detail = offer ? 'Upgrade for $25?' : 'Two calls every time';

  if (spare) {
    heading = covered ? '1,000 ÷ 2 = 500 covered' : '6,000 included − 5,000 reserved';
    detail = covered ? '2 extra calls per refresh' : '1,000 spare calls';
  }

  if (keep) {
    heading = '$20 left to save';
    detail = 'Keep the current plan';
  }

  if (more) {
    heading = 'After spare calls';
    detail = buy ? '$30 saved − $25 upgrade = $5 ahead' : 'Worth $25 now?';
  }

  return (
    <>
      <Label x={640} y={98} size={81} display align="middle" color="white">
        {caption}
      </Label>
      <Label x={640} y={164} size={40} align="middle" color="white">
        {'2,500 total this month · $0.02 per mixed refresh'}
      </Label>

      {[0, 1, 2, 3].map((i) => {
        const show =
          i === 3
            ? move('more', 4, 24)
            : more
              ? 1
              : progress(props.frame, 12 + i * 10, 28 + i * 10);
        const included = i === 0 && covered > 0;

        return (
          <g
            key={i}
            opacity={show}
            transform={`translate(${354 + i * 286 - 143 * slide} ${212 + 20 * (1 - show)})`}
          >
            <rect x={-127} width={254} height={161} rx={24} fill={included ? gold : 'white'} />
            <Label x={0} y={69} size={64} display align="middle">
              500
            </Label>
            <path
              d="M-105 89H105"
              stroke={ink}
              strokeOpacity={0.25}
              strokeWidth={2}
              strokeDasharray="8 7"
            />
            <Label x={0} y={139} size={40} align="middle">
              {included ? 'Covered' : '$10'}
            </Label>
          </g>
        );
      })}

      <Label display x={640} y={463} size={56} align="middle" color="white">
        {heading}
      </Label>

      <Label x={640} y={535} size={46} align="middle" color="white">
        {detail}
      </Label>
    </>
  );
}

function VanLists(props: Props) {
  const view = props.scene.data.view;
  const field = `${props.id}-${view}-field`;

  return (
    <>
      <defs>
        <radialGradient id={field} cx="75%" cy="22%" r="86%">
          <stop stopColor="#2b72ff" />
          <stop offset="0.58" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
      </defs>

      <rect width={1280} height={720} fill={`url(#${field})`} />
      {view === 'quote' || view === 'busier' ? <Quote {...props} /> : <Roster {...props} />}
    </>
  );
}

export default {
  kind: 'custom',
  Component: VanLists,

  validate(scene) {
    const expected = cues[scene.data.view];
    const actions = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));

    if (!expected || actions.join() !== expected.join()) {
      throw new Error('The dispatch view needs its matching sequence of cues.');
    }
  },
} satisfies SceneRenderer<Dispatch>;
