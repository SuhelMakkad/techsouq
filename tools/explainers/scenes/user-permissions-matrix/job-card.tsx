import { jobFrame, type JobScene } from '../../../../src/modules/blog/utils/permission-walkthrough';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const blue = '#154fcf';
const gold = '#ffbb3e';
const ink = '#101a34';
type State = ReturnType<typeof jobFrame>;

function Technician({ pulse }: { pulse: number }) {
  return (
    <>
      <g transform="translate(104 65)">
        <circle r="43" fill="#e0efff" />
        <path d="M-30 29 Q-26 14 0 14 T30 29 Q0 57 -30 29" fill="#09246c" />
        <path d="M-11 3 V18 Q0 32 11 18 V3" fill="#d38356" />
        <path d="M-20 -10 V-1 Q-20 17 0 20 Q20 17 20 -1 V-10" fill="#f4b384" />
        <path d="M-21 0 V-16 H21 V0 L13 -10 H-13Z" fill={ink} />
        <g fill={ink}>
          <circle cx="-8" cy="-1" r="2.3" />
          <circle cx="8" cy="-1" r="2.3" />
        </g>
        <path
          d="M-5 8 Q0 12 5 8"
          stroke={ink}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M-23 -13 A23 22 0 0 1 23 -13Z" fill={gold} />
        <rect x="-27" y="-15" width="54" height="6" rx="3" fill="#f09617" />
        <rect x="-4" y="-37" width="8" height="19" rx="3" fill="#ffdd84" />
      </g>
      <Label x={170} y={83} display size={54} weight={710} color="white">
        Alex
      </Label>
      <Label x={300} y={81} size={39} color="white">
        Technician
      </Label>
      <g transform={`translate(622 65) scale(${1 + pulse * 0.09})`}>
        <rect x="-90" y="-30" width="180" height="60" rx="30" fill="white" />
        <path
          d="M-65 0 l8 9 17 -19"
          fill="none"
          stroke={blue}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Label x={15} align="middle" y={12} size={34} weight={680} color={blue}>
          Active
        </Label>
      </g>
      <Label x={1210} y={79} align="end" size={34} color="white">
        Fictional example
      </Label>
    </>
  );
}

function Decision({
  y,
  label,
  result,
  reveal = 1,
  predicting = false,
}: {
  y: number;
  label: string;
  result?: boolean;
  reveal?: number;
  predicting?: boolean;
}) {
  return (
    <g transform={`translate(625 ${y})`}>
      <Label x={0} y={13} size={38} weight={580}>
        {label}
      </Label>
      {result === undefined ? (
        predicting ? (
          <g>
            <rect x="338" y="-29" width="226" height="58" rx="17" fill="#fff1cd" />
            <Label x={451} y={16} size={46} display align="middle" weight={720}>
              ?
            </Label>
          </g>
        ) : (
          <path d="M428 0h46" fill="none" stroke="#b8c4dd" strokeWidth="6" strokeLinecap="round" />
        )
      ) : (
        <g opacity={reveal} transform={`translate(${(1 - reveal) * 16} 0)`}>
          <rect x="338" y="-29" width="226" height="58" rx="17" fill={result ? blue : gold} />
          <g
            stroke={result ? 'white' : ink}
            strokeWidth="4.5"
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            {result ? (
              <path d="M358 0 l9 10 18 -21" />
            ) : (
              <>
                <path d="M368 -4 v-4 a9 9 0 0 1 18 0 v4" />
                <rect x="364" y="-4" width="26" height="19" rx="4" />
              </>
            )}
          </g>
          <Label
            x={475}
            y={13}
            size={36}
            align="middle"
            color={result ? 'white' : ink}
            weight={670}
          >
            {result ? 'Allowed' : 'Denied'}
          </Label>
        </g>
      )}
    </g>
  );
}

function WorkNote({ state }: { state: State }) {
  const { details, step, elapsed, read } = state;
  const typing = step === 'write' && elapsed < 62;
  const reveal = step === 'read' ? progress(elapsed, 0, 14) : 1;
  return (
    <g transform="translate(93 302)">
      <rect
        width="462"
        height="121"
        rx="19"
        fill="#eef4ff"
        stroke={typing ? blue : 'none'}
        strokeWidth="3"
      />
      {details ? (
        <g opacity={reveal}>
          <Label x={22} y={42} size={32} color="#425274">
            {details.visit}
          </Label>
          <Label x={22} y={96} size={44} weight={660} display>
            {typing
              ? details.note.slice(0, Math.floor(Math.max(0, elapsed - 12) / 3))
              : details.note}
          </Label>
          {typing && (
            <path
              d="M387 87 l5 -18 27 -27 13 13 -27 27Z M414 47 l13 13"
              stroke={blue}
              fill="none"
              strokeWidth="5"
              strokeLinejoin="round"
              transform={`translate(${progress(elapsed, 10, 53) * 12} 0)`}
            />
          )}
        </g>
      ) : read === false ? (
        <Label x={231} y={75} align="middle" display size={43} weight={680}>
          No work details
        </Label>
      ) : (
        <path d="M32 41h170 M32 81h295" stroke="#c6d5f0" strokeWidth="16" strokeLinecap="round" />
      )}
    </g>
  );
}

function JobCard({ scene, frame }: SceneProps<JobScene>) {
  const state = jobFrame(scene, frame);
  const { step, elapsed, assignment, jobStatus } = state;
  const opening = step === 'preview' || step === 'question';
  const assigned = assignment === 'assigned';
  const closed = jobStatus === 'closed';
  const show = (at = 0) => progress(elapsed, at, at + 12);
  const predict = step === 'predict-edit' || step === 'predict-read';
  const rule = {
    preview: 'Alex can read the work details.',
    question: 'Why can’t Alex edit or see the invoice?',
    account: 'Start with an active technician account.',
    assign: 'Alex needs an assignment to read.',
    read: 'Active and assigned? Alex can read.',
    write: 'To edit notes, the job must also be open.',
    limits: 'Technicians can’t see billing or export jobs.',
    closed: 'The job is closed. Alex is still assigned.',
    'predict-edit': scene.heading,
    'deny-edit': 'Closed jobs block changes to work notes.',
    'still-read': 'The assignment still allows reading.',
    unassigned: 'The job is open. Alex has no assignment.',
    'predict-read': scene.heading,
    'deny-read': 'Reading requires an assignment.',
    remove: assigned ? 'Alex can read J101 and edit notes.' : 'Assignment removed. Check again.',
    recheck: 'Reading and editing both require assignment.',
  }[step];
  return (
    <>
      <Technician pulse={step === 'account' ? show(23) - show(49) : 0} />
      <rect x="58" y="133" width="1164" height="425" rx="34" fill="#082266" opacity=".45" />
      <rect x="58" y="123" width="1164" height="425" rx="34" fill="white" />
      <path d="M590 151V419" stroke="#c9d6ee" strokeWidth="3" strokeDasharray="8 9" />
      {opening ? (
        <>
          <Label display x={95} y={214} size={72} weight={710}>
            {scene.heading}
          </Label>
          <Label x={99} y={273} size={39} color={blue}>
            Work notes
          </Label>
        </>
      ) : (
        <>
          <Label display x={92} y={220} size={86} weight={740}>
            {scene.data.job}
          </Label>
          <g
            transform={`translate(443 190) scale(${1 + (step === 'closed' || step === 'write' ? (show() - show(18)) * 0.07 : 0)})`}
          >
            <rect
              x="-111"
              y="-35"
              width="222"
              height="70"
              rx="35"
              fill={closed ? '#fff0ce' : '#e6efff'}
            />
            <Label
              display
              x={0}
              y={15}
              align="middle"
              size={47}
              weight={680}
              color={closed ? ink : blue}
            >
              {closed ? 'Closed' : 'Open'}
            </Label>
          </g>
          <g opacity={step === 'account' ? 0 : step === 'assign' ? show() : 1}>
            <g
              transform="translate(118 263)"
              fill="none"
              stroke={assigned ? blue : ink}
              strokeWidth="5"
              strokeLinecap="round"
            >
              <path d="M-6 10h-5a10 10 0 1 1 0 -20h5 M6 -10h5a10 10 0 1 1 0 20h-5" />
              <path d={assigned ? 'M-10 0H10' : 'M7 -17L-7 17'} />
            </g>
            <Label x={158} y={276} size={40} weight={600}>
              {assigned ? 'Assigned to Alex' : 'Not assigned'}
            </Label>
          </g>
        </>
      )}
      <WorkNote state={state} />
      <Decision
        y={178}
        label="Work details"
        result={state.read}
        predicting={step === 'predict-read'}
        reveal={['read', 'deny-read', 'recheck'].includes(step) ? show() : 1}
      />
      <Decision
        y={250}
        label="Edit notes"
        result={state.edit}
        predicting={step === 'predict-edit'}
        reveal={
          ['question', 'write', 'deny-edit', 'recheck', 'deny-read'].includes(step) ? show() : 1
        }
      />
      <Decision
        y={322}
        label="Billing fields"
        result={state.billing}
        reveal={step === 'question' ? show(36) : step === 'limits' ? show(57) : 1}
      />
      <Decision
        y={394}
        label="Export jobs"
        result={state.exportJobs}
        reveal={step === 'limits' ? show(17) : step === 'question' ? show(44) : 1}
      />
      <path d="M58 447H1222V514Q1222 548 1188 548H92Q58 548 58 514Z" fill={predict ? gold : ink} />
      <Label
        x={640}
        y={513}
        align="middle"
        display
        size={predict ? 56 : 45}
        weight={640}
        color={predict ? ink : 'white'}
      >
        {rule}
      </Label>
      {predict && (
        <path
          d={`M100 542h${1080 * (1 - elapsed / state.duration)}`}
          stroke={ink}
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}
    </>
  );
}

export default {
  kind: 'custom',
  background: 'grid',
  Component: JobCard,
  validate(scene) {
    if (scene.cues.some((cue) => !cue.action))
      throw new Error('Mark every job card cue with an action.');
  },
} satisfies SceneRenderer<JobScene>;
