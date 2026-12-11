import type { CustomScene } from './explainer.ts';
import { checkExamplePermission, type PermissionExampleInput } from './permission-explorer.ts';

const jobs = {
  J101: { assignment: 'assigned', jobStatus: 'open', visit: 'Bay 1 · 9 am', note: 'Check valve' },
  J103: {
    assignment: 'assigned',
    jobStatus: 'closed',
    visit: 'Bay 2 · 10 am',
    note: 'Seal replaced',
  },
  J102: { assignment: 'unassigned', jobStatus: 'open' },
} as const;

type Step =
  | 'preview'
  | 'question'
  | 'account'
  | 'assign'
  | 'read'
  | 'write'
  | 'limits'
  | 'closed'
  | 'predict-edit'
  | 'deny-edit'
  | 'still-read'
  | 'unassigned'
  | 'predict-read'
  | 'deny-read'
  | 'remove'
  | 'recheck';

export type JobScene = CustomScene<{ job: keyof typeof jobs }, Step>;

// The video controls when to reveal an answer. Only the explorer decides access.
export function jobFrame(scene: JobScene, frame: number) {
  const job = jobs[scene.data.job];
  let elapsed = frame;
  const cue = scene.cues.find(({ frames }) => {
    if (elapsed < frames) return true;
    elapsed -= frames;
    return false;
  });
  if (!cue?.action) throw new Error('Each job card cue needs an action.');
  const step = cue.action;
  // Show the original assignment for 1.5 seconds before the change.
  const removed = (step === 'remove' && elapsed >= 45) || step === 'recheck';
  const assignment = removed ? 'unassigned' : job.assignment;
  const allowed = (action: PermissionExampleInput['action']) =>
    checkExamplePermission({ account: 'active', assignment, jobStatus: job.jobStatus, action })
      .allowed;

  const pending =
    ['account', 'assign', 'unassigned', 'predict-read'].includes(step) ||
    (step === 'remove' && removed);
  const read = pending ? undefined : allowed('view-work');
  const edit =
    pending || ['preview', 'read', 'closed', 'predict-edit'].includes(step)
      ? undefined
      : allowed('edit-notes');
  const showLimits = !['preview', 'account', 'assign', 'read', 'write'].includes(step);
  const updated = edit && ['write', 'limits', 'remove'].includes(step);

  return {
    step,
    elapsed,
    duration: cue.frames,
    assignment,
    jobStatus: job.jobStatus,
    details:
      read && 'visit' in job
        ? { visit: job.visit, note: updated ? 'Valve tested' : job.note }
        : undefined,
    read,
    edit,
    billing: showLimits ? allowed('view-billing') : undefined,
    exportJobs: showLimits ? allowed('export-jobs') : undefined,
  };
}
