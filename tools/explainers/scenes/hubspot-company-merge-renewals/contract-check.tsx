import type { CheckScene } from '../../../../src/modules/blog/explainers/hubspot-company-merge-renewals';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import type { Renewal } from '../../../../src/modules/blog/utils/renewal-lookup';

import { Label } from '../../components/label';
import { blue, CaptionShade, gold, ice, ink, Tower } from '../../components/renewal-documents';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function RecordCard({
  title,
  record,
  warning = false,
}: {
  title: string;
  record: Renewal;
  warning?: boolean;
}) {
  return (
    <>
      <rect x="-254" y="164" width="508" height="361" rx="29" fill="#092a7c" />
      <rect x="-254" y="154" width="508" height="361" rx="29" fill="white" />
      <path
        d="M-254 245V184Q-254 154-224 154H224Q254 154 254 184V245Z"
        fill={warning ? gold : ink}
      />

      <Label x={0} y={215} size={45} align="middle" color={warning ? ink : 'white'} weight={650}>
        {title}
      </Label>
      <Label x={0} y={323} display size={70} align="middle" weight={690}>
        {record.customer}
      </Label>

      <rect x="-174" y="371" width="348" height="106" rx="22" fill={warning ? '#ffebbb' : ice} />
      <Label x={0} y={448} size={71} align="middle" weight={760} color={warning ? ink : blue}>
        {`ID ${record.approved}`}
      </Label>
    </>
  );
}

function Comparison({ hold, corrected }: { hold: boolean; corrected: boolean }) {
  return (
    <g transform="translate(640 329)">
      <circle r="57" fill={corrected ? 'white' : gold} stroke={ink} strokeWidth="6" />
      <g stroke={ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {hold ? (
          <path d="M-13-19V19M13-19V19" strokeWidth="13" />
        ) : (
          <path d={corrected ? 'M-24 1L-7 18L26-18' : 'M-21-10H21M-21 10H21M15-26L-15 26'} />
        )}
      </g>
    </g>
  );
}

function Register({ frame, scene }: SceneProps<CheckScene>) {
  const [review] = actionFrames(scene, 'review');
  const [company] = actionFrames(scene, 'company');
  const [date] = actionFrames(scene, 'date');

  const entries = [
    { text: 'One row per renewal', start: review },
    { text: 'Correct company', start: company + 22 },
    { text: 'Original due date', start: date },
  ];

  return (
    <>
      <Label display x={56} y={104} size={71} weight={680} color="white">
        Check the contract register
      </Label>
      {entries.map(({ text, start }, i) => {
        const reveal = progress(frame, start, start + 14);
        const tick = progress(frame, start + 8, start + 21);

        return (
          <g
            key={text}
            transform={`translate(${138 + reveal * 28} ${160 + i * 132})`}
            opacity={reveal}
          >
            <rect width="948" height="112" rx="24" fill="white" />
            <rect x="28" y="23" width="66" height="66" rx="18" fill={blue} />
            <path
              d="M44 56L57 69L79 42"
              stroke="white"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - tick}
            />
            <Label x={133} y={76} size={57} weight={620}>
              {text}
            </Label>
            <g
              transform="translate(861 58) scale(.68)"
              stroke={ink}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              {i === 0 && (
                <>
                  <rect x="-39" y="-49" width="78" height="95" rx="9" fill={ice} />
                  <path d="M-20-23H19M-20-3H19M-20 17H3" />
                </>
              )}
              {i === 1 && <Tower />}
              {i === 2 && (
                <>
                  <rect x="-49" y="-39" width="98" height="82" rx="13" fill={ice} />
                  <path d="M-49-12H49M-24-52V-29M24-52V-29" />
                  <path d="M-15 12L-4 23L17 3" stroke={blue} />
                </>
              )}
            </g>
          </g>
        );
      })}
    </>
  );
}

function ContractCheck(props: SceneProps<CheckScene>) {
  const { frame, scene } = props;
  const { expected, other } = scene.data;

  const [hold] = actionFrames(scene, 'hold');
  const [correct] = actionFrames(scene, 'correct');
  const [review] = actionFrames(scene, 'review');

  if (frame >= review) return <Register {...props} />;

  const fix = progress(frame, correct + 15, correct + 40);
  const corrected = fix >= 0.5;
  const paused = frame >= hold && !corrected;

  let title = scene.heading;
  if (paused) title = 'Hold the reminders';
  if (corrected) title = `${expected.renewal} belongs to ${expected.customer}`;

  return (
    <>
      <Label display x={56} y={104} size={71} color="white" weight={670}>
        {title}
      </Label>
      <g transform="translate(311 0)">
        <RecordCard title="Contract register" record={expected} />
      </g>
      <g transform={`translate(969 334) scale(1 ${Math.abs(1 - 2 * fix)}) translate(0 -334)`}>
        <RecordCard
          title="Renewal list"
          record={corrected ? expected : other}
          warning={!corrected}
        />
      </g>
      <Comparison hold={paused} corrected={corrected} />
    </>
  );
}

export default {
  kind: 'custom',
  Component: (props) => (
    <>
      <ContractCheck {...props} />
      <CaptionShade id={props.id} />
    </>
  ),
  background: 'grid',
} satisfies SceneRenderer<CheckScene>;
