import type { ReplyScene } from '../../../../src/modules/blog/explainers/freshdesk-first-response-deadlines';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const ink = '#101a34';
const gold = '#ffbb3e';
const blue = '#174ac6';

const tickets = [
  { id: 'A', due: 'Mon 10:00', sent: 'Mon 09:00', cue: 'a' },
  { id: 'B', due: 'Mon 16:00', sent: 'Mon 15:00', cue: 'b' },
  { id: 'C', due: 'Tue 10:00', sent: 'Tue 12:00', cue: 'c' },
] as const;

function Envelope({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill="none"
      stroke={color}
      strokeWidth="4"
      strokeLinejoin="round"
    >
      <rect x="-25" y="-18" width="50" height="36" rx="6" />
      <path d="M-23 -15L0 3L23 -15" />
    </g>
  );
}

function ReplySlips(props: SceneProps<ReplyScene>) {
  const paper = props.id + '-' + props.scene.data.view;

  return (
    <>
      <defs>
        <radialGradient id={paper} cx="74%" cy="10%" r="94%">
          <stop stopColor="#3276ff" />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
        <pattern id={paper + '-dots'} width="38" height="38" patternUnits="userSpaceOnUse">
          <circle cx="19" cy="19" r="2" fill="white" fillOpacity="0.16" />
        </pattern>
      </defs>
      <rect width="1280" height="720" fill={blue} />
      <rect width="1280" height="720" fill={`url(#${paper})`} />
      <rect width="1280" height="720" fill={`url(#${paper}-dots)`} />
      <Comparison {...props} />
    </>
  );
}

function Comparison({ scene, frame }: SceneProps<ReplyScene>) {
  const { view } = scene.data;
  const swapping = view === 'swap';

  function reveal(action: NonNullable<ReplyScene['cues'][number]['action']>, delay = 0) {
    const [from] = actionFrames(scene, action);
    return progress(frame, from + delay, from + delay + 14);
  }

  if (view === 'question') {
    const score = reveal('score');

    return (
      <>
        <Label display x={640} y={130} size={86} align="middle" color="white">
          {scene.heading}
        </Label>
        <Label x={640} y={202} size={40} align="middle" color="white">
          A fictional first reply example
        </Label>
        {['Sent Monday', 'Due Monday'].map((label, index) => (
          <g key={label} transform={`translate(${356 + index * 568} 380)`}>
            <rect x="-261" y="-116" width="522" height="246" rx="34" fill={index ? ink : 'white'} />
            <Label x={0} y={-48} size={46} align="middle" color={index ? 'white' : ink}>
              {label}
            </Label>
            {index ? (
              <Label display x={0} y={81} size={126} align="middle" color={gold}>
                ?
              </Label>
            ) : (
              <g opacity={reveal('sent')}>
                <Envelope x={-48} y={2 + 26 * (1 - score)} color={blue} />
                <Envelope x={48} y={2 + 26 * (1 - score)} color={blue} />
                <g opacity={score}>
                  <Label display x={0} y={92} size={58} align="middle" color={blue}>
                    2 of 2 on time
                  </Label>
                </g>
              </g>
            )}
          </g>
        ))}
      </>
    );
  }

  if (view === 'report') {
    return (
      <>
        <Label display x={640} y={104} size={82} align="middle" color="white">
          {scene.heading}
        </Label>
        {['Run 1', 'Run 2'].map((title, i) => (
          <g key={title} transform={`translate(${66 + 590 * i} 158)`}>
            <rect width="556" height="368" fill="white" rx="32" />
            <Label display x={32} y={64} size={50}>
              {title}
            </Label>
            <Label x={520} y={62} size={42} align="end">
              {i ? '1 of 2 on time' : '2 of 2 on time'}
            </Label>
            {['A', 'B'].map((ticket, j) => (
              <g
                key={ticket}
                transform={`translate(24 ${94 + 130 * j})`}
                opacity={reveal('list', j * 6)}
              >
                <rect width="508" height="114" rx="20" fill={i && j ? gold : '#e5efff'} />
                <Label display x={35} y={77} size={60}>
                  {ticket}
                </Label>
                <Label x={116} y={74} size={44}>
                  {j ? '16:00' : '10:00'}
                </Label>
                <Label x={482} y={74} align="end" size={44} weight={700}>
                  {i && j ? 'Late' : 'On time'}
                </Label>
              </g>
            ))}
          </g>
        ))}
      </>
    );
  }

  const swap = swapping ? progress(frame, 9, 47) : 0;
  const due = reveal('due');
  const sentFocus = swapping ? reveal('sent') - reveal('late') : 0;
  const late = swapping ? reveal('late') : reveal('c', 55);

  return (
    <>
      <Label display x={64} y={92} size={72} color="white">
        {scene.heading}
      </Label>
      <Label x={1216} y={90} size={42} color="white" align="end">
        {swapping ? 'Run 2' : 'Run 1'}
      </Label>

      <rect x="58" y="138" width="770" height="400" rx="32" fill="white" />
      <Label x={195} y={197} size={38}>
        Due
      </Label>
      <Label x={506} y={197} size={38}>
        First reply
      </Label>
      <path d="M86 420H800" stroke="#93b1db" strokeDasharray="9 8" strokeWidth="3" />

      {tickets.map(({ id, due: deadline }, i) => (
        <g key={id} transform={`translate(121 ${264 + i * 104})`}>
          <circle r="35" fill={ink} />
          <Label display x={0} y={16} align="middle" size={46} color="white">
            {id}
          </Label>
          <g opacity={swapping ? 1 : reveal(i === 2 ? 'tuesday' : 'monday')}>
            <Label x={68} y={16} size={43}>
              {deadline}
            </Label>
          </g>
        </g>
      ))}

      {tickets.map(({ id, sent, cue }, i) => {
        // Fold the two moving replies into envelopes before they cross.
        const direction = [0, 1, -1][i];
        const fold = Math.sin(Math.PI * swap) * Math.abs(direction);
        const y = 264 + (i + direction * swap) * 104;

        const show = swapping ? 1 : reveal(cue);
        const missed = id === 'C' ? late : 0;
        const width = 354 - 272 * fold;

        return (
          <g
            key={id}
            opacity={show}
            transform={`translate(${622 + direction * 98 * fold + 20 * (1 - show)} ${y})`}
          >
            <rect x={-width / 2} y="-40" width={width} height="80" rx="17" fill="#e5efff" />
            <rect
              x={-width / 2}
              y="-40"
              width={width}
              height="80"
              rx="17"
              fill={gold}
              opacity={missed}
            />
            {id !== 'C' && sentFocus > 0 && (
              <rect
                x="-177"
                y="-40"
                width="354"
                height="80"
                rx="17"
                fill="none"
                stroke={blue}
                strokeWidth="6"
                opacity={sentFocus}
              />
            )}
            <g opacity={Math.max(0, 1 - 5 * fold)}>
              <Label x={-154} y={14} size={39}>
                {sent}
              </Label>
              {missed > 0 && (
                <Label x={151} y={14} size={36} weight={730} align="end">
                  Late
                </Label>
              )}
            </g>
            {fold > 0 && (
              <g opacity={Math.min(1, fold * 3)}>
                <Envelope x={0} y={0} color={id === 'B' ? blue : ink} />
              </g>
            )}
          </g>
        );
      })}

      <rect x="856" y="138" width="366" height="400" rx="32" fill={ink} />
      <Label x={1039} y={201} size={42} align="middle" color="white">
        On time
      </Label>
      <path d="M887 224H1191" stroke="white" strokeOpacity=".35" strokeWidth="2" />
      <Label x={1039} y={281} size={38} align="middle" color="white">
        Sent Monday
      </Label>
      <Label display x={1039} y={355} size={75} align="middle" color="white">
        2 of 2
      </Label>
      <Label x={1039} y={422} size={38} align="middle" color="white">
        Due Monday
      </Label>
      <g opacity={1 - due}>
        <Label display x={1039} y={501} size={79} align="middle" color={gold}>
          ?
        </Label>
      </g>
      <g opacity={due}>
        <Label display x={1039} y={501} size={75} align="middle" color={swapping ? gold : 'white'}>
          {swapping ? '1 of 2' : '2 of 2'}
        </Label>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: ReplySlips,
  validate(scene) {
    const actions = {
      question: ['sent', 'score'],
      first: ['monday', 'tuesday', 'a', 'b', 'c', 'due'],
      swap: ['sent', 'late', 'due'],
      report: ['list'],
    }[scene.data.view];

    const sequence = scene.cues.flatMap(({ action }) => (action ? [action] : []));
    if (!actions || sequence.join() !== actions.join()) {
      throw new Error('Check the order of the reply and deadline cues.');
    }
  },
} satisfies SceneRenderer<ReplyScene>;
