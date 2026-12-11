import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { projectFiles } from '../../../../src/modules/blog/utils/project-inbox';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function Worksheet({ scene, frame }: SceneProps<CustomScene>) {
  const [ask] = actionFrames(scene, 'ask');
  const [views] = actionFrames(scene, 'views');
  const reveal = progress(frame, ask, ask + 14);
  return (
    <>
      <g transform="translate(70 54)">
        <rect width="74" height="74" rx="18" fill="#ffb938" />
        <path
          d="M37 15v31m-13-13 13 13 13-13M18 49v9h38v-9"
          stroke="#0e1428"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <Label display x={100} y={59} size={64} color="white" weight={650}>
          {scene.heading}
        </Label>
      </g>
      <g opacity={reveal} transform={`translate(0 ${20 * (1 - reveal)})`}>
        <Label x={72} y={246} size={44} color="white">
          Ask your supplier
        </Label>
        <Label display x={70} y={336} size={66} color="white" weight={650}>
          {'“Show me both\nviews when a\ncheck times out.”'}
        </Label>
      </g>
      <g transform="translate(648 180)">
        <rect x="7" y="10" width="560" height="364" rx="24" fill="#082e95" />
        <rect width="560" height="364" rx="24" fill="white" />
        <rect x="193" y="-13" width="174" height="32" rx="12" fill="#b7ceff" />
        <Label x={36} y={79} size={44} weight={680}>
          E. Delayed check
        </Label>
        <path d="M36 108H524M36 227H524" stroke="#dce4f4" strokeWidth="3" />
        {['Customer', 'Authorized staff'].map((role, index) => {
          const start = views + index * 23;
          const show = progress(frame, start, start + 12);
          return (
            <g key={role} transform={`translate(36 ${152 + index * 119})`}>
              <Label x={0} y={0} size={33} color="#465776">
                {role}
              </Label>
              <g opacity={show}>
                <circle cx="21" cy="40" r="21" fill="#ffb938" />
                <path
                  d={index === 0 ? 'M21 28v13l8 5' : 'M15 32v16m12-16v16'}
                  stroke="#0e1428"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
                <Label x={60} y={55} size={42} weight={650}>
                  {index === 0
                    ? `Check delayed · ${projectFiles[1].reference}`
                    : 'Held · No access'}
                </Label>
              </g>
            </g>
          );
        })}
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: Worksheet,
  background: 'grid',
} satisfies SceneRenderer<CustomScene>;
