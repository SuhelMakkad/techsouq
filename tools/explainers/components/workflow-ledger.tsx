import {
  booking,
  existingProject,
  heldBooking,
  ledger,
} from '../../../src/modules/blog/utils/workflow-automation-checklist';
import { Label } from './label';
import { blue, Check, gold, Heading, ink, pale, Paper } from './workflow-automation-checklist';

type Step =
  'first' | 'hold' | 'unknown' | 'confirm' | 'correct' | 'eligible' | 'check' | 'create' | 'finish';

export function WorkLedger({
  step,
  title,
  emphasis = 0,
}: {
  step: Step;
  title: string;
  emphasis?: number;
}) {
  const initial = ['first', 'hold', 'unknown'].includes(step);
  const rows = ledger(initial ? [] : [existingProject], {
    corrected: ['correct', 'eligible', 'check', 'create', 'finish'].includes(step),
    eligible: ['eligible', 'check', 'create', 'finish'].includes(step),
    noExistingWork: ['create', 'finish'].includes(step),
  });
  const verified = rows.filter((row) => row.project).length;
  const plain = rows.filter((row) => row.state === 'verified');
  const held = rows.find((row) => row.id === heldBooking)!;
  const lost = rows.find((row) => row.id === booking.id)!;
  const progress = {
    first: '',
    hold: 'Missing customer ID',
    unknown: 'Missing customer ID',
    confirm: 'Missing customer ID',
    correct: 'Customer ID corrected',
    eligible: 'Paid and active',
    check: 'No existing project',
    create: '1 new project',
    finish: '1 new project',
  }[step];
  const job = (y: number, row: typeof lost, visible: boolean, detail: string) => {
    const active =
      row === lost ? step === 'confirm' : !initial && step !== 'finish' && step !== 'confirm';
    const fill = row.project ? pale : gold;
    return (
      <g transform={`translate(0 ${y})`}>
        <Paper x={54} y={0} width={1172} height={104} />
        <Label display x={94} y={70} size={54} weight={710}>
          {row.id}
        </Label>
        {visible && (
          <g transform={`translate(0 ${active ? 10 * emphasis : 0})`}>
            <rect x="410" y="13" width="280" height="78" rx="14" fill={fill} />
            {row.project && <Check x={455} y={52} />}
            <Label
              x={row.project ? 575 : 550}
              y={68}
              size={45}
              weight={670}
              align="middle"
              color={row.project ? blue : ink}
            >
              {row.project ?? (row === lost ? 'Unknown' : 'Held')}
            </Label>
            <Label x={730} y={67} size={41} weight={590}>
              {detail}
            </Label>
          </g>
        )}
      </g>
    );
  };
  return (
    <>
      <Heading>{`${verified} of ${rows.length} verified`}</Heading>
      <Paper x={54} y={138} width={1172} height={104} />
      <Label display x={94} y={208} size={44} weight={710}>
        {plain[0].id + ' to ' + plain.at(-1)!.id}
      </Label>
      <rect x="410" y="151" width="280" height="78" rx="14" fill={pale} />
      <Label x={550} y={205} align="middle" size={43} color={blue} weight={670}>
        {plain.length + ' linked'}
      </Label>
      {plain.map(({ id }, i) => (
        <Check key={id} x={754 + i * 47} y={190} r={19} />
      ))}
      {job(258, held, step !== 'first', progress)}
      {job(
        378,
        lost,
        !['first', 'hold'].includes(step),
        lost.project ? '1 existing project' : 'Reply lost',
      )}
      <Label x={640} y={526} size={37} color="white" align="middle" weight={630}>
        {title}
      </Label>
    </>
  );
}
