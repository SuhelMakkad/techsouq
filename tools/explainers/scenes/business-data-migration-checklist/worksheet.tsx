import type { Worksheet } from '../../../../src/modules/blog/explainers/business-data-migration-checklist';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function MigrationWorksheet({ scene, frame }: SceneProps<Worksheet>) {
  const rows = [
    ['Project ID', 'project'],
    ['Expected owner', 'expected'],
    ['Owner found in rehearsal', 'observed'],
  ] as const;
  return (
    <>
      <Label display x={72} y={98} size={78} weight={660} color="white">
        {scene.heading}
      </Label>
      <Label x={1208} y={88} size={33} color="#daebff" align="end">
        Fictional example
      </Label>
      <rect x={73} y={146} width={1134} height={316} rx={26} fill="#aacbff" />
      <rect x={73} y={134} width={1134} height={316} rx={26} fill="white" />
      {rows.map(([name, key], i) => {
        const [at] = actionFrames(scene, key);
        const write = progress(frame, at, at + 13);
        return (
          <g key={key} transform={`translate(0 ${188 + 104 * i})`}>
            {i > 0 && <path d="M126 -52 H1154" stroke="#d5dfef" strokeWidth={3} />}
            <circle cx={133} r={10} fill="#b4c9ec" />
            <Label x={179} y={15} size={44}>
              {name}
            </Label>
            <path
              d="M792 32 H1132"
              stroke="#87a6dc"
              strokeDasharray="9 10"
              strokeWidth={4}
              opacity={1 - write}
            />
            <g opacity={write} transform={`translate(0 ${10 * (1 - write)})`}>
              {key === 'observed' && (
                <rect x={792} y={-41} width={340} height={82} rx={18} fill="#ffbf48" />
              )}
              <Label
                display
                x={962}
                y={23}
                size={68}
                align="middle"
                weight={660}
                color={key === 'observed' ? '#101a34' : '#124bd2'}
              >
                {scene.data[key]}
              </Label>
            </g>
          </g>
        );
      })}
      <path
        d="M206 495 v30 m-13 -12 l13 13 13 -13 M185 528 v10 h42 v-10"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={5}
        fill="none"
      />
      <Label x={252} y={532} size={42} color="white">
        Use “Download worksheet” in this guide.
      </Label>
    </>
  );
}

export default {
  kind: 'custom',
  Component: MigrationWorksheet,
  background: 'grid',
} satisfies SceneRenderer<Worksheet>;
