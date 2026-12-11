import type { RecoveryScene } from '../../../../src/modules/blog/explainers/workflow-automation-checklist';
import { beats } from '../../components/workflow-automation-checklist';
import { WorkLedger } from '../../components/workflow-ledger';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const steps = ['confirm', 'correct', 'eligible', 'check', 'create', 'finish'] as const;
function timing(scene: RecoveryScene) {
  return beats(scene, ...steps);
}

function Recovery({ scene, frame }: SceneProps<RecoveryScene>) {
  const starts = timing(scene);
  const index = starts.findLastIndex((start) => start <= frame);
  if (index < 0) return <WorkLedger step="unknown" title={scene.heading} />;
  const step = steps[index];
  const titles = {
    confirm: 'Existing project confirmed',
    correct: 'Fix the missing reference',
    eligible: 'Recheck eligibility',
    check: 'Check for existing work',
    create: 'Create and link one project',
    finish: scene.data.complete,
  };
  return (
    <WorkLedger
      step={step}
      title={titles[step]}
      emphasis={1 - progress(frame, starts[index], starts[index] + 12)}
    />
  );
}

export default {
  kind: 'custom',
  Component: Recovery,
  background: 'grid',
  validate: timing,
} satisfies SceneRenderer<RecoveryScene>;
