import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Shelves = CustomScene<{ mode: 'count' | 'load' | 'recount' }>;
const ink = '#101a34';
const blue = '#154dd3';
const gold = '#ffbb3e';

const bays = [
  { x: 245, name: 'Left', time: '09:00', count: '8', load: '6', fixed: 6 },
  { x: 640, name: 'Middle', time: '09:30', count: '5', load: '7', fixed: 3 },
  { x: 1035, name: 'Right', time: '10:00', count: '7', load: '7', fixed: 7 },
];

function cartonPosition(bay: number, slot: number) {
  const x = bays[bay].x + ((slot % 3) - 1) * 96;
  const y = 367 - Math.floor(slot / 3) * 63;

  return { x, y };
}

function Box({ x, y, marked = false }: { x: number; y: number; marked?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-44" y="-27" width="88" height="57" rx="6" fill="#070f28" />
      <rect x="-44" y="-29" width="88" height="54" rx="6" fill={marked ? gold : '#fff4d7'} />
      <path d="M-44 11 H44 V19 Q44 25 38 25 H-38 Q-44 25 -44 19Z" fill={ink} opacity=".1" />
      <path d="M-9 -29 H9 V-7 L0 -12 L-9 -7Z" fill={marked ? ink : '#d59e56'} />
      <path d="M-33 7 H-14 M-33 14 H-23" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      {marked && <circle cx="28" cy="8" r="7" fill={ink} />}
    </g>
  );
}

function Pair({ from, amount, marked }: { from: 0 | 2; amount: number; marked: boolean }) {
  const slots = from === 0 ? [3, 4] : [6, 5];

  return slots.map((slot, index) => {
    const start = cartonPosition(from, bays[from].fixed + index);
    const end = cartonPosition(1, slot);
    const lift = Math.sin(Math.PI * amount) * (index ? 14 : 26);

    return (
      <Box
        key={slot}
        x={start.x + (end.x - start.x) * amount}
        y={start.y + (end.y - start.y) * amount - lift}
        marked={marked}
      />
    );
  });
}

function ShelvesView({ scene, frame, id }: SceneProps<Shelves>) {
  const { mode } = scene.data;
  const field = id + '-' + mode;
  const count = mode === 'count';
  const paper = mode === 'recount';

  const start = (action: string) => actionFrames(scene, action)[0] ?? Infinity;
  const shown = (action: string) => frame >= start(action);
  const travel = (action: string) =>
    count ? progress(frame, start(action), start(action) + 32) : 1;

  const titles: Record<string, string> = {
    left: '09:00 · Count Left',
    out: '09:15 · Two leave Left',
    middle: '09:30 · Count Middle',
    in: '09:45 · Two leave Right',
    right: '10:00 · Count Right',
    guess: 'How many on Middle?',
    seven: 'Seven on Middle',
    first: 'First pair already counted',
    second: 'Add only the later pair',
    subtract: 'Left lost two after its count',
    keep: 'Right was counted last',
    file: '10:15 · Stock stopped',
    unknown: 'No starting figures or total',
    depart: 'Two left before Right’s count',
    arrive: 'Did Middle count the pair?',
    hold: 'Keep stock still',
    recount: 'Recount Middle only',
  };

  const active = scene.cues.filter((cue) => cue.action && shown(cue.action)).at(-1)?.action;
  const heading = titles[active ?? ''] ?? scene.heading;
  const highlight = active === 'first' || active === 'out';

  return (
    <>
      <defs>
        <radialGradient id={field} cx="58%" cy="30%" r="85%">
          <stop stopColor="#3276ff" />
          <stop offset=".63" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${field})`} />
      <Label x={640} y={98} size={78} color="white" align="middle" display>
        {heading}
      </Label>
      {bays.map(({ x, name, time, count: recorded, load, fixed }, index) => {
        const middle = index === 1;
        const hasSlip = !count || shown(name.toLowerCase());
        const reviewed = [shown('subtract'), shown('seven'), shown('keep')][index];

        const startFrame = start(name.toLowerCase());
        const slip = hasSlip && count ? progress(frame, startFrame + 26, startFrame + 40) : 1;
        const showResult = paper ? shown('depart') && (!middle || shown('arrive')) : reviewed;

        const value = middle && paper ? '5 or 7' : load;
        const sums = ['8 − 2 = 6', '5 + 2 = 7', 'Keep 7'];
        const result = shown('file') ? 'Load ' + load : sums[index];

        return (
          <g key={name}>
            <Label x={x} y={176} size={46} align="middle" color="white">
              {name}
            </Label>
            {!paper && (
              <>
                <rect x={x - 166} y="199" width="332" height="210" rx="20" fill={ink} />
                {Array.from({ length: fixed }, (_, slot) => (
                  <Box key={slot} {...cartonPosition(index, slot)} />
                ))}
                <rect x={x - 177} y="396" width="354" height="16" rx="6" fill="#b6d2ff" />
              </>
            )}
            {paper && (
              <g>
                <rect x={x - 166} y="200" width="332" height="211" rx="18" fill="white" />
                <Label x={x} y={259} align="middle" size={39} color={blue}>
                  {time + ' count'}
                </Label>
                <path
                  d={`M${x - 145} 289h290`}
                  stroke="#bacff2"
                  strokeWidth="3"
                  strokeDasharray="11 8"
                />
                <Label x={x} y={381} size={88} align="middle" display>
                  {recorded}
                </Label>
              </g>
            )}
            {hasSlip && (
              <g opacity={slip} transform={`translate(0 ${(1 - slip) * 12})`}>
                <rect
                  x={x - 166}
                  y="434"
                  width="332"
                  height="100"
                  rx="16"
                  fill={
                    paper ? (middle && shown('arrive') ? gold : ink) : reviewed ? gold : 'white'
                  }
                />
                {paper ? (
                  <Label
                    x={x}
                    y={501}
                    size={48}
                    align="middle"
                    color={middle && shown('arrive') ? ink : 'white'}
                  >
                    {middle && shown('recount') ? 'Recount' : showResult ? value : '?'}
                  </Label>
                ) : reviewed ? (
                  <Label x={x} y={502} size={52} align="middle" weight={700}>
                    {result}
                  </Label>
                ) : (
                  <>
                    <Label x={x - 139} y={498} size={40} color={blue}>
                      {time}
                    </Label>
                    <Label x={x + 110} y={509} size={68} display align="end">
                      {recorded}
                    </Label>
                  </>
                )}
              </g>
            )}
          </g>
        );
      })}
      {!paper && (
        <>
          <Pair from={0} amount={travel('out')} marked={highlight} />
          <Pair from={2} amount={travel('in')} marked={active === 'in' || active === 'second'} />
        </>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: ShelvesView,
  validate(scene) {
    const expected = {
      count: 'start left out middle in right',
      load: 'total guess seven first second subtract keep file',
      recount: 'slips unknown depart arrive hold recount',
    };

    if (scene.cues.map((cue) => cue.action).join(' ') !== expected[scene.data.mode]) {
      throw new Error('Keep shelf movements and count slips in the order of the worked example.');
    }
  },
} satisfies SceneRenderer<Shelves>;
