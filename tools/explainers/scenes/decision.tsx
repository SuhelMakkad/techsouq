import type { ReactNode } from 'react';
import { actionFrames, type DecisionScene } from '../../../src/modules/blog/utils/explainer';

import { progress } from '../progress';
import { Label } from '../components/label';
import type { SceneProps, SceneRenderer } from '../scene-renderer';

export function Decision({ scene, frame, card }: SceneProps<DecisionScene> & { card?: ReactNode }) {
  const [answerAt] = actionFrames(scene, 'answer');
  const [confirmAt] = actionFrames(scene, 'confirm');
  const settle = progress(frame, 0, 22);
  const select = progress(frame, answerAt, answerAt + 13);
  const filter = progress(frame, answerAt + 23, answerAt + 44);
  const check = progress(frame, confirmAt, confirmAt + 19);
  const count = scene.choices.filter((choice) => choice.available).length;
  const width = 552 / (count + (scene.choices.length - count) * (1 - filter));
  let offset = 36;

  return (
    <>
      {[365, 434, 503, 572].map((r) => (
        <circle
          key={r}
          cx="894"
          cy="312"
          r={r}
          fill="none"
          stroke="white"
          strokeOpacity="0.12"
          strokeWidth="2"
        />
      ))}
      <g opacity={Math.max(0, 1 - 2 * select)} transform={`translate(0 ${-14 * select})`}>
        <Label display x={54} y={264} size={102} color="white" weight={600}>
          {scene.prompt}
        </Label>
      </g>
      <g opacity={Math.max(0, 2 * select - 1)} transform={`translate(0 ${16 * (1 - select)})`}>
        <Label display x={54} y={268} size={95} color="white" weight={600}>
          {scene.heading}
        </Label>
      </g>
      <g opacity={filter} transform={`translate(0 ${18 * (1 - filter)})`}>
        <Label x={59} y={355} size={36} color="#f0f4ff" weight={450}>
          {scene.note}
        </Label>
      </g>

      <g transform={`translate(602 ${70 + 40 * (1 - settle)})`}>
        <rect x="4" y="13" width="624" height="488" rx="30" fill="#0b2666" opacity="0.28" />
        {card ?? (
          <>
            <rect width="624" height="488" rx="30" fill="#fffefa" />
            <Label display x={42} y={65} size={48} weight={650}>
              {scene.item}
            </Label>
            <Label x={42} y={112} size={31} color="#4d5d78" weight={450}>
              {scene.detail}
            </Label>
          </>
        )}
        <path d="M42 146 H582" strokeWidth="2" stroke="#dde3ee" />
        <Label x={42} y={197} size={31} color="#455576">
          {scene.optionsLabel[filter >= 0.5 ? 1 : 0]}
        </Label>
        {scene.choices.map(({ value, available }) => {
          const span = available ? width : width * (1 - filter);
          const center = offset + span / 2;
          offset += span;
          if (!span) return null;
          const selected = available && select >= 0.5;
          return (
            <g
              key={value}
              transform={`translate(${center} 266)`}
              opacity={available ? 1 : 1 - filter}
            >
              <rect
                x={-span / 2 + 6}
                y="-44"
                width={Math.max(0, span - 12)}
                height="88"
                rx="16"
                fill={selected ? '#164dd0' : '#e9eef6'}
              />
              <g opacity={available ? 1 : Math.max(0, 1 - filter * 5)}>
                <Label
                  x={available ? -24 * filter : 0}
                  y={16}
                  size={45}
                  weight={600}
                  color={selected ? 'white' : '#172644'}
                  align="middle"
                >
                  {value}
                </Label>
                {available ? (
                  <path
                    d="M66 0 l12 12 23 -25"
                    stroke="white"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={filter}
                  />
                ) : (
                  <path d={`M-69 0 h${select * 138}`} stroke="#b43c1b" strokeWidth="6" />
                )}
              </g>
            </g>
          );
        })}
        <path d="M22 354 H602" strokeWidth="3" stroke="#b9c4d4" strokeDasharray="9 8" />
        {[scene.condition, scene.confirm].map(([label, value], i) => (
          <g
            key={i}
            opacity={Math.max(0, i ? 2 * check - 1 : 1 - 2 * check)}
            transform={`translate(0 ${(i - check) * 16})`}
          >
            <Label x={42} y={406} size={30} color="#4d5d78">
              {label}
            </Label>
            <Label display x={42} y={455} size={42} weight={650}>
              {value}
            </Label>
          </g>
        ))}
      </g>
    </>
  );
}

export default {
  kind: 'decision',
  Component: Decision,
  background: 'grid',
} satisfies SceneRenderer<DecisionScene>;
