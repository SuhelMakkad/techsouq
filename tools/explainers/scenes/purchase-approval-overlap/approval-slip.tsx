import type { ApprovalScene } from '../../../../src/modules/blog/explainers/purchase-approval-overlap';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const ink = '#101a34';
const blue = '#154dd3';
const gold = '#ffbb3e';

type Action = NonNullable<ApprovalScene['cues'][number]['action']>;
type Mark = 'signed' | 'away' | 'used' | 'question';

interface EntryProps {
  name: string;
  x: number;
  y: number;
  mark?: Mark;
  amount?: number;
}

function Entry({ name, x, y, mark, amount = 0 }: EntryProps) {
  const signed = mark === 'signed';
  const removed = mark === 'away' || mark === 'used';
  const color = signed ? 'white' : ink;

  const notes = { signed: 'Signed', away: 'Away', used: 'Signed first', question: 'First?' };
  const length = name === 'Sam' ? 118 : name === 'Lee' ? 98 : 67;

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="468" height="91" rx="18" fill="#edf2fc" />
      {mark && (
        <rect
          width="468"
          height="91"
          rx="18"
          fill={signed ? blue : gold}
          opacity={signed ? 1 : amount}
        />
      )}

      <rect
        x="24"
        y="24"
        width="43"
        height="43"
        rx="10"
        fill="none"
        stroke={color}
        strokeWidth="4"
      />
      {signed && (
        <path
          d="M32 45 l10 10 23 -27"
          pathLength="1"
          stroke="white"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1"
          strokeDashoffset={1 - amount}
        />
      )}

      {removed && (
        <path
          d="M36 36 l19 19 m-19 0 19 -19"
          stroke={ink}
          strokeWidth="5"
          strokeLinecap="round"
          opacity={amount}
        />
      )}
      <Label x={91} y={64} size={52} color={color} weight={650}>
        {name}
      </Label>
      {removed && (
        <path
          opacity={amount}
          d={`M88 48 l${length * amount} -6`}
          stroke={ink}
          strokeWidth="5"
          strokeLinecap="round"
        />
      )}

      {mark && (
        <g opacity={amount}>
          <Label x={440} y={60} size={40} color={color} align="end">
            {notes[mark]}
          </Label>
        </g>
      )}
    </g>
  );
}

function ApprovalSlip({ scene, frame, id }: SceneProps<ApprovalScene>) {
  const { order } = scene.data;
  const example = order === 'example';
  const fresh = order === 'fresh';

  const at = (action: Action) => actionFrames(scene, action)[0] ?? Infinity;
  const active = (action: Action) => frame >= at(action);
  const draw = (start: number) => (frame < start ? 0 : progress(frame, start, start + 15));

  const first = draw(at('first'));
  const second = draw(at('second'));
  const away = example ? draw(at('leave')) : fresh ? 1 : draw(0);

  const exclude = draw(example ? at('exclude') : at('first') + 16);
  const question = active('predict') && !active('first');
  const heading = question ? 'Can Sam go first?' : scene.heading;

  const background = `${id}-approval-${order}`;

  let message = 'Purchase order';
  if (!example || active('people')) message = 'Two different people';
  if (active('shop')) message = 'Shop checks quantities';
  if (active('finance')) message = 'Finance approves the spend';
  if (active('leave')) message = 'Lee is away';

  if (active('first')) message = fresh ? 'Jo signed for the shop' : 'Sam signed for the shop';
  if (active('exclude')) message = 'Sam can only sign once';
  if (active('hold')) message = 'On hold. Nobody left in Finance.';

  if (active('second')) message = fresh ? 'Jo first, then Sam' : 'Sam first, then Lee';
  if (active('check')) message = 'Who can still sign second?';

  return (
    <>
      <defs>
        <radialGradient id={background} cx="72%" cy="22%" r="95%">
          <stop stopColor="#3276ff" />
          <stop offset="0.56" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${background})`} />

      <Label x={640} y={92} display size={82} align="middle" color="white">
        {heading}
      </Label>

      <rect x="68" y="137" width="1144" height="319" rx="32" fill={ink} opacity="0.35" />
      <rect x="68" y="128" width="1144" height="319" rx="32" fill="white" />
      <path d="M640 140 V435" stroke="#bccce8" strokeDasharray="9 10" strokeWidth="3" />

      <circle cx="640" cy="179" r="31" fill={ink} />
      <path
        d="M624 179 h32 m-14 -14 14 14 -14 14"
        stroke="white"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <Label
        x={355}
        y={196}
        size={55}
        display
        align="middle"
        color={active('shop') && !active('finance') ? blue : ink}
      >
        Shop
      </Label>
      <Label
        x={925}
        y={196}
        size={55}
        display
        align="middle"
        color={active('finance') && !active('leave') ? blue : ink}
      >
        Finance
      </Label>

      <Entry
        x={121}
        y={225}
        name="Jo"
        mark={order === 'reverse' ? 'away' : first && fresh ? 'signed' : undefined}
        amount={fresh ? first : away}
      />
      <Entry
        x={691}
        y={225}
        name="Lee"
        mark={order !== 'reverse' ? 'away' : second ? 'signed' : undefined}
        amount={order === 'reverse' ? second : away}
      />

      <Entry
        x={121}
        y={328}
        name="Sam"
        mark={question ? 'question' : first && !fresh ? 'signed' : undefined}
        amount={question ? draw(at('predict')) : first}
      />
      <Entry
        x={691}
        y={328}
        name="Sam"
        mark={fresh && second ? 'signed' : !fresh && exclude ? 'used' : undefined}
        amount={fresh ? second : exclude}
      />

      <Label
        x={640}
        y={530}
        display
        size={55}
        align="middle"
        color={active('hold') ? gold : 'white'}
      >
        {message}
      </Label>
    </>
  );
}

export default {
  kind: 'custom',
  Component: ApprovalSlip,
  validate(scene) {
    const actions: Action[] =
      scene.data.order === 'example'
        ? ['people', 'shop', 'finance', 'leave', 'predict', 'first', 'exclude', 'hold']
        : ['first', 'second'];

    if (scene.data.order === 'reverse') actions.push('check');
    const actual = scene.cues.flatMap(({ action }) => (action ? [action] : []));

    if (actions.join() !== actual.join()) throw new Error('Check the order of the approval cues.');
  },
} satisfies SceneRenderer<ApprovalScene>;
