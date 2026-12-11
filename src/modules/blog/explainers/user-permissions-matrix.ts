import type { CustomScene, Explainer } from '../utils/explainer.ts';
import type { JobScene } from '../utils/permission-walkthrough.ts';

const card = {
  kind: 'custom',
  renderer: 'article/job-card',
  transition: 'cut',
} as const;

export type SummaryScene = CustomScene<
  { view: 'roles' | 'explorer' },
  'server' | 'edit' | 'close' | 'read'
>;

export default {
  title: 'Same technician, different permissions',
  posterFrame: 110,
  audio: 'user-permissions-matrix.mp3',
  narrationCredit:
    'Narration generated with the Kokoro af_heart voice. Original illustrations and fictional job records by Techsouq.',
  toolPrompt:
    'In the permission explorer, choose “Edit work notes” with an active account and an assigned open job. Close it, then switch to “View work details”. Check each step.',
  scenes: [
    {
      ...card,
      chapter: 'What can Alex see?',
      heading: 'Work order',
      data: { job: 'J103' },
      cues: [
        { frames: 48, action: 'preview', text: 'Alex can read this job.' },
        { frames: 88, action: 'question', text: 'Why can’t Alex edit it\nor see the invoice?' },
      ],
    } satisfies JobScene,
    {
      ...card,
      chapter: 'J101 · Open job',
      heading: 'An active technician',
      data: { job: 'J101' },
      cues: [
        { frames: 81, action: 'account', text: 'Alex is a technician\nwith an active account.' },
        { frames: 73, action: 'assign', text: 'J101 is assigned to Alex,' },
        { frames: 71, action: 'read', text: 'so Alex can read the work details.' },
        { frames: 88, action: 'write', text: 'It’s open, so Alex can update\nthe work notes.' },
        {
          frames: 114,
          action: 'limits',
          text: 'Technicians can’t see billing fields\nor export jobs.',
        },
      ],
    } satisfies JobScene,
    {
      ...card,
      chapter: 'J103 · Closed job',
      heading: 'Can Alex save a note?',
      data: { job: 'J103' },
      cues: [
        { frames: 85, action: 'closed', text: 'J103 is still assigned, but closed.' },
        { frames: 74, action: 'predict-edit', text: 'Can Alex save a note?' },
        { frames: 73, action: 'deny-edit', text: 'No. Editing requires an open job.' },
        { frames: 67, action: 'still-read', text: 'The assignment still allows reading.' },
      ],
    } satisfies JobScene,
    {
      ...card,
      chapter: 'J102 · Unassigned job',
      heading: 'Can Alex read it?',
      data: { job: 'J102' },
      cues: [
        { frames: 76, action: 'unassigned', text: 'J102 is open, but unassigned.' },
        { frames: 65, action: 'predict-read', text: 'Can Alex read it?' },
        { frames: 66, action: 'deny-read', text: 'No assignment, no details.' },
      ],
    } satisfies JobScene,
    {
      ...card,
      chapter: 'J101 · Assignment removed',
      heading: 'Remove the assignment',
      data: { job: 'J101' },
      cues: [
        { frames: 101, action: 'remove', text: 'Now remove Alex’s assignment on J101.' },
        { frames: 83, action: 'recheck', text: 'The next requests to read and edit\nboth fail.' },
      ],
    } satisfies JobScene,
    {
      kind: 'custom',
      renderer: 'article/summary',
      chapter: 'Finance and server checks',
      heading: 'Who can see billing fields?',
      data: { view: 'roles' },
      cues: [
        { frames: 111, text: 'Finance can see billing fields\nonly on invoiced jobs.' },
        {
          frames: 114,
          action: 'server',
          text: 'Even with a hidden button,\nthe server must check every request.',
        },
      ],
    } satisfies SummaryScene,
    {
      kind: 'custom',
      renderer: 'article/summary',
      chapter: 'Try it with Alex',
      heading: 'Try the permission explorer',
      data: { view: 'explorer' },
      cues: [
        { frames: 66, text: 'Try Alex’s rule in the explorer.' },
        {
          frames: 95,
          action: 'edit',
          text: 'On an assigned, open job,\nchoose “Edit work notes”.',
        },
        { frames: 54, action: 'close', text: 'Close the job and check again.' },
        { frames: 78, action: 'read', text: 'Then switch to “View work details”.' },
      ],
    } satisfies SummaryScene,
  ],
} satisfies Explainer;
