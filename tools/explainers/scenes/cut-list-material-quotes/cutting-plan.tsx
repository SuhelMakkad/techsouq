import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const actions = {
  estimate: ['gaps', 'last'],
  regroup: ['swap', 'fit'],
  limit: ['ask', 'over', 'single', 'rest', 'split'],
  finish: ['shift', 'fit', 'save'],
} as const;

type View = keyof typeof actions;
type Plan = CustomScene<{ view: View }, (typeof actions)[View][number]>;
const ink = '#101a34';
const gold = '#ffbb3e';
const scale = 0.5;

function Board({ row, opacity = 1 }: { row: number; opacity?: number }) {
  const y = 190 + row * 122;
  return (
    <g opacity={opacity}>
      <Label x={74} y={y + 58} size={39} align="middle" color="white">
        {String(row + 1)}
      </Label>
      <rect
        x={128}
        y={y - 2}
        width={1004}
        height={92}
        rx={12}
        stroke="white"
        strokeWidth={3}
        fill={ink}
      />
    </g>
  );
}

interface PieceProps {
  row: number;
  start: number;
  length: number;
  rail?: string;
  highlight?: boolean;
  opacity?: number;
}

function Piece({ row, start, length, rail, highlight, opacity = 1 }: PieceProps) {
  const width = length * scale;
  const value = length.toLocaleString('en-US');
  const fill = highlight ? gold : rail ? '#c3e4ff' : 'white';

  return (
    <g transform={`translate(${130 + start * scale} ${190 + row * 122})`} opacity={opacity}>
      <rect x={2} y={2} width={width - 4} height={84} rx={9} fill={fill} />
      <path
        d={`M14 12 H${width - 14} M14 76 H${width - 14}`}
        stroke={ink}
        strokeOpacity={0.12}
        strokeWidth={2}
      />
      <Label x={width / 2} y={60} size={46} align="middle" weight={690}>
        {rail ? `${rail}   ${value}` : value}
      </Label>
    </g>
  );
}

function CuttingPlan({ scene, frame, id }: SceneProps<Plan>) {
  const { view } = scene.data;
  const backdrop = `${id}-timber-${view}`;

  const at = (action: Plan['cues'][number]['action'] & string) =>
    actionFrames(scene, action)[0] ?? Infinity;

  const move = (start: number, duration: number) =>
    frame < start ? 0 : progress(frame, start, start + duration);

  const limit = view === 'limit';
  const finish = view === 'finish';
  const shift = finish ? Math.round(99 * move(at('shift') + 22, 64)) : 0;

  const b = (finish || (limit && frame >= 26) ? 1201 : 1200) + shift;
  const a = 2100 - b;

  // Exchange the loose pieces while leaving both long rails in place.
  const swapAt = limit ? at('single') : at('swap');
  const swap = move(swapAt, 28);
  const grouped = limit ? 1 - swap : swap;
  const old = grouped > 0.5;
  const visible = Math.abs(2 * grouped - 1);

  const join = move(at('fit'), 26);
  const lift = move(at('rest'), 24);
  const separate = move(at('split'), 22);
  const onSecond = limit ? 1 - swap + lift - separate : join;

  const extra = old ? 500 : 400;
  const gaps = view === 'estimate' ? move(at('gaps'), 14) : 0;
  const third = limit ? 1 - onSecond : 1 - move(at('fit') + 23, 4);

  const summary = () => {
    if (finish && frame >= at('save')) return 'Quote 2 boards and save this plan';
    if (frame >= at('fit'))
      return old ? '2,000 + 1,800 mm   •   Quote 2 boards' : '1,800 + 2,000 mm   •   2 boards';

    if (frame >= at('split')) return '99 mm over   •   Quote 3 boards';
    if (frame >= at('rest')) return '1,701 mm leaves 2,099 mm';
    if (frame >= at('single')) return 'Largest piece that fits beside B';

    if (frame >= at('over')) return '1,201 + 400 + 400 = 2,001 mm';
    if (frame >= at('ask')) return 'Still two boards?';
    if (limit) return 'A shrinks by 1 mm. B grows by 1 mm.';

    if (finish) return 'B keeps the 500 mm piece';
    if (view === 'regroup') return 'Same six pieces, different positions';
    return '2,000 mm per board, saw cuts included';
  };

  const warning = frame >= at('over') && frame < at('single');
  const excess = frame >= at('rest') && frame < at('split');

  return (
    <>
      <defs>
        <linearGradient id={backdrop} x1="0%" x2="80%" y1="100%" y2="0%">
          <stop stopColor="#092974" />
          <stop offset="1" stopColor="#124acf" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${backdrop})`} />

      <Label display x={640} y={86} size={78} align="middle" color="white">
        {scene.heading}
      </Label>
      <Label x={640} y={151} size={42} align="middle" color={warning || excess ? gold : 'white'}>
        {summary()}
      </Label>

      <Board row={0} />
      <Board row={1} />
      {third > 0 && (!old || view === 'regroup') && <Board row={2} opacity={third} />}

      <Piece row={0} start={0} length={b} rail="B" highlight={warning} />
      <Piece row={1} start={0} length={a} rail="A" />

      <g opacity={visible}>
        <Piece row={0} start={b} length={old ? 400 : 500} />
        {old && <Piece row={0} start={b + 400} length={400} highlight={warning} />}
        <Piece row={1} start={a} length={extra} />
        {!old && <Piece row={1} start={a + 400} length={400} />}
      </g>

      {gaps > 0 &&
        [0, 1].map((row) => (
          <g key={row} opacity={gaps}>
            <Label x={1055} y={249 + row * 122} size={43} align="middle" color="white">
              300
            </Label>
          </g>
        ))}

      <Piece
        row={2 - onSecond}
        start={(a + (old ? 500 : 800)) * onSecond}
        length={400}
        highlight={view !== 'estimate' || frame >= at('last')}
        opacity={limit && swap > 0 && swap < 1 ? visible : 1}
      />

      {excess && lift === 1 && (
        <path d="M1130 295 V416" stroke={ink} strokeWidth={6} strokeDasharray="10 6" />
      )}
      {frame >= at('fit') + 27 && (
        <Label display x={640} y={501} size={63} align="middle" color="white">
          {old ? 'Old grouping' : 'New grouping'}
        </Label>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: CuttingPlan,
  validate(scene) {
    const sequence = scene.cues.flatMap((cue) => cue.action ?? []);
    if (sequence.join() !== actions[scene.data.view]?.join()) {
      throw new Error('Check the order of the cutting plan cues.');
    }
  },
} satisfies SceneRenderer<Plan>;
