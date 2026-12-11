import type { Counts } from '../../../../src/modules/blog/explainers/business-data-migration-checklist';
import { actionFrames, sceneFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const blue = '#124bd2';
const number = (value: number) => value.toLocaleString('en-US');

function Ledger({ scene, frame }: SceneProps<Counts>) {
  const { snapshot, excluded, absorbed, expected, imported, projects, importedProjects } =
    scene.data;
  const [exclude] = actionFrames(scene, 'exclude');
  const [merge] = actionFrames(scene, 'merge');
  const [result] = actionFrames(scene, 'result');
  const [compare] = actionFrames(scene, 'compare');
  const [ask] = actionFrames(scene, 'ask');
  const [second] = actionFrames(scene, 'projects');
  const opening = exclude === undefined;
  const comparing = opening || frame >= compare;
  const question = progress(frame, ask, ask + 13);
  const zoom = opening ? 0 : progress(frame, sceneFrames(scene) - 16, sceneFrames(scene));
  const heading =
    frame >= ask ? scene.heading : comparing ? 'The counts match' : 'Count the customer rows';
  const adjustments = [
    { label: 'Snapshot', value: number(snapshot), start: 0 },
    { label: 'Approved test rows', value: '−' + excluded, start: exclude },
    { label: 'Duplicate rows merged', value: '−' + absorbed, start: merge },
  ];
  const rows = [
    { label: 'Customers', left: expected, right: imported },
    { label: 'Projects', left: projects, right: importedProjects },
  ];

  return (
    <>
      <g opacity={1 - zoom}>
        <Label x={640} y={58} size={32} align="middle" color="#d4e5ff">
          Fictional rehearsal
        </Label>
        <Label
          display
          x={640}
          y={146 + 7 * (1 - question)}
          size={82}
          weight={640}
          align="middle"
          color="white"
        >
          {heading}
        </Label>
        <rect x={72} y={184} width={1136} height={366} rx={32} fill="#002273" opacity={0.38} />
        <rect x={72} y={175} width={1136} height={366} rx={32} fill="white" />
        {comparing ? (
          <>
            <Label x={634} y={244} size={39} align="middle">
              Clean source
            </Label>
            <Label x={1012} y={244} size={39} align="middle">
              Imported
            </Label>
            <path d="M108 272 H1172 M108 404 H1172" stroke="#d7e1f0" strokeWidth={3} />
            {rows.map(({ label, left, right }, i) => {
              const y = 338 + i * 131;
              const highlight = opening ? progress(frame, second, second + 15) : 0;
              const strength = opening ? (i ? highlight : 1 - highlight) * (1 - question) : 0;
              return (
                <g key={label} transform={`translate(0 ${y})`}>
                  <rect
                    x={88}
                    y={-57}
                    width={1104}
                    height={114}
                    rx={20}
                    fill="#e9f2ff"
                    opacity={strength}
                  />
                  {!i && (
                    <g fill="none" stroke={blue} strokeWidth={6} strokeLinecap="round">
                      <circle cx={142} cy={-14} r={14} />
                      <path d="M115 24 Q117 4 142 4 Q167 4 169 24 M167 -25 a12 12 0 0 1 0 23 M177 7 q13 4 13 17" />
                    </g>
                  )}
                  <Label x={211} y={16} size={47} weight={580}>
                    {label}
                  </Label>
                  <Label display x={634} y={27} size={79} align="middle" weight={620}>
                    {number(left)}
                  </Label>
                  <circle cx={823} r={32} fill="#dce9ff" />
                  <path
                    d="M811 -6 h24 M811 6 h24"
                    stroke={blue}
                    strokeWidth={6}
                    strokeLinecap="round"
                  />
                  <Label display x={1012} y={27} size={79} weight={660} align="middle" color={blue}>
                    {number(right)}
                  </Label>
                </g>
              );
            })}
          </>
        ) : (
          <>
            {adjustments.map(({ label, value, start }, i) => {
              const y = 257 + 107 * i;
              const reveal = i ? progress(frame, start, start + 13) : 1;
              return (
                <g key={label} opacity={reveal} transform={`translate(0 ${12 * (1 - reveal)})`}>
                  <Label x={119} y={y + 14} size={42}>
                    {label}
                  </Label>
                  <Label x={679} y={y + 16} size={51} align="end" color={blue} weight={650}>
                    {value}
                  </Label>
                  {i < 2 && <path d={`M118 ${y + 52} H678`} stroke="#dce6f7" strokeWidth={3} />}
                </g>
              );
            })}
            <rect x={732} y={196} width={453} height={324} rx={22} fill="#e9f2ff" />
            <Label x={958} y={272} size={39} align="middle">
              {frame < result ? 'Rows remaining' : 'Expected'}
            </Label>
            <Label display x={958} y={399} size={128} align="middle" color={blue} weight={650}>
              {number(
                snapshot -
                  Math.round(excluded * progress(frame, exclude + 15, exclude + 40)) -
                  Math.round(absorbed * progress(frame, merge + 16, merge + 45)),
              )}
            </Label>
            <g opacity={progress(frame, result, result + 14)}>
              <Label
                x={958}
                y={477}
                size={40}
                align="middle"
              >{`Imported  ${number(imported)}`}</Label>
            </g>
          </>
        )}
      </g>
      {comparing && (
        <g transform={`translate(${150 + 125 * zoom} ${469 - 157 * zoom}) scale(${1 + 5 * zoom})`}>
          <path
            d="M-30 -17 Q-30 -24 -23 -24 H-8 L0 -16 H23 Q30 -16 30 -9 V17 Q30 24 23 24 H-23 Q-30 24 -30 17Z"
            fill={blue}
            stroke="#dbebff"
            strokeOpacity={zoom}
            strokeWidth={1}
          />
          <rect x={-25} y={-11} width={50} height={21} rx={3} fill="#c8daff" />
          <rect x={-30} y={-6} width={60} height={30} rx={5} fill="#3981ff" />
        </g>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  background: 'grid',
  Component: Ledger,
  validate({ data }) {
    if (data.expected !== data.imported || data.projects !== data.importedProjects) {
      throw new Error('The opening requires matching customer and project totals.');
    }
  },
} satisfies SceneRenderer<Counts>;
