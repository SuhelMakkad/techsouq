import type { CalendarScene } from '../../../../src/modules/blog/explainers/monthly-booking-import';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const ink = '#101a34';
const gold = '#ffbb3e';

type Step = NonNullable<CalendarScene['cues'][number]['action']>;
type State = 'unknown' | 'seven' | 'three' | 'two';

// Each column stays on its day number, even where April has no corresponding day.
const rows = [
  { month: 'March', days: [28, 29, 30, 31], y: 244 },
  { month: 'April', days: [28, 29, 30], y: 399 },
];

const marks = {
  unknown: ['?', '?', '?', '?'],
  seven: ['Hold', 'Hold', 'Hold', 'Hold'],
  three: ['Open', 'Open', 'Hold', 'Hold'],
  two: ['Open', 'Open', 'Hold', 'Open'],
};

interface View {
  title: string;
  reason: string;
  note: string;
  state: State;
  focus?: number[];
}

function viewAt(scene: CalendarScene, reached: (step: Step) => boolean): View {
  const title = scene.heading;

  if (scene.data.record === 'feb') {
    const view: View = {
      title,
      reason: 'Room A · One monthly booking',
      note: 'The chosen day is missing.',
      state: 'unknown',
    };

    if (reached('fixed')) view.reason = 'Same day number every month';
    if (reached('fallback')) view.note = 'Missing date? Use the last day.';
    if (reached('unchanged')) view.reason = 'Same agreement · No visits moved';

    if (reached('original')) view.title = '28 February 2027';

    if (reached('range')) view.reason = 'Possible days · 28, 29, 30 or 31';
    if (reached('protect')) {
      view.state = 'seven';
      view.note = '7 hours on hold for 2 visits';
    }

    return view;
  }

  if (scene.data.record === 'nov') {
    const view: View = {
      title,
      reason: 'November ends on the 30th.',
      note: '7 hours on hold for 2 visits',
      state: 'seven',
    };

    if (reached('predict')) view.note = 'Does that settle April?';
    if (reached('choice')) {
      view.reason = 'Chosen day · 30 or 31';
      view.focus = [30, 31];
    }

    if (reached('april')) {
      view.focus = [30];
      view.note = 'Both choices land on 30 April.';
    }

    if (reached('check')) view.note = 'Check the diary and test the holds.';
    if (reached('release')) {
      view.state = 'three';
      view.note = 'Checks passed · 3 hours on hold';
      view.focus = undefined;
    }

    return view;
  }

  const view: View = {
    title: 'One more clue',
    reason: 'Chosen day · 30 or 31',
    note: 'Checks passed · 3 hours on hold',
    state: 'three',
  };

  if (reached('original')) {
    view.title = title;
    view.reason = 'December has 31 days. They chose 30.';
  }

  if (reached('protect')) view.focus = [30];
  if (reached('check')) view.note = 'Check the blocks again.';
  if (reached('release')) {
    view.state = 'two';
    view.note = 'Checks passed · 2 hours on hold';
    view.focus = undefined;
  }

  return view;
}

function Tile({ day, status, active }: { day: number; status: string; active: boolean }) {
  const color = status === 'Open' ? ink : status === 'Hold' ? gold : 'white';
  const type = color === ink ? 'white' : ink;

  return (
    <>
      <rect x="-99" y="-62" width="198" height="132" rx="18" fill={ink} opacity="0.55" />
      <rect x="-99" y="-66" width="198" height="132" rx="18" fill={color} />
      <path d="M-94 7H94" stroke={type} strokeDasharray="7 5" opacity="0.35" />

      <Label display x={0} y={-7} size={62} weight={680} color={type} align="middle">
        {String(day)}
      </Label>
      <Label x={0} y={51} size={42} weight={620} color={type} align="middle">
        {status}
      </Label>

      {active && (
        <rect
          x="-104"
          y="-71"
          width="208"
          height="142"
          rx="23"
          fill="none"
          stroke="white"
          strokeWidth="5"
        />
      )}
    </>
  );
}

function RoomCalendar({ scene, frame, id }: SceneProps<CalendarScene>) {
  const background = `${id}-room-${scene.data.record}`;
  const start = (step: Step) => actionFrames(scene, step)[0] ?? Infinity;
  const view = viewAt(scene, (step) => frame >= start(step));

  const change = scene.data.record === 'feb' ? start('protect') : start('release');
  const before = viewAt(scene, (step) => start(step) < change);

  return (
    <>
      <defs>
        <linearGradient id={background} x1="0%" y1="100%" x2="45%" y2="0%">
          <stop stopColor="#0c328f" />
          <stop offset="1" stopColor="#205fe5" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${background})`} />

      <Label display x={640} y={83} size={82} color="white" align="middle">
        {view.title}
      </Label>
      <Label x={640} y={144} size={43} color="white" align="middle">
        {view.reason}
      </Label>

      {rows.map(({ month, days, y }) => (
        <g key={month} transform={`translate(0 ${y})`}>
          <Label display x={258} y={-6} size={64} color="white" align="end">
            {month}
          </Label>
          <Label x={258} y={43} size={36} color="white" align="end">
            2027
          </Label>

          {days.map((day, index) => {
            const next = marks[view.state][index];
            const prior = frame < change ? next : marks[before.state][index];
            const turn = progress(frame, change, change + 22);

            const scale = next === prior ? 1 : Math.abs(Math.cos(Math.PI * turn));
            const focus = view.focus?.includes(day) ?? false;
            const compare = scene.data.record === 'nov' && month === 'March';

            return (
              <g key={day} transform={`translate(${400 + index * 230} 0) scale(1 ${scale})`}>
                <Tile
                  day={day}
                  status={turn < 0.5 ? prior : next}
                  active={focus && !(compare && frame >= start('april'))}
                />
              </g>
            );
          })}
        </g>
      ))}

      <Label x={1090} y={390} size={38} color="white" align="middle">
        {'10:00–11:00\nRoom A'}
      </Label>
      <Label x={640} y={538} size={45} color="white" align="middle">
        {view.note}
      </Label>
    </>
  );
}

export default {
  kind: 'custom',
  Component: RoomCalendar,
  validate(scene) {
    const final = scene.data.record === 'feb' ? 'protect' : 'release';
    if (actionFrames(scene, final).length !== 1) throw new Error('Missing calendar result.');

    if (final === 'release') {
      const [check] = actionFrames(scene, 'check');
      const [release] = actionFrames(scene, final);

      if (!(check < release)) throw new Error('Test the holds before releasing a slot.');
    }
  },
} satisfies SceneRenderer<CalendarScene>;
