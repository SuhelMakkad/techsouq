import { actionFrames, type DialScene } from '../../../src/modules/blog/utils/explainer';
import { progress } from '../progress';
import { Label } from '../components/label';
import type { SceneProps, SceneRenderer } from '../scene-renderer';

const accents = ['#2059de', '#ffbb3e', '#19315e'];
const circumference = 2 * Math.PI * 200;

export function Dial({ scene, frame }: SceneProps<DialScene>) {
  const compact = scene.parts.length === 3;
  const starts = [0, ...actionFrames(scene, 'add')];
  let total = 0;
  let animated = 0;

  const parts = scene.parts.map(([label, value], index) => {
    const begin = starts[index];
    const offset = total / scene.capacity;
    const amount = progress(frame, begin + 2, begin + (index ? 31 : 46));
    const drawn = value * amount;
    animated += drawn;
    total += value;

    return { label, value, offset, drawn, color: accents[index % accents.length], begin };
  });

  return (
    <>
      <Label display x={66} y={compact ? 156 : 202} size={104} color="white" weight={600}>
        {scene.heading}
      </Label>
      {parts.map(({ label, value, color, begin }, i) => {
        const show = i === 0 ? 1 : progress(frame, begin, begin + 16);
        return (
          <g
            key={label}
            opacity={show}
            transform={`translate(${72 + 26 * (1 - show)} ${(compact ? 310 : 392) + i * 82})`}
          >
            <rect width="178" height="66" rx="16" fill={i === 0 ? 'white' : color} />
            <Label
              x={89}
              y={46}
              size={37}
              weight={650}
              color={i === 0 ? color : i === 1 ? '#122347' : 'white'}
              align="middle"
            >{`${value} ${scene.unit}`}</Label>
            <Label display x={204} y={48} size={46} color="white">
              {label}
            </Label>
          </g>
        );
      })}
      <g transform="translate(940 318)">
        <circle r="301" fill="none" stroke="white" strokeOpacity="0.16" />
        <circle cy="12" r="267" fill="#072669" opacity="0.28" />
        <circle r="267" fill="white" />
        {Array.from({ length: 60 }, (_, i) => (
          <line
            key={i}
            y1="-251"
            y2={i % 5 === 0 ? -228 : -239}
            stroke={i % 5 === 0 ? '#192e53' : '#a4b4cf'}
            strokeWidth={i % 5 === 0 ? 4 : 2.5}
            strokeLinecap="round"
            transform={`rotate(${i * 6})`}
          />
        ))}
        <circle r="200" stroke="#e5ebfc" strokeWidth="36" fill="none" />
        {parts.map(({ label, drawn, offset, color }) => (
          <circle
            key={label}
            r="200"
            stroke={color}
            strokeWidth="36"
            fill="none"
            strokeDasharray={`${(circumference * drawn) / scene.capacity} ${circumference}`}
            transform={`rotate(${offset * 360 - 90})`}
          />
        ))}
        <g transform={`rotate(${(animated / scene.capacity) * 360})`}>
          <circle cy="-200" r="14" fill="#0e224b" stroke="white" strokeWidth="5" />
        </g>
        <Label display x={0} y={30} size={170} align="middle" weight={600}>
          {String(Math.round(animated))}
        </Label>
        <Label x={0} y={100} size={50} align="middle" color="#445776">
          {scene.unit}
        </Label>
      </g>
    </>
  );
}

export default {
  kind: 'dial',
  Component: Dial,
  background: 'grid',
} satisfies SceneRenderer<DialScene>;
