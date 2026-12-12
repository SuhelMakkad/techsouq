import type { DeskScene } from '../../../../src/modules/blog/explainers/concurrent-editing-requirements';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { draftTotal, q17 } from '../../../../src/modules/blog/utils/quote-review';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const ink = '#101a34';
const blue = '#164dd0';
const gold = '#ffbf45';
const { opened, alex, sam, first, mistake, blocked, reviewed, confirmed } = q17;

type Copy = { units: number; price: number; version?: number };
type WindowState = {
  copy: Copy;
  status?: string;
  focus?: 'units' | 'price' | 'both' | 'total' | 'version';
  warning?: boolean;
};
type View = {
  title: string;
  left: WindowState;
  middle: WindowState;
  right: WindowState;
  arrow?: 'alex' | 'sam' | 'reject' | 'review';
  hypothetical?: boolean;
};

const previous: View = {
  title: 'Sam still has version 7',
  left: { copy: first.saved, status: 'Saved' },
  middle: { copy: first.saved },
  right: { copy: opened, status: 'Older copy', focus: 'version', warning: true },
};

const pending: View = {
  ...previous,
  title: 'Sam changes the price',
  right: { copy: sam, status: 'Save', focus: 'price' },
};

const unsafe: View = {
  ...pending,
  title: 'Hypothetical mistake',
  hypothetical: true,
  arrow: 'sam',
  right: { copy: sam, focus: 'both', status: 'Whole form', warning: true },
};

const overwritten: View = {
  ...unsafe,
  middle: { copy: mistake, focus: 'total', warning: true },
  right: { copy: mistake, status: 'Saved' },
};

const rejected: View = {
  ...previous,
  title: 'Outdated save blocked',
  arrow: 'reject',
  middle: { copy: blocked.saved, focus: 'version' },
  right: { copy: blocked.pending, status: 'Blocked', focus: 'version', warning: true },
};

type Step = DeskScene['data']['start'] | NonNullable<DeskScene['cues'][number]['action']>;

// Relative to the start of each spoken cue. Let the viewer see the edit before it travels.
const editFrame: Partial<Record<Step, number>> = { quantity: 24, price: 33, block: 22 };
const sendFrame: Partial<Record<Step, number>> = { quantity: 52, risk: 42, confirm: 33 };

// Each chapter can be opened directly. Only a committed result belongs in the middle.
function snapshot(step: Step, elapsed: number, heading: string): View {
  const edited = elapsed >= (editFrame[step] ?? 0);
  switch (step) {
    case 'open':
    case 'total':
      return {
        title: step === 'open' ? heading : `${opened.units} units at $${opened.price} each`,
        left: { copy: opened, status: 'Open' },
        middle: { copy: opened, focus: step === 'total' ? 'total' : undefined },
        right: { copy: opened, status: 'Open' },
      };
    case 'quantity':
      return {
        title: `Alex saves ${alex.units} units`,
        left: { copy: edited ? alex : opened, focus: 'units', status: 'Save' },
        middle: { copy: opened },
        right: { copy: opened, status: 'Open' },
        arrow: 'alex',
      };
    case 'first-save':
      return {
        ...previous,
        title: 'Alex’s quantity is saved',
        middle: { copy: first.saved, focus: elapsed < 33 ? 'units' : 'total' },
        right: { copy: opened, status: 'Older copy' },
      };
    case 'older':
      return { ...previous, title: heading };
    case 'price':
      return edited ? pending : { ...pending, right: { ...pending.right, copy: opened } };
    case 'predict':
      return {
        ...pending,
        title: `Will it save ${sam.units} or ${first.saved.units} units?`,
        middle: { copy: first.saved, focus: 'units' },
        right: { copy: sam, status: 'Save', focus: 'units', warning: true },
      };
    case 'risk':
      return { ...unsafe, title: heading };
    case 'overwrite':
      return { ...overwritten, middle: { ...overwritten.middle, focus: 'units' } };
    case 'mistake-total':
      return overwritten;
    case 'rewind':
      return { ...pending, title: heading };
    case 'block':
      return edited ? rejected : { ...pending, title: 'Check the version', arrow: 'sam' };
    case 'unchanged':
      return {
        ...rejected,
        title: 'Version 8 is unchanged',
        middle: { copy: blocked.saved, focus: 'total' },
      };
    case 'review':
      return {
        ...rejected,
        title: 'Review the unsaved price',
        middle: { copy: blocked.saved, focus: 'units' },
        right: { copy: blocked.pending, status: 'Unsaved', focus: 'price' },
        arrow: 'review',
      };
    case 'keep':
    case 'confirm':
      return {
        ...previous,
        title:
          step === 'keep'
            ? 'Keep Alex’s quantity'
            : `Sam confirms ${reviewed.units} × $${reviewed.price}`,
        right: { copy: reviewed, status: 'Confirm', focus: step === 'keep' ? 'units' : 'both' },
        arrow: step === 'keep' ? 'review' : 'sam',
      };
    case 'last-save':
      return {
        ...previous,
        title: 'Both edits are saved',
        middle: { copy: confirmed.saved, focus: 'total' },
        right: { copy: confirmed.saved, status: 'Saved' },
      };
  }
}

function Window({
  name,
  state,
  x,
  pulse,
}: {
  name: 'Alex' | 'Saved' | 'Sam';
  state: WindowState;
  x: number;
  pulse: number;
}) {
  const { copy, status, focus, warning } = state;
  const center = name === 'Saved';
  const text = center ? 'white' : ink;
  const active = warning ? gold : center ? '#d7e7ff' : '#e3edff';
  const activeText = warning ? ink : blue;
  const button = status === 'Save' || status === 'Confirm';
  const badge = focus === 'version';
  const fields = [
    ['units', 'Units', String(copy.units)],
    ['price', 'Unit price', `$${copy.price}`],
  ] as const;

  return (
    <g transform={`translate(${x} 126)`}>
      <rect x="-180" y="9" width="360" height="411" rx="28" fill="#062465" opacity=".26" />
      <rect
        x="-180"
        width="360"
        height="411"
        rx="28"
        fill={center ? ink : 'white'}
        stroke={center ? '#91b8ff' : 'white'}
        strokeWidth="3"
      />
      {center ? (
        <path
          d="M-151 27 H-128 L-115 40 V70 H-151Z M-129 28 V41 H-116 M-142 51 H-124 M-142 60 H-131"
          stroke="#adcaff"
          strokeWidth="4"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M-154 24 L-108 44 L-130 50 L-141 73Z"
          fill={name === 'Alex' ? ink : gold}
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      <Label display x={-94} y={65} size={48} weight={660} color={text}>
        {name}
      </Label>
      {copy.version !== undefined && (
        <>
          <rect
            x="67"
            y="20"
            width="91"
            height="56"
            rx="15"
            fill={badge ? active : center ? '#2b406a' : '#edf1f9'}
          />
          <Label
            x={112}
            y={61}
            size={badge ? 41 : 36}
            weight={680}
            color={badge ? activeText : text}
            align="middle"
          >{`v${copy.version}`}</Label>
        </>
      )}
      <path
        d="M-180 96 H180 M-154 300 H154"
        stroke={center ? '#445478' : '#dfe4ee'}
        strokeWidth="3"
      />
      {fields.map(([field, label, value], index) => {
        const emphasis = focus === field || focus === 'both';
        const color = emphasis ? activeText : text;
        return (
          <g key={field} transform={`translate(0 ${151 + index * 93})`}>
            {emphasis && <rect x="-166" y="-41" width="332" height="82" rx="17" fill={active} />}
            <Label x={-149} y={12} size={35} color={color} weight={emphasis ? 630 : 480}>
              {label}
            </Label>
            <g transform={`translate(92 0) scale(${emphasis ? 1.18 + 0.08 * pulse : 1})`}>
              <Label display x={0} y={19} size={55} color={color} weight={690} align="middle">
                {value}
              </Label>
            </g>
          </g>
        );
      })}
      {center ? (
        <>
          <Label x={-150} y={369} size={37} color="#d7e7ff">
            Total
          </Label>
          <Label
            display
            x={150}
            y={379}
            size={focus === 'total' ? 84 + 4 * pulse : 69}
            color={warning ? gold : 'white'}
            weight={700}
            align="end"
          >{`$${draftTotal(copy)}`}</Label>
        </>
      ) : (
        <>
          <rect
            x="-151"
            y="317"
            width="302"
            height="76"
            rx="19"
            fill={button ? blue : warning ? gold : '#edf3ff'}
          />
          {status === 'Saved' && (
            <path
              d="M-97 355 l11 11 22 -24"
              stroke={blue}
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <Label
            x={status === 'Saved' ? 23 : 0}
            y={369}
            align="middle"
            size={39}
            weight={640}
            color={button ? 'white' : warning ? ink : blue}
          >
            {status ?? ''}
          </Label>
        </>
      )}
    </g>
  );
}

function Desk({ view, elapsed, step }: { view: View; elapsed: number; step: Step }) {
  const { title, left, middle, right, arrow, hypothetical } = view;
  const change = editFrame[step] ?? 0;
  const emphasis = progress(elapsed - change, 0, 16);
  const pulse = 4 * emphasis * (1 - emphasis);
  const arrowY =
    step === 'block' || arrow === 'reject' ? 174 : arrow === 'sam' && !hypothetical ? 370 : 277;
  const sendAt = sendFrame[step] ?? (arrow === 'reject' ? change : 0);
  const slide = progress(elapsed - sendAt, 0, 14);
  const rewinding = step === 'rewind';
  const gap = arrow === 'alex' ? 430 : 850;
  const direction = arrow === 'sam' ? -1 : 1;
  return (
    <>
      {hypothetical && !rewinding && (
        <g transform="translate(73 60)">
          <path
            d="M0 -32 L34 27 H-34Z"
            fill={gold}
            stroke={gold}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path d="M0 -10 V5 M0 16 V17" stroke={ink} strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
      {rewinding && <path d="M40 60 L79 32 V88 Z M79 60 L118 32 V88Z" fill={gold} />}
      <Label
        display
        x={rewinding ? 140 : hypothetical ? 127 : 40}
        y={82}
        size={63}
        color={hypothetical && !rewinding ? gold : 'white'}
        weight={620}
      >
        {title}
      </Label>
      <Label x={1238} y={73} size={32} align="end" color="white" weight={510}>
        Fictional Q17
      </Label>
      <Window name="Alex" state={left} x={220} pulse={pulse} />
      <Window name="Saved" state={middle} x={640} pulse={pulse} />
      <Window name="Sam" state={right} x={1060} pulse={pulse} />
      {arrow && (
        <g transform={`translate(${gap} ${arrowY}) scale(${direction} 1)`}>
          <g
            transform={`translate(${(slide - 1) * 19} 0) scale(${0.82 + slide * 0.18})`}
            opacity={slide}
          >
            <circle
              r="34"
              fill={arrow === 'reject' || hypothetical ? gold : 'white'}
              stroke="#10378d"
              strokeWidth="4"
            />
            <path
              d={
                arrow === 'reject'
                  ? 'M-12 -12 L12 12 M-12 12 L12 -12'
                  : 'M-16 0 H16 M4 -13 L17 0 L4 13'
              }
              stroke={ink}
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      )}
    </>
  );
}

function QuoteDesk({ scene, frame, id }: SceneProps<DeskScene>) {
  let step: Step = scene.data.start;
  let elapsed = frame;
  for (const { action } of scene.cues) {
    if (!action) continue;
    const [start] = actionFrames(scene, action);
    if (frame < start) break;
    step = action;
    elapsed = frame - start;
  }
  const view = snapshot(step, elapsed, scene.heading);

  if (step !== 'rewind') return <Desk view={view} elapsed={elapsed} step={step} />;

  // Scrub the hypothetical back to the exact same pending form, right to left.
  const split = 1280 * (1 - progress(frame, 0, 25));
  return (
    <>
      <clipPath id={id + '-before'}>
        <rect width={split} height="560" />
      </clipPath>
      <clipPath id={id + '-after'}>
        <rect x={split} width={1280 - split} height="560" />
      </clipPath>
      <g clipPath={`url(#${id}-before)`}>
        <Desk view={{ ...overwritten, title: scene.heading }} elapsed={60} step={step} />
      </g>
      <g clipPath={`url(#${id}-after)`}>
        <Desk view={view} elapsed={elapsed} step={step} />
      </g>
      {frame < 25 && <path d={`M${split} 110 V555`} stroke={gold} strokeWidth="9" />}
    </>
  );
}

export default {
  kind: 'custom',
  Component: QuoteDesk,
  background: 'grid',
  validate(scene) {
    const actions = scene.cues.map(({ action }) => action).filter(Boolean);
    if (actions.length !== new Set(actions).size)
      throw new Error('Give each quote action one cue.');
  },
} satisfies SceneRenderer<DeskScene>;
