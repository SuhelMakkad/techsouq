import type { TicketScene } from '../../../../src/modules/blog/explainers/offline-ticket-sales';

import { Label } from '../../components/label';
import { CaptionShade } from '../../components/renewal-documents';
import {
  beats,
  blue,
  Check,
  gold,
  ink,
  pale,
  Paper,
} from '../../components/workflow-automation-checklist';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Stage = TicketScene['data']['stage'];
type Action = NonNullable<TicketScene['cues'][number]['action']>;

const actions = {
  split: ['offline', 'allocate', 'arrive'],
  sales: ['south', 'unused', 'wait'],
  reverse: ['short', 'extra', 'total', 'result'],
  together: ['queue', 'issue', 'result'],
} satisfies Record<Stage, Action[]>;

function timing(scene: TicketScene) {
  const order: Action[] = actions[scene.data.stage];
  const starts = beats(scene, ...order);

  return (action: Action) => starts[order.indexOf(action)] ?? Infinity;
}

function Buyer({ waiting }: { waiting: boolean }) {
  const color = waiting ? gold : ink;

  return (
    <g stroke={ink} strokeWidth="4" fill={color}>
      <circle cy="-18" r="18" />
      <path d="M-32 26Q-32 5 0 5T32 26Q32 30 28 30H-28Q-32 30-32 26Z" />
    </g>
  );
}

function Ticket({ number, sold, unused }: { number: number; sold: number; unused: boolean }) {
  const paper = unused ? gold : pale;

  return (
    <>
      <path
        d="M-43-55H43Q52-55 52-46V14a10 10 0 0 0 0 20V46Q52 55 43 55H-43Q-52 55-52 46V34a10 10 0 0 0 0-20V-46Q-52-55-43-55Z"
        fill={paper}
        stroke={ink}
        strokeWidth="4"
      />
      <path d="M-42 24H42" stroke={ink} strokeWidth="3" strokeDasharray="7 7" />
      <g opacity={1 - sold}>
        <Label x={0} y={1} align="middle" size={46} weight={690}>
          {String(number)}
        </Label>
      </g>
      <g transform={`translate(0 -16) scale(${sold})`}>
        <Check x={0} y={0} r={28} />
      </g>
    </>
  );
}

interface DeskProps {
  name: string;
  x: number;
  tickets: number[];
  buyers: number;
  arrival: number;
  stamp: number;
  waiting?: boolean;
  extra?: number;
  unused?: boolean;
}

function Desk({ name, x, tickets, buyers, arrival, stamp, waiting, extra = 0, unused }: DeskProps) {
  const single = tickets.length === 6;
  const half = single ? 586 : 282;
  const slots = single ? 6 : 4;

  return (
    <g transform={`translate(${x} 0)`}>
      <Paper x={-half} y={146} width={half * 2} height={318} />
      <Label display x={-half + 32} y={209} size={55} weight={690}>
        {name}
      </Label>
      {buyers > 0 && (
        <Label x={half - 32} y={207} size={39} color={blue} align="end">
          {`${buyers} buyers`}
        </Label>
      )}

      {Array.from({ length: slots }, (_, i) => {
        const offset = (i - (slots - 1) / 2) * (single ? 176 : 130);
        const fourth = !single && i === 3;
        const show = fourth ? extra : 1;
        const enter = progress(arrival, i * 4, i * 4 + 14);

        return (
          <g key={i} transform={`translate(${offset} 0)`}>
            {i < buyers && (
              <g opacity={enter} transform={`translate(0 ${271 - 18 * (1 - enter)})`}>
                <Buyer waiting={Boolean(fourth && waiting)} />
              </g>
            )}

            {waiting && fourth && (
              <g transform="translate(0 379)">
                <rect x="-55" y="-36" width="110" height="72" rx="15" fill={gold} />
                <Label x={0} y={13} size={38} weight={720} align="middle">
                  Wait
                </Label>
              </g>
            )}
            {tickets[i] && (
              <g opacity={show} transform={`translate(0 ${379 + 20 * (1 - show)})`}>
                <Ticket
                  number={tickets[i]}
                  sold={i < buyers ? progress(stamp, i * 5, i * 5 + 13) : 0}
                  unused={Boolean(unused && i >= buyers)}
                />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

function TicketDesks({ scene, frame, id }: SceneProps<TicketScene>) {
  const { stage } = scene.data;
  const start = timing(scene);
  const at = (action: Action) => frame >= start(action);

  let heading = scene.heading;
  let note = '6 places left in the workshop';
  let desks: DeskProps[];

  if (stage === 'together') {
    const queue = at('queue');
    heading = queue ? 'One queue, one seller' : scene.heading;
    note = at('result') ? '6 sold. Nobody waits.' : '6 places in one book';

    desks = [
      {
        name: 'Workshop',
        x: 640,
        tickets: [1, 2, 3, 4, 5, 6],
        buyers: queue ? 6 : 0,
        arrival: frame - start('queue'),
        stamp: frame - start('issue'),
      },
    ];
  } else {
    const reverse = stage === 'reverse';
    const selling = stage === 'sales';
    const busy = reverse ? 1 : 0;

    if (at('offline')) note = 'Two offline desks';
    if (at('allocate')) note = '3 tickets each';
    if (at('arrive') || selling) note = '4 at North, 2 at South';

    if (at('unused')) note = '1 unused at South';
    if (at('wait')) note = '5 sold. One waits at North.';
    if (reverse) note = '2 at North, 4 at South';

    if (at('short')) note = '5 sold. One waits at South.';
    if (at('extra')) {
      heading = at('total') ? '8 places reserved' : '4 tickets each';
      note = at('result') ? '6 sold. Two unused.' : 'Enough for either queue';
    }

    desks = ['North', 'South'].map((name, i) => {
      const arrival = stage === 'split' ? frame - start('arrive') : reverse ? frame : 100;
      const stamp = reverse ? frame - 14 : frame - (i === 0 ? 0 : start('south'));

      return {
        name,
        x: i === 0 ? 336 : 944,
        tickets: i === 0 ? [1, 2, 3, 7] : [4, 5, 6, 8],
        buyers: arrival < 0 ? 0 : i === busy ? 4 : 2,
        arrival,
        stamp: stage === 'split' ? -1 : stamp,
        waiting: i === busy && (at('wait') || at('short')) && !at('extra'),
        extra: at('extra') ? progress(frame, start('extra'), start('extra') + 22) : 0,
        unused: i !== busy && (at('unused') || at('short')),
      };
    });
  }

  return (
    <>
      <Label display x={640} y={105} size={88} weight={680} align="middle" color="white">
        {heading}
      </Label>
      {desks.map((desk) => (
        <Desk key={desk.name} {...desk} />
      ))}
      <Label x={640} y={541} size={50} weight={630} align="middle" color="white">
        {note}
      </Label>
      <CaptionShade id={id} />
    </>
  );
}

export default {
  kind: 'custom',
  Component: TicketDesks,
  background: 'grid',
  validate: timing,
} satisfies SceneRenderer<TicketScene>;
