import type { CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import {
  beats,
  blue,
  gold,
  ink,
  pale,
  Paper,
} from '../../components/workflow-automation-checklist';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Worksheet = CustomScene<{ field: string }, 'evidence'>;

function WorksheetPrompt({ scene, frame }: SceneProps<Worksheet>) {
  const [start] = beats(scene, 'evidence');
  const underline = progress(frame, start, start + 26);
  return (
    <>
      <Label display x={64} y={106} size={80} weight={650} color="white">
        {scene.heading}
      </Label>
      <Paper x={64} y={157} width={1152} height={382} />
      <path d="M136 157v382" stroke={pale} strokeWidth="4" />
      {[215, 348, 481].map((y) => (
        <circle key={y} cx="100" cy={y} r="11" fill={blue} />
      ))}
      <Label x={175} y={227} size={37} color={blue} weight={680}>
        2. Action rules
      </Label>
      <rect x="170" y="275" width={850 * underline} height="24" fill={gold} />
      <Label x={175} y={293} size={44} weight={640}>
        {scene.data.field}
      </Label>
      <path d="M174 335H1160" stroke={pale} strokeWidth="4" />
      <g opacity={progress(frame, start + 10, start + 24)}>
        <Label display x={175} y={414} size={63} weight={660} color={ink}>
          {'What should your operator\ncheck before retrying?'}
        </Label>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: WorksheetPrompt,
  background: 'grid',
  validate: (scene) => {
    beats(scene, 'evidence');
  },
} satisfies SceneRenderer<Worksheet>;
