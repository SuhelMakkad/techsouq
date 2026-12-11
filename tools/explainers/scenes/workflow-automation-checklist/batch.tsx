import type { BatchScene } from '../../../../src/modules/blog/explainers/workflow-automation-checklist';
import {
  booking,
  bookings,
  deliveries,
  repeats,
} from '../../../../src/modules/blog/utils/workflow-automation-checklist';
import { Label } from '../../components/label';
import {
  beats,
  Envelope,
  gold,
  Heading,
  pale,
  Paper,
} from '../../components/workflow-automation-checklist';
import { WorkLedger } from '../../components/workflow-ledger';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function timing(scene: BatchScene) {
  return beats(scene, 'deliver', 'repeat', 'count', 'first', 'hold', 'unknown');
}

function Batch({ scene, frame }: SceneProps<BatchScene>) {
  const [deliver, repeat, count, first, hold, unknown] = timing(scene);
  if (frame >= first) {
    return (
      <WorkLedger
        step={frame < hold ? 'first' : frame < unknown ? 'hold' : 'unknown'}
        title={scene.data.review}
      />
    );
  }
  const zoom = progress(frame, 2, 42);
  const fold = progress(frame, repeat + 8, count + 6);
  const title =
    frame < deliver
      ? scene.heading
      : frame < repeat
        ? deliveries.length + ' notifications'
        : frame < count
          ? repeats.length + ' repeats'
          : bookings.length + ' distinct bookings';
  return (
    <>
      <Heading>{title}</Heading>
      {deliveries.map((id, i) => {
        const original = bookings.indexOf(id);
        const copy = i >= bookings.length;
        const x = 395 + (original % 4) * 242;
        const y = 205 + Math.floor(original / 4) * 134;
        const focus = id === booking.id;
        const left = copy ? 143 + (x - 143) * fold : focus ? 640 + (x - 640) * zoom : x;
        const top = focus ? 321 + (y - 321) * zoom : y;
        const scale = focus ? 1 + 1.86 * (1 - zoom) : 1;
        const marked = frame >= repeat && repeats.includes(id);
        return (
          <g key={i} opacity={focus ? 1 : progress(frame, 25, 42)}>
            {copy && fold > 0 && (
              <g opacity={fold}>
                <path
                  d={`M182 ${y}h83m-16 -16 16 16-16 16`}
                  stroke={gold}
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Label x={103} y={y + 13} size={35} color="white" weight={650} align="middle">
                  Repeat
                </Label>
              </g>
            )}
            <g
              transform={`translate(${left} ${top}) scale(${scale})`}
              opacity={copy ? Math.max(0, 1 - fold * 1.8) : 1}
            >
              <Paper x={-111} y={-54} width={222} height={108} fill={marked ? gold : 'white'} />
              <Envelope x={-64} y={0} size={0.75} color={marked ? 'white' : pale} />
              <Label x={32} y={15} align="middle" size={43} weight={700} display>
                {id}
              </Label>
            </g>
          </g>
        );
      })}
    </>
  );
}

export default {
  kind: 'custom',
  Component: Batch,
  background: 'grid',
  validate: timing,
} satisfies SceneRenderer<BatchScene>;
