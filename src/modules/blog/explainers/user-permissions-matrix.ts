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
  posterFrame: 146,
  audio: 'user-permissions-matrix.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Marin voice. Original illustrations and fictional job records by Techsouq.',
  toolPrompt:
    'In the permission explorer, choose “Edit work notes” with an active account and an assigned open job. Close it, then switch to “View work details”. Check each step.',
  sounds: [
    {
      file: 'user-permissions-matrix-music.mp3',
      from: 0,
      volume: 0.84,
      title: 'Lofi Piano Loop Cmaj 70 BPM.wav',
      creator: 'holizna',
      source: 'https://freesound.org/people/holizna/sounds/629173/',
      openverseId: 'b41449fb-f020-4c3c-ab29-8263a814dd9c',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'soft-button-click.mp3',
      from: 432,
      volume: 0.28,
      title: 'Soft UI Button Click',
      creator: 'Jummit',
      source: 'https://freesound.org/people/Jummit/sounds/528561/',
      openverseId: 'aa763a9d-65bd-4f53-b1ad-a38a4dc1e475',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'ui-button.mp3',
      from: 1298,
      volume: 0.158,
      title: 'UI Button Click',
      creator: 'benzix2',
      source: 'https://freesound.org/people/benzix2/sounds/467951/',
      openverseId: 'd3ab488b-dee1-4c40-89ab-67837664b616',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      ...card,
      chapter: 'What can Alex see?',
      heading: 'Work order',
      data: { job: 'J103' },
      cues: [
        { frames: 76, action: 'preview', text: 'Alex can read this job.' },
        { frames: 82, action: 'question', text: 'Why are editing and billing off limits?' },
      ],
    } satisfies JobScene,
    {
      ...card,
      chapter: 'J101 · Open job',
      heading: 'An active technician',
      data: { job: 'J101' },
      cues: [
        { frames: 104, action: 'account', text: 'Alex is a technician\nwith an active account.' },
        { frames: 78, action: 'assign', text: 'J101 is assigned to Alex.' },
        { frames: 81, action: 'read', text: 'That’s what lets Alex read\nthe work details.' },
        {
          frames: 111,
          action: 'write',
          text: 'It’s open too, so Alex can update\nthe work notes.',
        },
        {
          frames: 134,
          action: 'limits',
          text: 'Technicians can’t export jobs,\nand billing details stay hidden.',
        },
      ],
    } satisfies JobScene,
    {
      ...card,
      chapter: 'J103 · Closed job',
      heading: 'Can Alex save a note?',
      data: { job: 'J103' },
      cues: [
        { frames: 123, action: 'closed', text: 'Now look at J103.\nStill assigned, but closed.' },
        { frames: 81, action: 'predict-edit', text: 'Can Alex save a note?' },
        { frames: 93, action: 'deny-edit', text: 'No. The job has to be open for that.' },
        { frames: 60, action: 'still-read', text: 'Alex can still read it, though.' },
      ],
    } satisfies JobScene,
    {
      ...card,
      chapter: 'J102 · Unassigned job',
      heading: 'Can Alex read it?',
      data: { job: 'J102' },
      cues: [
        {
          frames: 126,
          action: 'unassigned',
          text: 'Let’s flip it. J102 is open,\nbut it’s unassigned.',
        },
        { frames: 72, action: 'predict-read', text: 'Can Alex read this one?' },
        { frames: 71, action: 'deny-read', text: 'No assignment, no details.' },
      ],
    } satisfies JobScene,
    {
      ...card,
      chapter: 'J101 · Assignment removed',
      heading: 'Remove the assignment',
      data: { job: 'J101' },
      cues: [
        { frames: 103, action: 'remove', text: 'Back to J101. Take Alex off the job.' },
        {
          frames: 118,
          action: 'recheck',
          text: 'The next time Alex tries to read or edit,\nboth requests fail.',
        },
      ],
    } satisfies JobScene,
    {
      kind: 'custom',
      renderer: 'article/summary',
      chapter: 'Finance and server checks',
      heading: 'Who can see billing fields?',
      data: { view: 'roles' },
      cues: [
        {
          frames: 126,
          text: 'Even finance can only see billing fields\nonce the job’s been invoiced.',
        },
        {
          frames: 139,
          action: 'server',
          text: 'Hiding a button isn’t enough.\nThe server has to check every request.',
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
          frames: 125,
          action: 'edit',
          text: 'Start with an assigned, open job.\nChoose “Edit work notes”.',
        },
        { frames: 63, action: 'close', text: 'Close the job and check again.' },
        { frames: 140, action: 'read', text: 'Now switch to “View work details”.\nWhat changed?' },
      ],
    } satisfies SummaryScene,
  ],
} satisfies Explainer;
