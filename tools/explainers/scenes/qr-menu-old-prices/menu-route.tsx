import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const actions = {
  table: ['change', 'current', 'guess'],
  redirect: ['directions', 'request', 'send', 'price'],
  both: ['stop', 'miss', 'price'],
  check: ['compare', 'cover'],
} as const;

type Mode = keyof typeof actions;
type Action = (typeof actions)[Mode][number];
type Menu = CustomScene<{ mode: Mode }, Action>;

const ink = '#101a34';
const gold = '#ffbb3e';
const blue = '#154dd3';

function Soup() {
  return (
    <g transform="translate(0 153)">
      <ellipse cy="48" rx="68" ry="10" fill={ink} opacity=".11" />
      <path d="M-74 -4 Q-64 51 0 51 T74 -4" fill={blue} />
      <ellipse cy="-4" rx="74" ry="25" fill={ink} />
      <ellipse cy="1" rx="61" ry="17" fill={gold} />

      <path d="M-22 0 l17 6 M15 6 l11 -9" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      {[-23, 0, 23].map((x) => (
        <path
          key={x}
          transform={`translate(${x} -36)`}
          d="M0 0 c14 -13 -13 -19 0 -34"
          stroke={blue}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      ))}
    </g>
  );
}

function Diner({
  x,
  name,
  price,
  highlight,
}: {
  x: number;
  name: string;
  price: string;
  highlight: number;
}) {
  return (
    <g transform={`translate(${x} 189)`}>
      <rect x="-168" width="336" height="360" rx="45" fill={ink} />
      <rect x="-157" y="11" width="314" height="335" rx="35" fill="white" />

      <Label x={0} y={65} size={42} align="middle">
        {name}
      </Label>
      <Soup />
      <rect x="-133" y="229" rx="18" width="266" height="94" fill={gold} opacity={highlight} />
      <Label display x={0} y={295} size={58} align="middle">
        {price}
      </Label>
    </g>
  );
}

// An illustrative table card. No destination is encoded.
function TableCard({ cover }: { cover: number }) {
  return (
    <g transform="translate(640 219)">
      <path d="M-131 298 L-80 0 H111 L162 298Z" fill={ink} />
      <rect x="-138" width="276" height="298" rx="16" fill="white" />
      <Label display align="middle" x={0} y={62} size={53}>
        Menu
      </Label>
      <g transform="translate(-90 87)">
        {[
          [0, 0],
          [100, 0],
          [0, 100],
        ].map(([x, y]) => (
          <g key={x + '-' + y} transform={`translate(${x} ${y})`}>
            <rect x="6" y="6" width="68" height="68" stroke={ink} strokeWidth="12" fill="none" />
            <rect x="26" y="26" width="28" height="28" fill={ink} />
          </g>
        ))}
        <path
          d="M100 100h32v32h48v48h-20v-28h-44v28h-16v-60h12v-8h-12zM150 100h30v16h-30zM130 164h16v16h-16z"
          fill={ink}
        />
      </g>

      {cover > 0 && (
        <g transform={`translate(0 ${-60 * (1 - cover)})`} opacity={cover}>
          <rect x="-152" y="-6" width="304" height="314" rx="16" fill={gold} />
          <Label display x={0} y={84} size={53} align="middle">
            Paper menu
          </Label>
          <path
            d="M-120 116 H120 M-120 250 H120"
            stroke={ink}
            strokeWidth="4"
            strokeDasharray="11 8"
          />
          <Label display x={0} y={206} size={68} align="middle">
            Soup $9
          </Label>
        </g>
      )}
    </g>
  );
}

function Table({ scene, frame }: SceneProps<Menu>) {
  const check = scene.data.mode === 'check';
  const [change] = actionFrames(scene, 'change');
  const [current] = actionFrames(scene, 'current');
  const [guess] = actionFrames(scene, 'guess');

  const [compare] = actionFrames(scene, 'compare');
  const [cover] = actionFrames(scene, 'cover');
  const patch = check ? progress(frame, cover, cover + 21) : 0;

  const first = check || frame >= current;
  const question = !check && frame >= guess;
  const emphasis = check
    ? progress(frame, compare, compare + 12)
    : progress(frame, guess, guess + 12);

  let note = 'One QR menu';
  if (check) note = patch > 0 ? 'Cover the code' : 'One card, two phones';
  else if (frame >= change) note = frame < change + 64 ? 'Soup was $8' : 'Soup is now $9';

  return (
    <>
      <Label x={640} y={157} align="middle" size={44} color="white">
        {note}
      </Label>
      <Diner x={242} name="New visitor" price={first ? 'Soup $9' : 'Soup'} highlight={0} />
      <TableCard cover={patch} />
      <Diner
        x={1038}
        name="Regular"
        price={check ? 'Soup $8' : question ? 'Price?' : 'Soup'}
        highlight={emphasis}
      />
    </>
  );
}

function Arrow({ x, amount }: { x: number; amount: number }) {
  if (amount <= 0) return null;
  const end = 98 * amount;

  return (
    <g
      transform={`translate(${x} 318)`}
      stroke="white"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity={Math.min(1, amount * 3)}
    >
      <path d={`M0 0 H${end} m-18 -18 l18 18 -18 18`} />
    </g>
  );
}

function Route({ scene, frame }: SceneProps<Menu>) {
  const saved = scene.data.mode === 'both';
  const [directions] = actionFrames(scene, 'directions');
  const [request] = actionFrames(scene, 'request');
  const [send] = actionFrames(scene, 'send');

  const [stop] = actionFrames(scene, 'stop');
  const [miss] = actionFrames(scene, 'miss');
  const [price] = actionFrames(scene, 'price');

  const contacted = !saved && frame >= request;
  const redirected = saved || frame >= send;
  const stopped = saved && frame >= stop;

  let status = 'A return visit';
  if (!saved && frame >= directions) status = 'The browser skips /menu';
  if (contacted) status = redirected ? 'Send lunch to today’s menu' : 'Lunch still gets a request';

  if (stopped) status = frame >= miss ? 'The fix stays on the website' : 'No menu request';
  if (frame >= price) status = saved ? 'Regular still sees $8' : 'Regular sees $9';

  return (
    <>
      <Label x={640} y={154} align="middle" size={38} color="white">
        Local test in desktop Chrome and Firefox
      </Label>
      <rect x="50" y="196" rx="24" width="380" height="244" fill={ink} />
      <Label x={240} y={257} size={43} align="middle" color="white">
        Browser
      </Label>
      <Label x={240} y={325} size={39} align="middle" color="white">
        {saved || frame >= directions ? 'Saved redirect' : '/menu'}
      </Label>
      <Label x={240} y={392} size={42} align="middle" color={saved ? gold : 'white'}>
        {saved ? 'Saved page' : frame >= directions ? 'to /lunch' : ''}
      </Label>

      {stopped && (
        <path
          d="M476 292 l52 52 m-52 0 l52 -52"
          stroke={gold}
          strokeWidth="14"
          strokeLinecap="round"
        />
      )}
      {!saved && <Arrow x={452} amount={progress(frame, request, request + 22)} />}

      <rect
        x="572"
        y="196"
        rx="24"
        width="258"
        height="244"
        fill={contacted && !redirected ? gold : 'white'}
      />
      <Label x={701} y={277} align="middle" size={50}>
        /lunch
      </Label>
      <Label x={701} y={372} display align="middle" size={redirected ? 48 : 66}>
        {redirected ? 'Redirect' : '$8'}
      </Label>

      <Arrow x={852} amount={saved ? 1 : progress(frame, send + 16, send + 40)} />
      <rect x="972" y="196" rx="24" width="258" height="244" fill="white" />
      <Label x={1101} y={277} align="middle" size={50}>
        /today
      </Label>
      <Label x={1101} y={372} display align="middle" size={66} color={blue}>
        $9
      </Label>

      <Label display x={640} y={529} align="middle" size={65} color={stopped ? gold : 'white'}>
        {status}
      </Label>
    </>
  );
}

function MenuRoute(props: SceneProps<Menu>) {
  const { heading, data } = props.scene;
  // Studio can mount adjacent scenes together while scrubbing.
  const field = props.id + '-menu-' + data.mode;
  const table = data.mode === 'table' || data.mode === 'check';

  return (
    <>
      <defs>
        <radialGradient id={field} cx="72%" cy="30%" r="90%">
          <stop stopColor="#3276ff" />
          <stop offset=".55" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
        <pattern id={field + '-tile'} width="54" height="54" patternUnits="userSpaceOnUse">
          <path d="M0 54 V0 H54" stroke="white" strokeOpacity=".1" fill="none" />
          <circle r="2" fill="white" fillOpacity=".23" />
        </pattern>
      </defs>
      <rect width="1280" height="720" fill={`url(#${field})`} />
      <rect width="1280" height="720" fill={`url(#${field}-tile)`} />
      <Label display x={640} y={91} size={82} align="middle" color="white">
        {heading}
      </Label>
      {table ? <Table {...props} /> : <Route {...props} />}
    </>
  );
}

export default {
  kind: 'custom',
  Component: MenuRoute,
  validate(scene) {
    const sequence = scene.cues.flatMap((cue) => cue.action ?? []);
    const expected = actions[scene.data.mode];

    if (!expected || sequence.join() !== expected.join()) {
      throw new Error('Check the menu scene and its sequence of actions.');
    }
  },
} satisfies SceneRenderer<Menu>;
