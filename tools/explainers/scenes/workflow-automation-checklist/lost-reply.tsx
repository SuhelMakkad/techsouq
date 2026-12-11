import type { RequestScene } from '../../../../src/modules/blog/explainers/workflow-automation-checklist';
import { booking } from '../../../../src/modules/blog/utils/workflow-automation-checklist';
import { Label } from '../../components/label';
import {
  beats,
  blue,
  Envelope,
  gold,
  Heading,
  ink,
  pale,
  Paper,
} from '../../components/workflow-automation-checklist';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function timing(scene: RequestScene) {
  return beats(scene, 'ask', 'trace', 'send', 'lost', 'unknown');
}

function Station({
  index,
  compact,
  value,
  detail,
  alert,
}: {
  index: number;
  compact: boolean;
  value: string;
  detail: string;
  alert?: boolean;
}) {
  return (
    <g transform={`translate(${208 + index * 432} 0)`}>
      <Paper x={-161} y={147} width={322} height={compact ? 210 : 278} />
      <g
        transform={compact ? 'translate(0 184) scale(.73)' : 'translate(0 204)'}
        stroke={ink}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {index === 0 && (
          <>
            <rect x="-39" y="-29" width="78" height="65" rx="10" fill={pale} />
            <path d="M-38 -9H38M-21 -35v14M21 -35v14" />
            <path d="M-13 11l9 9L14 3" fill="none" stroke={blue} strokeWidth="7" />
          </>
        )}
        {index === 1 && (
          <>
            <rect x="-31" y="-34" width="65" height="70" rx="8" fill={pale} />
            <path d="M-38 -20h14M-38 0h14M-38 20h14" />
            <path d="M-10 -13h28M-10 0h28M-10 13H9" stroke={blue} />
          </>
        )}
        {index === 2 && (
          <>
            <path d="M-43 22v-44q0-8 9-8h23l12 12h29q8 0 8 9v33z" fill={blue} />
            <path d="M-42 29l9-35h81L38 30h-80z" fill={pale} />
          </>
        )}
      </g>
      <Label x={0} y={compact ? 251 : 286} size={36} weight={630} align="middle">
        {['Booking system', 'Work ledger', 'Project system'][index]}
      </Label>
      <rect
        x="-148"
        y={compact ? 266 : 303}
        width="296"
        height={compact ? 79 : 109}
        rx="14"
        fill={alert ? gold : pale}
      />
      <Label
        display
        x={0}
        y={compact ? 323 : 355}
        size={54}
        weight={720}
        align="middle"
        color={alert ? ink : blue}
      >
        {value}
      </Label>
      {!compact && (
        <Label x={0} y={395} size={31} align="middle">
          {detail}
        </Label>
      )}
    </g>
  );
}

function LostReply({ scene, frame }: SceneProps<RequestScene>) {
  const [ask, trace, send, lost, unknown] = timing(scene);
  const intro = frame < trace;
  const sent = intro || frame >= send + 27;
  const outbound = progress(frame, trace + 9, trace + 42);
  const request = progress(frame, send, send + 30);
  const reply = intro ? 1 : progress(frame, lost, lost + 22);
  const paused = intro || frame >= unknown;
  const question = (intro && frame >= ask) || frame >= unknown + 36;
  const title = question
    ? scene.data.question
    : intro || frame >= lost + 22
      ? scene.heading
      : 'Follow ' + booking.id;
  return (
    <>
      <Heading>{title}</Heading>
      {question && (
        <g
          transform={`translate(517 75) scale(${progress(frame, intro ? ask : unknown + 36, intro ? ask + 12 : unknown + 48)})`}
        >
          <circle r="37" fill={gold} />
          <path
            d="M-18 -2a18 18 0 1 1 6 16M-18 -15v15h14"
            fill="none"
            stroke={ink}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
      {[369, 801].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 274)`}
          d="M0 0H94M78 -15L94 0L78 15"
          fill="none"
          stroke="white"
          strokeWidth="7"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
      {!intro && outbound > 0 && outbound < 1 && (
        <Envelope x={330 + 188 * outbound} y={274} color="white" />
      )}
      {!intro && request > 0 && request < 1 && (
        <Envelope x={762 + 188 * request} y={274} color="white" />
      )}
      <Station compact={intro} index={0} value={booking.id} detail={'Paid · ' + booking.customer} />
      <Station
        compact={intro}
        index={1}
        value={
          paused ? 'Unknown' : frame < trace + 36 ? 'Ready' : frame < send ? booking.id : 'Waiting'
        }
        detail={paused ? 'No reply' : frame < send ? 'Create project' : 'Request sent'}
        alert={paused}
      />
      <Station
        compact={intro}
        index={2}
        value="?"
        detail={sent ? 'Request received' : 'Awaiting request'}
      />
      {sent && (
        <g>
          {intro && <path d="M1072 358V426" stroke={gold} strokeWidth="6" />}
          <path
            d={
              intro
                ? 'M1072 426v42q0 32-32 32H672q-32 0-32-32V368'
                : 'M1072 426v42q0 32-32 32H672q-32 0-32-32V436'
            }
            stroke="white"
            strokeWidth="5"
            strokeDasharray="10 11"
            fill="none"
            opacity=".65"
          />
          <path
            d="M627 451l13-15 13 15"
            transform={intro ? 'translate(0 -68)' : undefined}
            stroke="white"
            strokeWidth="5"
            fill="none"
          />
          {reply > 0 && (
            <>
              <path
                d="M1072 426v42q0 32-32 32H856"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - reply}
                stroke={gold}
                strokeWidth="6"
                fill="none"
              />
              <Envelope
                x={1072 - 216 * Math.max(0, (reply - 0.25) / 0.75)}
                y={426 + 74 * Math.min(1, reply * 4)}
              />
            </>
          )}
          {reply === 1 && (
            <>
              <circle cx="889" cy="475" r="20" fill={ink} stroke={gold} strokeWidth="4" />
              <path
                d="M882 468l14 14m0-14l-14 14"
                fill="none"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <Label x={591} y={512} align="end" size={43} color="white" weight={650}>
                Reply lost
              </Label>
            </>
          )}
        </g>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: LostReply,
  background: 'grid',
  validate: timing,
} satisfies SceneRenderer<RequestScene>;
