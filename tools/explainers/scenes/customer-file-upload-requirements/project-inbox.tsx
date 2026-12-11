import type { InboxScene } from '../../../../src/modules/blog/explainers/customer-file-upload-requirements';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import {
  fileAccess,
  fileLimit,
  MB,
  projectFiles,
} from '../../../../src/modules/blog/utils/project-inbox';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const blue = '#164dd0';
const ink = '#0e1428';
const muted = '#495b7b';
const gold = '#ffb938';
const reference = projectFiles[1].reference;
const limit = `${fileLimit / MB} MB per file`;

function FileIcon({ image }: { image: boolean }) {
  return (
    <g
      transform="translate(75 -36)"
      fill="none"
      stroke={blue}
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M8 0H37L56 19V64Q56 72 48 72H8Q0 72 0 64V8Q0 0 8 0Z" fill="#e1e9ff" />
      <path d="M37 0V19H56" />
      {image ? (
        <>
          <circle cx="20" cy="32" r="5" fill={blue} />
          <path d="m10 57 11-11 6 6 11-15 10 20Z" fill={blue} />
        </>
      ) : (
        <path d="M13 31H42M13 43H42M13 55H30" />
      )}
    </g>
  );
}

function Lock({ x = 925 }: { x?: number }) {
  return (
    <g transform={`translate(${x} -22)`}>
      <path d="M9 23V13a12 12 0 0 1 24 0v10" fill="none" stroke={ink} strokeWidth="5" />
      <rect y="17" width="42" height="30" rx="6" fill={ink} />
      <path d="M21 29V36" stroke="white" strokeLinecap="round" strokeWidth="5" />
    </g>
  );
}

type Status = ReturnType<typeof fileAccess> | 'checking' | 'size';

function CustomerStatus({ status, fill, frame }: { status: Status; fill: number; frame: number }) {
  if (status === 'locked') {
    return (
      <>
        <rect x="456" y="-10" width="216" height="22" rx="11" fill="#dbe6ff" />
        <rect x="456" y="-10" width={216 * fill} height="22" rx="11" fill={blue} />
        <Label
          x={814}
          y={16}
          size={43}
          color={blue}
          align="end"
        >{`${Math.round(fill * 100)}%`}</Label>
      </>
    );
  }
  if (status === 'checking' || status === 'size') {
    return (
      <>
        <path
          d="M0-21A21 21 0 1 1-21 0"
          transform={`translate(479 0) rotate(${frame * 7})`}
          fill="none"
          stroke={blue}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <Label x={522} y={status === 'size' ? 14 : -4} size={40}>
          {status === 'size' ? 'Size check' : 'Received'}
        </Label>
        {status === 'checking' && (
          <Label x={522} y={35} size={33} color={muted}>
            Checking file
          </Label>
        )}
      </>
    );
  }
  const available = status === 'available';
  const held = status === 'held';
  return (
    <>
      <circle cx="479" cy="0" r="25" fill={available ? blue : held ? gold : ink} />
      <path
        d={available ? 'M467 0l8 8 16-17' : held ? 'M479-14V1l10 5' : 'M470-9l18 18m0-18-18 18'}
        stroke={held ? ink : 'white'}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Label x={522} y={available ? 15 : -4} size={41} weight={650} color={available ? blue : ink}>
        {available ? 'Available' : held ? 'Check delayed' : 'Rejected'}
      </Label>
      {!available && (
        <Label x={522} y={35} size={32} color={muted}>
          {held ? `Reference ${reference}` : `Over ${fileLimit / MB} MB`}
        </Label>
      )}
    </>
  );
}

function StaffAccess({
  status,
  guess,
  opened,
}: {
  status: Status;
  guess: boolean;
  opened: boolean;
}) {
  if (guess)
    return (
      <>
        <rect
          x="920"
          y="-36"
          width="256"
          height="72"
          rx="18"
          fill="#f1f5ff"
          stroke="#91a7d2"
          strokeWidth="3"
          strokeDasharray="9 7"
        />
        <Label x={1048} y={17} size={49} align="middle" color={ink}>
          ?
        </Label>
      </>
    );
  if (status === 'available')
    return (
      <>
        <rect x="920" y="-36" width="256" height="72" rx="18" fill={blue} />
        <Label x={1028} y={14} size={40} color="white" weight={620} align="middle">
          {opened ? 'Opened' : 'Open'}
        </Label>
        <path
          d={opened ? 'M1113 0l10 10 20-21' : 'M1115 12l25-25m-23 0h23v23'}
          fill="none"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    );
  if (status === 'rejected' || status === 'size')
    return (
      <>
        <path d="M926 0H964" stroke={muted} strokeWidth="6" strokeLinecap="round" />
        <Label x={990} y={14} size={39} color={muted}>
          No file
        </Label>
      </>
    );
  return (
    <>
      <Lock />
      <Label x={990} y={14} size={40}>
        {status === 'held' ? 'Held' : 'Locked'}
      </Label>
    </>
  );
}

// A real change of view after the click makes the difference between access and approval visible.
function ArtworkPreview({
  reveal,
  available,
  approval,
}: {
  reveal: number;
  available: boolean;
  approval: boolean;
}) {
  return (
    <g>
      <rect x="42" y="330" width="1196" height="220" rx="25" fill="#eff4ff" />
      <g transform="translate(72 351)">
        <rect width="394" height="178" rx="8" fill="white" />
        <rect x="12" y="12" width="370" height="154" rx="5" fill="#e1e9ff" />
        <g opacity={1 - reveal} transform="translate(157 87) scale(1.9)">
          {available ? (
            <path
              d="M0 17L36 -19M4 -19H36V13"
              stroke={blue}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          ) : (
            <Lock x={0} />
          )}
        </g>
        <g opacity={reveal}>
          <rect x="12" y="12" width="370" height="154" fill="#99c9ff" />
          <circle cx="253" cy="81" r="52" fill="#ffbc41" />
          <path d="M12 107 106 37 212 119 320 72 382 108V166H12Z" fill="#3674f5" />
          <path d="M12 132 88 90 190 131 274 110 382 67V166H12Z" fill="#0e40c4" />
          <path d="M12 166V108L151 146 266 126 382 140V166Z" fill="#101e54" />
          <path
            d="M146 43q9-2 16 6 6-10 16-10m-3 24q7-2 13 4 4-7 12-8"
            stroke="#101e54"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </g>
      <Label display x={513} y={423} size={55} weight={650}>
        {reveal > 0 ? 'Artwork opened' : 'Staff preview'}
      </Label>
      <Label x={515} y={488} size={40} color={muted}>
        {approval
          ? 'Business approval pending'
          : available
            ? 'Technical check passed'
            : 'Waiting for the check'}
      </Label>
    </g>
  );
}

function ProjectInbox({ scene, frame }: SceneProps<InboxScene>) {
  const { view } = scene.data;
  const cue = (action: NonNullable<InboxScene['cues'][number]['action']>) =>
    actionFrames(scene, action)[0] ?? Infinity;
  const upload = cue('upload');
  const result = cue('result');
  const compare = view === 'compare';
  const guess = compare && frame < cue('answer');
  const intro = view === 'artwork' && frame < upload;
  const fileCount = view === 'artwork' ? 1 : view === 'brief' ? 2 : 3;
  const open = frame - cue('open');
  const opened = open >= 34;
  const message = frame >= cue('message');
  const followUp = frame >= cue('follow-up');
  return (
    <>
      {compare ? (
        <Label display x={640} y={83} size={66} color="white" weight={650} align="middle">
          {scene.heading}
        </Label>
      ) : (
        <>
          <path
            d="M50 76V40Q50 32 58 32H81L94 45H124Q132 45 132 53V80Q132 88 124 88H58Q50 88 50 80Z"
            fill={gold}
          />
          <path d="M50 55H132V80Q132 88 124 88H58Q50 88 50 80Z" fill="#ffda83" />
          <Label display x={158} y={81} size={62} color="white" weight={650}>
            {scene.heading}
          </Label>
          <Label x={450} y={75} size={36} color="white">
            Fictional project
          </Label>
          {!intro && (
            <Label x={1220} y={77} align="end" size={41} color="white" weight={620}>
              {limit}
            </Label>
          )}
        </>
      )}
      <rect
        x="42"
        y="118"
        width="1196"
        height={intro ? 432 : 78 + fileCount * 118}
        rx="26"
        fill="white"
      />
      <path d="M42 144Q42 118 68 118H1212Q1238 118 1238 144V196H42Z" fill="#e1e9ff" />
      <g fill={muted}>
        <Label x={76} y={170} size={35} color={muted}>
          File
        </Label>
        <Label x={455} y={170} size={35} color={muted}>
          Customer
        </Label>
        <Label x={903} y={170} size={35} color={muted}>
          Authorized staff
        </Label>
      </g>
      {intro && (
        <g>
          <rect
            x="73"
            y="227"
            width="1134"
            height="292"
            rx="19"
            fill="#f5f8ff"
            stroke="#97b2eb"
            strokeWidth="3"
            strokeDasharray="12 10"
          />
          <path
            d="M276 417V320M234 362l42-42 42 42M207 406v38h138v-38"
            fill="none"
            stroke={blue}
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Label display x={423} y={359} size={64} weight={650}>
            Choose a file
          </Label>
          <g opacity={progress(frame, cue('limit'), cue('limit') + 14)}>
            <Label x={425} y={436} size={52} color={blue}>{`Up to ${limit}`}</Label>
          </g>
        </g>
      )}
      {!intro &&
        projectFiles.slice(0, fileCount).map((file, i) => {
          const current = !compare && i === fileCount - 1;
          const age = frame - (view === 'logo' ? 0 : upload);
          const show = current ? progress(age, 0, 12) : 1;
          const status: Status =
            !current || frame >= result
              ? fileAccess(file.bytes, file.result)
              : view === 'logo'
                ? 'size'
                : frame >= cue('received')
                  ? 'checking'
                  : 'locked';
          const highlight = compare && !guess && status === 'available';
          return (
            <g
              key={file.name}
              opacity={show}
              transform={`translate(0 ${255 + 118 * i + 14 * (1 - show)})`}
            >
              {i > 0 && <path d="M72-59H1208" stroke="#d7e0f4" strokeWidth="2" />}
              {highlight && (
                <rect
                  x="51"
                  y="-53"
                  width="1178"
                  height="106"
                  rx="18"
                  fill="#e8f0ff"
                  stroke={blue}
                  strokeWidth="4"
                  opacity={progress(frame, cue('answer'), cue('answer') + 12)}
                />
              )}
              <FileIcon image={file.name.endsWith('.jpg')} />
              <Label x={155} y={-4} size={41} weight={630}>
                {file.name}
              </Label>
              <Label x={155} y={36} size={33} color={muted}>{`${file.bytes / MB} MB`}</Label>
              <CustomerStatus
                status={status}
                frame={frame}
                fill={status === 'locked' ? progress(age, 4, cue('received') - upload - 23) : 0}
              />
              <StaffAccess status={status} guess={guess} opened={opened} />
            </g>
          );
        })}
      {view === 'artwork' && !intro && (
        <ArtworkPreview
          reveal={opened ? progress(open, 34, 50) : 0}
          available={frame >= result}
          approval={frame >= cue('approval')}
        />
      )}
      {open >= 0 && open < 44 && (
        <g
          transform={`translate(${1190 - 106 * progress(open, 0, 29)} ${414 - 138 * progress(open, 0, 29)})`}
          opacity={1 - progress(open, 34, 44)}
        >
          <path
            d="M0 0l9 62 14-16 18 30 14-9-18-29 24-2Z"
            fill={ink}
            stroke="white"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>
      )}
      {view === 'brief' && frame >= result && (
        <g opacity={progress(frame, result, result + 12)}>
          <path
            d="M72 473H1208Q1238 473 1238 503V520Q1238 550 1208 550H72Q42 550 42 520V503Q42 473 72 473M488 474l24-22 24 22"
            fill="#ffdb8c"
          />
          <Label x={640} y={526} size={40} align="middle" weight={620}>
            {followUp
              ? `Contact the team with ${reference}. No need to resend.`
              : message
                ? `File received. Check delayed. Reference ${reference}.`
                : 'The check timed out. The brief stays locked.'}
          </Label>
        </g>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: ProjectInbox,
  background: 'grid',
  validate(scene) {
    const { view } = scene.data;
    const actions = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));
    const order = {
      artwork: ['limit', 'upload', 'received', 'result', 'open', 'approval'],
      brief: ['upload', 'received', 'result', 'message', 'follow-up'],
      logo: ['result'],
      compare: ['answer'],
    };
    if (actions.join() !== order[view].join()) throw new Error(`Check cue order for ${view}.`);
  },
} satisfies SceneRenderer<InboxScene>;
