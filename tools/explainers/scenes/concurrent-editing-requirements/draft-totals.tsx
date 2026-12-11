import type { TotalsScene } from '../../../../src/modules/blog/explainers/concurrent-editing-requirements';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { draftTotal, q17 } from '../../../../src/modules/blog/utils/quote-review';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function Totals({ scene, frame }: SceneProps<TotalsScene>) {
  const [count] = actionFrames(scene, 'count');
  const reveal = progress(frame, 27, 43);
  const { confirmed, mistake, difference, attempts } = q17;
  const successes = attempts.filter(({ accepted }) => accepted).length;

  return (
    <>
      <Label display x={640} y={100} size={76} color="white" align="middle" weight={600}>
        {scene.heading}
      </Label>
      <rect x="60" y="146" width="1160" height="258" rx="35" fill="white" />
      {[
        ['Reviewed', draftTotal(confirmed.saved)],
        ['Overwritten', draftTotal(mistake)],
        [scene.data.label, difference],
      ].map(([label, amount], i) => (
        <g key={label} transform={`translate(${246 + i * 394} 0)`} opacity={i === 2 ? reveal : 1}>
          {i === 2 && <rect x="-157" y="162" width="314" height="226" rx="24" fill="#ffbf45" />}
          <Label x={0} y={229} size={40} align="middle">
            {String(label)}
          </Label>
          <Label display x={0} y={344} size={110} align="middle" weight={670}>{`$${amount}`}</Label>
        </g>
      ))}
      <path
        d="M410 300 H468 M792 285 H850 M792 315 H850"
        stroke="#164dd0"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <g opacity={progress(frame, count, count + 10)}>
        {attempts.map(({ accepted }, i) => (
          <g key={i} transform={`translate(${225 + i * 80} 494)`}>
            <circle r="30" fill={accepted ? 'white' : '#ffbf45'} />
            <path
              d={accepted ? 'M-13 0 l10 10 17 -20' : 'M-10 -10 L10 10 M-10 10 L10 -10'}
              stroke={accepted ? '#164dd0' : '#101a34'}
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}
        <Label
          display
          x={455}
          y={513}
          size={61}
          color="white"
          weight={620}
        >{`${attempts.length} attempts, ${successes} changes`}</Label>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: Totals,
  background: 'grid',
} satisfies SceneRenderer<TotalsScene>;
