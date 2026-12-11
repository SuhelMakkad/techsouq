import type { LookupScene } from '../../../../src/modules/blog/explainers/workflow-automation-checklist';
import {
  booking,
  existingProject,
  findLink,
} from '../../../../src/modules/blog/utils/workflow-automation-checklist';
import { Label } from '../../components/label';
import {
  beats,
  blue,
  Check,
  gold,
  Heading,
  ink,
  pale,
  Paper,
} from '../../components/workflow-automation-checklist';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function timing(scene: LookupScene) {
  return beats(scene, 'found', 'match', 'record', 'risk', 'unclear', 'assign');
}

function ProjectSearch({ scene, frame }: SceneProps<LookupScene>) {
  const [found, match, record, risk, unclear, assign] = timing(scene);
  const alternate = frame >= unclear;
  const project = findLink(!alternate && frame >= match ? [existingProject] : []);
  const link = frame >= record && project;
  const draw = progress(frame, match, match + 21);
  const title = alternate
    ? 'If the search is unclear'
    : frame >= risk
      ? 'Retry risks a duplicate'
      : frame >= match
        ? 'Check the customer'
        : scene.heading;
  return (
    <>
      <Heading>{title}</Heading>
      <Paper x={54} y={145} width={466} height={267} />
      <Label x={92} y={206} size={40} weight={650}>
        Booking system
      </Label>
      <Label x={92} y={288} size={74} display weight={700} color={blue}>
        {booking.id}
      </Label>
      <Paper x={760} y={145} width={466} height={267} />
      <rect x="781" y="165" width="424" height="62" rx="14" fill={pale} />
      <g stroke={blue} strokeWidth="5" fill="none" strokeLinecap="round">
        <circle cx="816" cy="193" r="13" />
        <path d="M826 203l10 10" />
      </g>
      <Label x={855} y={209} size={37}>
        {booking.id.slice(0, Math.floor(booking.id.length * progress(frame, 28, 65)))}
      </Label>
      {frame < found && (
        <>
          <Label x={993} y={300} align="middle" size={38}>
            Project system
          </Label>
          <path
            d="M800 338h382"
            stroke={blue}
            strokeWidth="6"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - progress(frame, 28, found)}
          />
        </>
      )}
      {frame >= found && (
        <g opacity={progress(frame, found, found + 12)}>
          <Label x={797} y={297} size={alternate ? 54 : 64} color={blue} display weight={700}>
            {alternate ? 'No clear match' : existingProject.id}
          </Label>
        </g>
      )}
      {[92, 797].map((x, i) => {
        if (i && frame < found) return null;
        return (
          <g key={x}>
            <rect
              x={x - 17}
              y="318"
              width="424"
              height="76"
              rx="15"
              fill={project ? pale : 'white'}
            />
            <Label x={x} y={372} size={46} weight={620}>
              {i ? (alternate ? 'No verified link' : existingProject.customer) : booking.customer}
            </Label>
            {project && (
              <g opacity={draw}>
                <Check x={x + 358} y={355} />
              </g>
            )}
          </g>
        );
      })}
      {project && (
        <g opacity={draw}>
          <path d="M520 355H760" stroke="white" strokeWidth="5" strokeDasharray="8 9" />
          <Label x={640} y={324} size={40} color="white" weight={700} align="middle">
            Match
          </Label>
        </g>
      )}
      {alternate && (
        <g opacity={progress(frame, assign, assign + 14)}>
          <Paper x={54} y={145} width={466} height={267} fill={gold} />
          <Label x={92} y={208} size={38}>
            Owner
          </Label>
          <Label display x={92} y={294} size={82} weight={700}>
            {scene.data.owner}
          </Label>
          <Label x={92} y={370} size={39}>
            {'Review at ' + scene.data.review}
          </Label>
        </g>
      )}
      <Paper x={54} y={445} width={1172} height={96} fill={ink} />
      <Label x={90} y={509} size={42} color="white">
        Work ledger
      </Label>
      <Label x={435} y={509} size={44} color="white" weight={680}>
        {booking.id}
      </Label>
      <path
        d="M591 492h82m-17-15 17 15-17 15"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Label x={715} y={509} size={44} color="white" weight={680}>
        {link || '—'}
      </Label>
      <g transform={`translate(0 ${link ? 8 * (1 - progress(frame, record, record + 10)) : 0})`}>
        <rect x="925" y="460" width="277" height="66" rx="15" fill={link ? 'white' : gold} />
        {link && <Check x={978} y={493} r={20} />}
        <Label x={link ? 1087 : 1063} y={507} size={40} align="middle" weight={660}>
          {link ? 'Verified' : 'Unknown'}
        </Label>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: ProjectSearch,
  background: 'grid',
  validate: timing,
} satisfies SceneRenderer<LookupScene>;
