import type { DecisionScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';
import { Decision } from '../decision';

// Keep the ticket silhouette and calendar specific to the booking lesson.
function BookingTicket(props: SceneProps<DecisionScene>) {
  const { scene } = props;
  return (
    <Decision
      {...props}
      card={
        <>
          <path
            d="M30 0 H594 Q624 0 624 30 V338 a16 16 0 0 0 0 32 V458 Q624 488 594 488 H30 Q0 488 0 458 V370 a16 16 0 0 0 0 -32 V30 Q0 0 30 0Z"
            fill="#fffefa"
          />
          <g
            transform="translate(42 37)"
            stroke="#164dd0"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <rect y="8" width="68" height="62" rx="10" />
            <path d="M0 28 H68 M17 0 V15 M51 0 V15 M22 48 l8 8 16 -17" />
          </g>
          <Label display x={137} y={65} size={48} weight={650}>
            {scene.item}
          </Label>
          <Label x={138} y={112} size={31} color="#4d5d78" weight={450}>
            {scene.detail}
          </Label>
        </>
      }
    />
  );
}

export default {
  kind: 'decision',
  Component: BookingTicket,
  background: 'grid',
} satisfies SceneRenderer<DecisionScene>;
