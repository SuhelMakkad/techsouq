import type { DeskScene } from '../../../../src/modules/blog/explainers/stripe-payment-link-project-deposits';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import {
  matchDeposit,
  type DepositJob,
  type DepositPayment,
} from '../../../../src/modules/blog/utils/project-deposit';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const ink = '#101a34';
const blue = '#134bcc';
const gold = '#ffbb3e';
const centers = [342, 938];
const folder =
  'M0 23 Q0 0 23 0 H192 Q207 0 218 12 L228 23 Q236 32 250 32 H536 Q560 32 560 56 V202 Q560 226 536 226 H24 Q0 226 0 202Z';

function Check({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="21" fill={blue} />
      <path
        d="M-10 0l7 7 14-15"
        fill="none"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

type StatusValue = '?' | 'Hold' | 'Start';

function Status({ value }: { value: StatusValue }) {
  if (value === '?')
    return (
      <g>
        <circle
          cx="501"
          cy="73"
          r="26"
          fill="#fff2cc"
          stroke={ink}
          strokeDasharray="5 5"
          strokeWidth="2"
        />
        <Label x={501} y={87} size={40} align="middle" weight={750}>
          ?
        </Label>
      </g>
    );
  const start = value === 'Start';
  return (
    <g transform="translate(369 45)">
      <rect width="165" height="56" rx="28" fill={start ? blue : gold} />
      {start ? (
        <path
          d="M24 29l10 10 19-22"
          fill="none"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path d="M30 16v24m13-24v24" stroke={ink} strokeWidth="7" />
      )}
      <Label x={64} y={40} weight={700} size={34} color={start ? 'white' : ink}>
        {value}
      </Label>
    </g>
  );
}

function JobFolder({
  job,
  center,
  guess,
  status,
  stamp,
  record,
  highlight,
  mark,
  emphasis,
}: {
  job: DepositJob;
  center: number;
  guess?: string;
  status: StatusValue;
  stamp: number;
  record: string;
  highlight: boolean;
  mark: number;
  emphasis: number;
}) {
  const shared = record === 'Shared link' && !guess;
  return (
    <g transform={`translate(${center - 280} 120)`}>
      <path d={folder} fill="#082876" transform="translate(0 7)" />
      <path d={folder} fill="#fff" />
      <Label display x={27} y={73} size={62} weight={730}>
        {job.id}
      </Label>
      <g
        transform={`translate(451 73) scale(${0.8 + stamp * 0.2}) translate(-451 -73)`}
        opacity={stamp}
      >
        <Status value={status} />
      </g>
      <rect x="15" y="102" width="530" height="54" rx="12" fill="#ffdf90" opacity={emphasis} />
      <Label x={28} y={142} size={40} weight={720}>{`$${job.amount} ${job.currency}`}</Label>
      <Label x={532} y={141} size={34} align="end">{`${job.customer} · ${job.date}`}</Label>
      <g transform={`translate(0 ${6 * (1 - mark)})`} opacity={mark}>
        <rect
          x="20"
          y="163"
          width="520"
          height="51"
          rx="12"
          fill={guess ? '#fff2cc' : highlight ? blue : '#eaf0ff'}
          stroke={guess ? '#986000' : 'none'}
          strokeWidth="2.5"
          strokeDasharray="9 6"
        />
        {shared && (
          <g
            transform="translate(165 188) rotate(-38)"
            stroke={blue}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          >
            <path d="M-5-9h-8a9 9 0 0 0 0 18h8M5-9h8a9 9 0 0 1 0 18H5M-9 0H9" />
          </g>
        )}
        <Label
          x={shared ? 307 : 280}
          y={201}
          size={35}
          weight={660}
          align="middle"
          color={guess ? ink : highlight ? 'white' : blue}
        >
          {guess ?? record}
        </Label>
      </g>
    </g>
  );
}

function Receipt({ payment, identify }: { payment: DepositPayment; identify: number }) {
  const amount = `$${payment.amount} ${payment.currency}`;
  return (
    <g>
      <path
        d="M14 0H962Q976 0 976 14V26a14 14 0 0 0 0 28V66Q976 80 962 80H14Q0 80 0 66V54a14 14 0 0 0 0-28V14Q0 0 14 0Z"
        fill="#fffbf0"
      />
      <path d="M745 0v80" stroke="#9aa5bc" strokeWidth="3" strokeDasharray="7 6" />
      <Check x={57} y={40} />
      <Label x={95} y={53} size={36} weight={680}>{`Paid ${amount}`}</Label>
      <Label x={710} y={52} size={35} align="end">{`${payment.customer} · ${payment.date}`}</Label>
      <rect x="769" y="10" width={178 * identify} height="60" rx="12" fill={gold} />
      <Label x={858} y={53} size={38} weight={720} align="middle">{`ID ${payment.id}`}</Label>
    </g>
  );
}

type Action = NonNullable<DeskScene['cues'][number]['action']>;

function BillingDesk({ scene, frame }: SceneProps<DeskScene>) {
  const { jobs, payments, stage } = scene.data;
  const cue = (name: Action) => actionFrames(scene, name)[0] ?? Infinity;
  const reached = (name: Action) => frame >= cue(name);
  const invoice = stage === 'invoice';
  const second = stage === 'second';
  const [payment] = payments;
  const match = matchDeposit(jobs, payment);
  const target = match?.job;
  const enter = (name: Action, duration = 12) =>
    reached(name) ? progress(frame, cue(name), cue(name) + duration) : 0;
  const reveal = enter('receipt', 13);
  const dock = invoice && match ? progress(frame, cue('receipt') + 35, cue('receipt') + 63) : 0;
  const guessing = reached('split') && !reached('hold');
  const identify = reached('identify');
  const emphasis =
    stage === 'shared'
      ? enter('details') * (1 - progress(frame, cue('identify') - 12, cue('identify')))
      : 0;

  let heading = scene.heading;
  if (stage === 'shared' && reached('hold'))
    heading = identify ? 'What the ID tells you' : 'The details fit both jobs';
  if (guessing) heading = reached('repeat') ? 'The same job twice?' : 'One payment each?';
  if (second && reached('hold')) heading = 'Still no match';
  if (invoice) {
    if (!reached('save')) heading = 'Replay with an invoice';
    if (reached('check')) heading = 'Check the payment';
    if (match && reached('active'))
      heading = `${match.job.id} is ${match.canStart ? 'active' : 'inactive'}`;
    if (match?.canStart && reached('start')) heading = `Start only ${match.job.id}`;
  }

  return (
    <>
      <Label display x={62} y={86} size={75} color="white" weight={650}>
        {heading}
      </Label>
      <Label x={1216} y={51} size={31} align="end" color="white" weight={680}>
        Billing desk
      </Label>
      <Label x={1216} y={87} size={29} align="end" color="white">
        Fictional data
      </Label>
      {jobs.map((job, i) => {
        const start = reached('start') && target === job && match?.canStart;
        const unknown = stage === 'shared' && !reached('hold');
        const showInvoice = invoice && (i === 0 || reached('save'));
        const highlight = target === job && reached('save');
        const stamp = start ? enter('start') : stage === 'shared' && !unknown ? enter('hold') : 1;
        const mark = guessing
          ? enter(reached('repeat') ? 'repeat' : 'split')
          : highlight
            ? enter('save')
            : 1;
        let guess;
        if (guessing) {
          guess = reached('repeat')
            ? i === 0
              ? 'No payment?'
              : `${payment.id} + ${payments[1].id}?`
            : `${payments[i].id}?`;
        }
        return (
          <JobFolder
            key={job.id}
            job={job}
            center={centers[i]}
            guess={guess}
            status={start ? 'Start' : unknown ? '?' : 'Hold'}
            record={invoice ? (showInvoice ? job.invoice! : 'Awaiting invoice') : 'Shared link'}
            highlight={highlight}
            stamp={stamp}
            mark={mark}
            emphasis={emphasis}
          />
        );
      })}

      {!invoice &&
        payments.map((item, i) => (
          <g
            key={item.id}
            transform={`translate(152 ${374 + i * 94})`}
            opacity={second && i === 0 ? 1 : reveal}
          >
            <Receipt payment={item} identify={enter('identify', 16)} />
          </g>
        ))}
      {stage === 'shared' && !reached('receipt') && (
        <g opacity={1 - progress(frame, cue('receipt') - 12, cue('receipt'))}>
          <Label x={640} y={466} size={50} weight={630} color="white" align="middle">
            Two deposits due
          </Label>
        </g>
      )}
      {identify && (
        <g opacity={enter('identify', 18)}>
          <Label
            x={640}
            y={525}
            size={44}
            weight={630}
            color="white"
            align="middle"
          >{`Payment ${payment.id}   ·   Job unknown`}</Label>
        </g>
      )}
      {invoice && !reached('receipt') && (
        <Label x={640} y={466} size={48} weight={620} color="white" align="middle">
          {reached('check')
            ? `Open ${payment.invoice}`
            : reached('save')
              ? 'Save the number before sending'
              : 'Before payment'}
        </Label>
      )}
      {invoice && match && (
        <g
          opacity={reveal}
          transform={`translate(${360 + (centers[jobs.indexOf(match.job)] - 640) * dock} 387)`}
        >
          <path
            d="M18 0H542Q560 0 560 18V60a14 14 0 0 0 0 28V134Q560 152 542 152H18Q0 152 0 134V88a14 14 0 0 0 0-28V18Q0 0 18 0Z"
            fill="#fffbf0"
          />
          <path d="M15 74H545" stroke="#9aa5bc" strokeWidth="3" strokeDasharray="8 7" />
          <Label x={280} y={51} size={41} align="middle" weight={760} color={blue}>
            {payment.invoice!}
          </Label>
          <Check x={48} y={112} />
          <Label
            x={84}
            y={124}
            size={35}
            weight={690}
          >{`Paid $${payment.amount} ${payment.currency}`}</Label>
          <Label x={530} y={124} size={34} align="end">{`ID ${payment.id}`}</Label>
          <g opacity={progress(frame, cue('receipt') + 53, cue('receipt') + 65)}>
            <path d="M280-40V0" stroke="white" strokeWidth="6" />
            <Check x={280} y={-19} />
          </g>
        </g>
      )}
      {reached('proof') && (
        <Label x={centers[0]} y={475} size={46} weight={650} color="white" align="middle">
          Needs its own proof
        </Label>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: BillingDesk,
  background: 'grid',
  validate(scene) {
    const { stage, jobs, payments } = scene.data;
    const required: Record<typeof stage, Action[]> = {
      shared: ['receipt', 'hold', 'details', 'identify'],
      second: ['receipt', 'split', 'repeat', 'hold'],
      invoice: ['save', 'check', 'receipt', 'active', 'start', 'proof'],
    };
    const actions = scene.cues.flatMap((cue) => cue.action ?? []);
    if (actions.join() !== required[stage].join())
      throw new Error('Check the order of the billing desk cues.');
    if (
      jobs.length !== 2 ||
      payments.length !== (stage === 'second' ? 2 : 1) ||
      payments.some((p) => !p.succeeded) ||
      (stage === 'invoice' && matchDeposit(jobs, payments[0])?.job !== jobs[1])
    ) {
      throw new Error(
        'Show two jobs, successful payments and the second job’s saved invoice on replay.',
      );
    }
  },
} satisfies SceneRenderer<DeskScene>;
