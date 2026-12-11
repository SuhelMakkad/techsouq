import type { CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Records = CustomScene<{ setups: [string, string][] }>;

function CompareRecords({ scene, frame }: SceneProps<Records>) {
  return (
    <>
      <Label x={640} y={66} size={37} color="white" align="middle">
        Ask your scheduling team
      </Label>
      <Label x={640} y={153} size={74} display color="white" align="middle" weight={670}>
        {scene.heading}
      </Label>
      {scene.data.setups.map(([name, record], i) => {
        const show = progress(frame, 6 + i * 9, 20 + i * 9);
        return (
          <g
            key={name}
            transform={`translate(68 ${204 + 118 * i + (1 - show) * 14})`}
            opacity={show}
          >
            <rect width="1144" height="100" rx="20" fill="white" />
            <Label x={35} y={65} size={46} display weight={680}>
              {name}
            </Label>
            <path
              d="M397 50h56m-20-20 20 20-20 20"
              stroke="#134bcc"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <Label x={503} y={65} size={43} weight={580} color="#134bcc">
              {record}
            </Label>
          </g>
        );
      })}
    </>
  );
}

export default {
  kind: 'custom',
  Component: CompareRecords,
  background: 'grid',
  validate(scene) {
    if (scene.data.setups.length !== 3) throw new Error('Compare all three payment setups.');
  },
} satisfies SceneRenderer<Records>;
