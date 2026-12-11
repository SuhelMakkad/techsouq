import { formatBookingTime } from '../../../src/modules/blog/utils/booking-slot-planner';
import { actionFrames, type ScheduleScene } from '../../../src/modules/blog/utils/explainer';

import { progress } from '../progress';
import { Label } from '../components/label';
import type { SceneProps, SceneRenderer } from '../scene-renderer';

export function Schedule({ scene, frame, id }: SceneProps<ScheduleScene>) {
  const [min, max] = scene.window;
  const x = (minute: number) => 210 + ((minute - min) * 963) / (max - min);
  const [activity, service] = scene.activity;
  const [buffer, cleanup] = scene.buffer;
  const [busy, busyStart, busyEnd] = scene.busy;
  const moving = scene.previousStart !== undefined;
  const shift = progress(frame, 3, 43);
  const start = scene.start + ((scene.previousStart ?? scene.start) - scene.start) * (1 - shift);
  const finish = start + service;
  const release = finish + cleanup;
  const overlapStart = Math.max(start, busyStart);
  const overlapEnd = Math.min(release, busyEnd);
  const overlap = Math.max(0, overlapEnd - overlapStart);

  const [activityAt = 6] = actionFrames(scene, 'activity');
  const [bufferAt] = actionFrames(scene, 'buffer');
  const [busyAt] = actionFrames(scene, 'busy');
  const [resultAt] = actionFrames(scene, 'result');
  const fitting = moving ? 1 : progress(frame, activityAt, activityAt + 32);
  const extra = moving ? 1 : progress(frame, bufferAt, bufferAt + 24);
  const block = moving || busyAt === undefined ? 1 : progress(frame, busyAt, busyAt + 18);
  const result = progress(frame, resultAt, resultAt + 15);
  const markAt = bufferAt + 18;
  const highlightBusy = busyAt === undefined ? 0 : progress(frame, busyAt, busyAt + 12);
  const highlightEnd = progress(frame, bufferAt, bufferAt + 12);
  const mark = progress(frame, markAt, markAt + 18);
  const color = overlap ? '#ad361c' : '#086347';
  const barEnd = x(start + service * fitting + cleanup * extra);
  const labels = moving ? progress(frame, 26, 42) : 1;
  const boundary = release === busyStart;
  const hatch = id + '-hatch';
  const clip = id + '-visit';

  return (
    <>
      <defs>
        <pattern
          id={hatch}
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <rect width="13" height="13" fill="#ffe2d8" />
          <rect width="5" height="13" fill="#c9502b" />
        </pattern>
        <clipPath id={clip}>
          <rect x={x(start)} y="244" width={barEnd - x(start)} height="92" rx="14" />
        </clipPath>
      </defs>

      <rect width="1280" height="720" fill="#f7f9fd" />
      <Label display x={54} y={118} size={84} weight={600}>
        {scene.heading}
      </Label>
      <g opacity={result} transform={`translate(1192 ${91 + (1 - result) * 12})`}>
        <rect
          x="-408"
          y="-46"
          width="428"
          height="86"
          rx="43"
          fill={overlap ? '#ffe4d9' : '#d3f4e5'}
        />
        <g
          transform="translate(-353 -3)"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={overlap ? 'M-13 -13 L13 13 M13 -13 L-13 13' : 'M-18 0 L-5 13 L20 -13'} />
        </g>
        <Label display x={-162} y={12} size={46} color={color} weight={650} align="middle">
          {overlap ? `${Math.round(overlap)} min overlap` : 'No overlap'}
        </Label>
      </g>
      <path d="M56 158 H1224" stroke="#d8e0ef" strokeWidth="2" />

      {[244, 398].map((y, i) => (
        <g key={y}>
          <Label display x={184} y={y + 58} size={36} align="end">
            {scene.lanes[i]}
          </Label>
          <rect x={x(min)} y={y} width={x(max) - x(min)} height="92" rx="14" fill="#e4e9f2" />
        </g>
      ))}
      <g clipPath={`url(#${clip})`}>
        <rect x={x(start)} y="244" width={x(finish) - x(start) + 1} height="92" fill="#2059de" />
        <rect x={x(finish)} y="244" width={x(release) - x(finish)} height="92" fill="#ffbb3e" />
        <g opacity={fitting}>
          <Label x={x(start + service / 2)} y={304} size={40} color="white" align="middle">
            {`${activity} · ${service} min`}
          </Label>
        </g>
        <g opacity={extra}>
          <Label x={x(finish + cleanup / 2)} y={300} size={28} weight={650} align="middle">
            {buffer}
          </Label>
        </g>
      </g>
      {[start, finish, release].map((minute, i) => (
        <g key={i} opacity={labels * [1, fitting, extra][i]}>
          <path d={`M${x(minute)} 226 v18`} stroke="#53647e" strokeWidth="3" />
          {i === 2 && (
            <rect
              x={x(minute) - 57}
              y="175"
              width="114"
              height="49"
              rx="10"
              fill="#ffdc92"
              opacity={highlightEnd}
            />
          )}
          <Label x={x(minute)} y={213} size={35} align="middle">
            {formatBookingTime(Math.round(minute))}
          </Label>
        </g>
      ))}

      <g opacity={block}>
        <rect
          x={x(busyStart)}
          y="398"
          width={x(busyEnd) - x(busyStart)}
          height="92"
          rx="14"
          fill="#182b50"
        />
        <Label x={x((busyStart + busyEnd) / 2)} y={458} size={40} color="white" align="middle">
          {busy}
        </Label>
        {[busyStart, busyEnd].map((minute) => (
          <g key={minute}>
            <path d={`M${x(minute)} 490 v18`} stroke="#53647e" strokeWidth="3" />
            {minute === busyStart && (
              <rect
                x={x(minute) - 57}
                y="511"
                width="114"
                height="49"
                rx="10"
                fill="#c8d9ff"
                opacity={highlightBusy}
              />
            )}
            <Label x={x(minute)} y={548} size={35} align="middle">
              {formatBookingTime(minute)}
            </Label>
          </g>
        ))}
      </g>
      {boundary && (
        <g opacity={mark}>
          <path
            d={`M${x(busyStart)} 321 v94`}
            stroke={color}
            strokeWidth="5"
            strokeDasharray="8 5"
          />
          <circle
            cx={x(busyStart)}
            cy={332 + 69 * mark}
            r="9"
            fill={color}
            stroke="white"
            strokeWidth="3"
          />
        </g>
      )}
      {overlap > 0 && (
        <g opacity={mark}>
          <rect
            x={x(overlapStart)}
            y="336"
            width={(x(overlapEnd) - x(overlapStart)) * mark}
            height="62"
            fill={`url(#${hatch})`}
          />
          {[overlapStart, overlapEnd].map((minute) => (
            <path key={minute} d={`M${x(minute)} 317 v100`} stroke={color} strokeWidth="4" />
          ))}
        </g>
      )}
    </>
  );
}

export default {
  kind: 'schedule',
  Component: Schedule,
} satisfies SceneRenderer<ScheduleScene>;
