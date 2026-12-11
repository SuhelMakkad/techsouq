import { actionFrames, type CustomScene } from '../../../src/modules/blog/utils/explainer';
import { Label } from './label';

export const blue = '#144bd2';
export const ink = '#101a34';
export const gold = '#ffbb3e';
export const pale = '#e8f0ff';

// The renderer calls this in preflight as well as at draw time. Don't silently
// skip a reveal if its corresponding sentence is removed or moved.
export function beats<S extends CustomScene>(
  scene: S,
  ...actions: NonNullable<S['cues'][number]['action']>[]
) {
  let last = -1;
  return actions.map((action) => {
    const frames = actionFrames(scene, action);
    if (frames.length !== 1 || frames[0] <= last)
      throw new Error(`${scene.heading}: check the ${action} cue.`);
    last = frames[0];
    return last;
  });
}

export function Heading({ children }: { children: string }) {
  return (
    <>
      <Label display x={54} y={101} size={76} color="white" weight={670}>
        {children}
      </Label>
      <Label x={1222} y={86} size={30} color="white" align="end">
        Fictional example
      </Label>
    </>
  );
}

export function Paper({
  x,
  y,
  width,
  height,
  fill = 'white',
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: string;
}) {
  return (
    <>
      <rect x={x} y={y + 7} width={width} height={height} rx="22" fill="#092266" opacity=".48" />
      <rect x={x} y={y} width={width} height={height} rx="22" fill={fill} />
    </>
  );
}

export function Check({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 22})`}>
      <circle r="22" fill={blue} />
      <path
        d="M-10 0l7 7L11 -7"
        stroke="white"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function Envelope({
  x,
  y,
  size = 1,
  color = gold,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${size})`}
      stroke={ink}
      strokeWidth="4.5"
      strokeLinejoin="round"
    >
      <rect x="-36" y="-25" width="72" height="50" rx="8" fill={color} />
      <path d="M-33 -21L-5 1Q0 5 5 1L33 -21" fill="none" />
    </g>
  );
}
