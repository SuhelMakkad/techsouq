import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Mode = 'pairs' | 'swap' | 'links';
type Timetable = CustomScene<{ mode: Mode }>;

const ink = '#101a34';
const blue = '#154dd3';
const gold = '#ffbb3e';

const classes = [
  ['8 May', 'Leeds', 'Morning', 'Evening'],
  ['15 May', 'York', 'Evening', 'Morning'],
  ['5 June', 'Leeds', 'Evening', 'Morning'],
  ['12 June', 'York', 'Morning', 'Evening'],
];

const cues = {
  pairs: ['question', 'sample', 'cityMonth', 'cityTime', 'monthTime', 'predict', 'none'],
  swap: ['flip', 'pairs', 'match', 'eighth'],
  links: ['extra', 'course', 'dates', 'link'],
};

function Sheet({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  return (
    <g>
      <rect x={x} y={y + 8} width={width} height={height} fill={ink} opacity={0.32} rx={22} />
      <rect x={x} y={y} width={width} height={height} fill="white" rx={22} />
    </g>
  );
}

function Schedule({ scene, frame }: SceneProps<Timetable>) {
  const swapping = scene.data.mode === 'swap';
  const start = (action: string) => actionFrames(scene, action)[0];
  const show = (action: string) => progress(frame, start(action), start(action) + 15);

  const highlight = swapping ? show('match') : 0;
  const pairs = swapping ? [] : [show('cityMonth'), show('monthTime'), show('cityTime')];
  const swap = swapping ? progress(frame, 7, 37) : 0;

  let prompt = 'Screen\nprinting';
  let result = '4 classes';

  if (swapping) {
    prompt = 'Swap\nthe times';
    result = 'Same cities';

    if (frame >= start('pairs')) {
      prompt = 'Same\npairs';
      result = 'New times';
    }
    if (frame >= start('match')) {
      prompt = 'One\nmatch';
      result = '8 May';
    }
  } else if (frame >= start('predict')) {
    prompt = 'All three\nin a row?';
    result = frame >= start('none') ? 'No match' : 'Which date?';
  } else if (frame >= start('monthTime')) {
    prompt = 'May\nevening';
    result = '15 May';
  } else if (frame >= start('cityTime')) {
    prompt = 'Leeds\nevening';
    result = '5 June';
  } else if (frame >= start('cityMonth')) {
    prompt = 'Leeds\nin May';
    result = '8 May';
  }

  return (
    <>
      {classes.map(([date, city, before, after], row) => {
        const y = 190 + row * 101;
        const marked = pairs[row] ?? 0;

        return (
          <g key={date} transform={`translate(0 ${y})`}>
            <Sheet x={64} y={-43} width={770} height={86} />
            {row === 0 && (
              <rect
                x={64}
                y={-43}
                width={770}
                height={86}
                rx={22}
                fill={gold}
                opacity={highlight}
              />
            )}

            {[date, city, swap < 0.5 ? before : after].map((label, column) => {
              const x = 194 + column * 255;
              const flip = column === 2 ? Math.abs(Math.cos(swap * Math.PI)) : 1;
              // A different pair of cells matches in each of the first three rows.
              const paired =
                marked > 0 &&
                [
                  [0, 1],
                  [0, 2],
                  [1, 2],
                ][row].includes(column);

              return (
                <g key={column} transform={`translate(${x} 0) scale(1 ${flip})`}>
                  {paired && (
                    <rect x={-114} y={-32} width={228 * marked} height={64} rx={14} fill={gold} />
                  )}
                  <Label x={0} y={15} size={43} align="middle">
                    {label}
                  </Label>
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x={871} y={147} width={345} height={389} fill={ink} rx={24} />
      <Label x={1044} y={213} size={39} color="white" align="middle">
        {swap >= 0.5 ? 'Timetable B' : 'Timetable A'}
      </Label>
      <path d="M904 241H1183" stroke="white" strokeOpacity={0.35} strokeWidth={2} />
      <Label x={1044} y={314} size={58} display color="white" align="middle">
        {prompt}
      </Label>
      <rect
        x={900}
        y={415}
        width={287}
        height={85}
        rx={43}
        fill={result === 'No match' || highlight > 0 ? gold : 'white'}
      />
      <Label x={1044} y={471} size={41} align="middle">
        {result}
      </Label>
    </>
  );
}

function Links({ scene, frame }: SceneProps<Timetable>) {
  const animate = (action: string, delay = 0) => {
    const start = actionFrames(scene, action)[0] + delay;
    return progress(frame, start, start + 22);
  };

  const extra = animate('extra', 32);
  const course = animate('course');
  const dates = animate('dates');

  return (
    <>
      <Sheet x={652} y={148} width={560} height={386} />
      <Label x={932} y={217} size={55} align="middle" display>
        Screen printing
      </Label>
      <Label x={932} y={270} size={38} align="middle" color={blue}>
        Leeds evenings
      </Label>

      {['8 May', '22 May'].map((date, i) => {
        const y = 350 + i * 110;
        const draw = animate('link', i * 15);
        const appear = i ? extra : 1;

        return (
          <g key={date} transform={`translate(0 ${y})`}>
            <g opacity={appear} transform={`translate(0 ${(1 - appear) * 32})`}>
              <rect x={681} y={-44} width={502} height={88} rx={16} fill={i ? gold : '#e2ecff'} />
              <Label x={711} y={16} size={44}>
                {date}
              </Label>
              <rect x={949} y={-32} width={216} height={64} rx={32} fill={ink} />
              <Label x={1057} y={13} size={37} color="white" align="middle">
                Enquire
              </Label>
            </g>

            <g opacity={dates}>
              <rect x={68} y={-44} width={438} height={88} rx={16} fill="white" />
              <Label x={287} y={15} size={42} color={blue} align="middle">
                {'Leeds, ' + date}
              </Label>
              <path
                d="M530 0H636"
                stroke="white"
                strokeWidth={7}
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - draw}
              />
              <path
                d="M616 -19L636 0L616 19"
                stroke="white"
                strokeWidth={7}
                fill="none"
                opacity={draw}
              />
            </g>
          </g>
        );
      })}

      <Label x={287} y={219} size={53} display align="middle" color="white">
        {dates > 0 ? 'Pick in results' : course > 0 ? 'Pick on the page' : 'Two evenings'}
      </Label>

      <g opacity={1 - course}>
        <Label x={287} y={370} size={69} align="middle" color="white" display>
          8 May
        </Label>
        <Label x={287} y={476} size={69} align="middle" color={gold} display>
          {extra > 0 ? '+ 22 May' : ''}
        </Label>
      </g>
      <g opacity={course * (1 - dates)}>
        <rect x={68} y={306} width={438} height={88} rx={16} fill="white" />
        <Label x={287} y={365} size={43} align="middle" color={blue}>
          View timetable
        </Label>
        <path
          d="M530 350Q581 350 635 239M606 248L635 239L640 270"
          fill="none"
          stroke="white"
          strokeWidth={7}
        />
      </g>
    </>
  );
}

function TimetableView(props: SceneProps<Timetable>) {
  const paper = `${props.id}-${props.scene.data.mode}`;

  return (
    <>
      <defs>
        <radialGradient id={paper} cx="64%" cy="26%" r="86%">
          <stop stopColor="#3276ff" />
          <stop offset="0.56" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
        <pattern id={paper + '-dots'} width={32} height={32} patternUnits="userSpaceOnUse">
          <circle cx={16} cy={16} r={1.5} fill="white" opacity={0.22} />
        </pattern>
      </defs>

      <rect width={1280} height={720} fill={`url(#${paper})`} />
      <rect width={1280} height={720} fill={`url(#${paper}-dots)`} />
      <Label x={640} y={100} size={82} align="middle" color="white" display>
        {props.scene.heading}
      </Label>
      {props.scene.data.mode === 'links' ? <Links {...props} /> : <Schedule {...props} />}
    </>
  );
}

export default {
  kind: 'custom',
  Component: TimetableView,
  validate(scene) {
    const expected = cues[scene.data.mode];
    if (!expected || expected.join() !== scene.cues.map((cue) => cue.action).join()) {
      throw new Error('Check the timetable scene and its sequence of actions.');
    }
  },
} satisfies SceneRenderer<Timetable>;
