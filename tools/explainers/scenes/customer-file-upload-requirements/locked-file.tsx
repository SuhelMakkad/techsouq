import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { projectFiles } from '../../../../src/modules/blog/utils/project-inbox';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function LockedFile({ scene, frame }: SceneProps<CustomScene>) {
  const [lock] = actionFrames(scene, 'lock');
  const [transfer] = actionFrames(scene, 'transfer');
  const fill = progress(frame, 0, 42);
  const close = progress(frame, lock, lock + 16);
  const explain = progress(frame, transfer, transfer + 12);

  return (
    <>
      <g transform="translate(82 0)">
        <path
          d="M0 182h68m-24-24 24 24-24 24"
          stroke="#ffb938"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Label x={94} y={196} size={44} color="white">
          {projectFiles[1].name}
        </Label>
        <g opacity={1 - explain}>
          <Label display x={0} y={328} size={102} color="white" weight={650}>
            {scene.heading}
          </Label>
        </g>
        <g opacity={explain} transform={`translate(0 ${14 * (1 - explain)})`}>
          <Label display x={0} y={328} size={102} color="white" weight={650}>
            {'Transfer\ncomplete.'}
          </Label>
          <Label x={0} y={510} size={44} color="white">
            Access still locked
          </Label>
        </g>
      </g>
      <g transform="translate(765 75)">
        <rect
          x="-5"
          y="20"
          width="340"
          height="416"
          rx="28"
          fill="#082d91"
          transform="rotate(-10 165 220)"
        />
        <rect
          x="-5"
          y="10"
          width="340"
          height="416"
          rx="28"
          fill="#92baff"
          transform="rotate(-7 165 220)"
        />
        <path d="M28 0H254L356 102V402Q356 430 328 430H28Q0 430 0 402V28Q0 0 28 0" fill="white" />
        <path d="M254 0V76Q254 102 280 102H356" fill="#c3d6ff" />
        <path d="M43 66H186M43 99H135" stroke="#ccdcff" strokeWidth="15" strokeLinecap="round" />
        <Label
          display
          x={178}
          y={237}
          size={103}
          weight={700}
          align="middle"
          color="#164dd0"
        >{`${Math.round(100 * fill)}%`}</Label>
        <rect x="40" y="267" width="276" height="23" rx="11" fill="#e1e9ff" />
        <rect x="40" y="267" width={276 * fill} height="23" rx="11" fill="#2061ef" />
        <g transform={`translate(234 ${333 + 12 * (1 - close)})`}>
          <path
            d="M41 22V-10A48 48 0 0 1 137-10V22"
            fill="none"
            stroke="#0e1428"
            strokeWidth="22"
          />
          <rect x="0" y="24" width="178" height="112" rx="21" fill="#0e1428" />
          <rect
            x="0"
            y="14"
            width="178"
            height="112"
            rx="21"
            fill="#ffb938"
            stroke="#0e1428"
            strokeWidth="7"
          />
          <path d="M89 63V88" stroke="#0e1428" strokeWidth="15" strokeLinecap="round" />
          <circle cx="89" cy="60" r="16" fill="#0e1428" />
          <path
            d="M162-56l25-29m-11 56 36-12"
            stroke="#ffda88"
            strokeWidth="9"
            fill="none"
            strokeLinecap="round"
            opacity={close}
          />
        </g>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: LockedFile,
  background: 'grid',
} satisfies SceneRenderer<CustomScene>;
