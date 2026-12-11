import type { SummaryScene } from '../../../../src/modules/blog/explainers/user-permissions-matrix';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function Summary({ scene, frame }: SceneProps<SummaryScene>) {
  const roles = scene.data.view === 'roles';
  const reveal = (action: 'server' | 'edit' | 'close' | 'read') => {
    const [start] = actionFrames(scene, action);
    return progress(frame, start, start + 13);
  };
  return (
    <>
      <Label display x={640} y={102} align="middle" size={76} weight={680} color="white">
        {scene.heading}
      </Label>
      <Label x={640} y={163} align="middle" size={37} color="white">
        {roles ? 'Fictional policy · Active accounts' : 'Alex only · Active · Assigned to you'}
      </Label>
      {roles ? (
        <>
          <rect x="70" y="202" width="1140" height="215" rx="30" fill="white" />
          <path d="M110 309H1170" stroke="#d4dff6" strokeWidth="3" />
          <circle cx="139" cy="256" r="30" fill="#ffbb3e" />
          <path
            d="M129 246l20 20m0-20l-20 20"
            stroke="#101a34"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <Label x={200} y={272} display size={49} weight={680}>
            Alex · Technician
          </Label>
          <Label x={1160} y={272} align="end" size={46}>
            No billing access
          </Label>
          <g opacity={progress(frame, 14, 28)}>
            <circle cx="139" cy="361" r="30" fill="#154fcf" />
            <path
              d="M126 361l9 9 18-20"
              fill="none"
              stroke="white"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Label x={200} y={377} display size={49} weight={680}>
              Finance
            </Label>
            <Label x={1160} y={377} align="end" size={46} color="#154fcf">
              Invoiced jobs only
            </Label>
          </g>
          <g opacity={reveal('server')} transform={`translate(0 ${16 * (1 - reveal('server'))})`}>
            <path d="M102 464l33 12v18q0 28-33 45-33-17-33-45v-18Z" fill="#ffbb3e" />
            <path
              d="M88 496l10 10 18-22"
              fill="none"
              stroke="#101a34"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Label display x={163} y={489} size={45} color="white" weight={650}>
              The server must check every request,
            </Label>
            <Label display x={163} y={537} size={45} color="white" weight={650}>
              even if the button is hidden.
            </Label>
          </g>
        </>
      ) : (
        <>
          <rect x="116" y="198" width="1048" height="269" rx="32" fill="white" />
          {(['edit', 'close', 'read'] as const).map((action, index) => {
            const y = 251 + 82 * index;
            const started = frame >= actionFrames(scene, action)[0];
            const active =
              started &&
              (index === 2 || frame < actionFrames(scene, index === 0 ? 'close' : 'read')[0]);
            return (
              <g key={action} transform={`translate(0 ${y})`}>
                {active ? (
                  <rect
                    x="140"
                    y="-37"
                    width="1000"
                    height="74"
                    rx="22"
                    fill="#154fcf"
                    opacity={0.75 + 0.25 * reveal(action)}
                  />
                ) : (
                  <circle cx="184" cy="0" r="28" fill="#e7f0ff" />
                )}
                <Label
                  x={184}
                  y={12}
                  size={34}
                  weight={690}
                  align="middle"
                  color={active ? 'white' : '#154fcf'}
                >
                  {String(index + 1)}
                </Label>
                <g opacity={started ? 1 : 0.62}>
                  <Label x={245} y={15} size={42} weight={570} color={active ? 'white' : '#101a34'}>
                    {index === 0 ? 'Open' : 'Closed'}
                  </Label>
                  <path
                    d="M498 0h69m-15 -14l15 14-15 14"
                    stroke={active ? 'white' : '#154fcf'}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="5"
                  />
                  <Label
                    x={633}
                    display
                    y={16}
                    size={48}
                    weight={660}
                    color={active ? 'white' : '#101a34'}
                  >
                    {index === 2 ? 'View work details' : 'Edit work notes'}
                  </Label>
                </g>
              </g>
            );
          })}
          <Label x={640} y={537} align="middle" size={38} weight={590} color="white">
            Select “Check example permission” each time.
          </Label>
        </>
      )}
    </>
  );
}
export default {
  kind: 'custom',
  background: 'grid',
  Component: Summary,
} satisfies SceneRenderer<SummaryScene>;
