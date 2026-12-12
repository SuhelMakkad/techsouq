import type { CustomScene, Explainer } from '../utils/explainer.ts';
import { countCorrectLinks, reconcileCustomers } from '../utils/migration-rehearsal.ts';

const snapshot = 1240;
const excluded = 12;
const absorbed = 18;
const totals = {
  snapshot,
  excluded,
  absorbed,
  expected: reconcileCustomers(snapshot, excluded, absorbed),
  imported: 1210,
  projects: 86,
  importedProjects: 86,
};

const owners = { project: 'P-041', source: 'C-140', expected: 'T-882', observed: 'T-019' };
const trace = {
  ...owners,
  projects: totals.importedProjects,
  correct: countCorrectLinks(85, owners.expected, owners.observed),
};

export type Counts = CustomScene<
  typeof totals,
  'projects' | 'ask' | 'exclude' | 'merge' | 'result' | 'compare'
>;
export type Trace = CustomScene<
  typeof trace,
  'source' | 'import' | 'mismatch' | 'result' | 'propose' | 'count' | 'retest' | 'workflow'
>;
export type Worksheet = CustomScene<typeof owners, 'project' | 'expected' | 'observed'>;

export default {
  title: 'Would you switch systems if the counts match?',
  posterFrame: 251,
  audio: 'business-data-migration-checklist.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Cedar voice. Original diagrams and fictional rehearsal by Techsouq. Type set in Figtree and Inter.',
  sounds: [
    {
      file: 'business-data-migration-checklist-music.mp3',
      from: 0,
      volume: 0.72,
      title: 'Lofi E-Piano Loop 95 BPM.wav',
      creator: 'holizna',
      source: 'https://freesound.org/people/holizna/sounds/629167/',
      openverseId: '1332fa2d-25db-4c10-a811-776e365ed6a3',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'sliding-envelope.mp3',
      from: 828,
      volume: 1,
      title: 'Sliding Envelope.wav',
      creator: 'MTJohnson',
      source: 'https://freesound.org/people/MTJohnson/sounds/444431/',
      openverseId: '224c60fe-feca-4d07-817f-62e68625953b',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'phone-buzz.mp3',
      from: 1220,
      volume: 0.22,
      title: 'phone short buzz',
      creator: 'richwise',
      source: 'https://freesound.org/people/richwise/sounds/476836/',
      openverseId: 'c3af46e7-e083-4dcf-a373-4e645078a5c9',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/counts',
      chapter: 'The switch decision',
      heading: 'Switch systems today?',
      data: totals,
      cues: [
        { frames: 128, text: 'All 1,210 customers made it across.' },
        { frames: 84, action: 'projects', text: 'So did all 86 projects.' },
        { frames: 75, action: 'ask', text: 'Would you switch systems today?' },
      ],
    } satisfies Counts,
    {
      kind: 'custom',
      renderer: 'article/counts',
      chapter: 'Reconcile the counts',
      heading: 'Ready to sign off?',
      data: totals,
      cues: [
        { frames: 160, text: 'Let’s check. We started this rehearsal\nwith 1,240 customer rows.' },
        { frames: 76, action: 'exclude', text: 'Take out 12 approved test rows,' },
        {
          frames: 98,
          action: 'merge',
          text: 'then merge 18 duplicates\ninto the accounts we’re keeping.',
        },
        { frames: 89, action: 'result', text: 'That leaves 1,210 customers.' },
        { frames: 42, action: 'compare', text: 'Both totals match.' },
        { frames: 76, action: 'ask', text: 'Ready to sign off?' },
      ],
    } satisfies Counts,
    {
      kind: 'custom',
      renderer: 'article/owners',
      transition: 'cut',
      chapter: 'Trace project P-041',
      heading: 'Who owns this project?',
      data: trace,
      cues: [
        { frames: 118, text: 'Hang on. Look at project P-041.' },
        { frames: 152, action: 'source', text: 'Its customer, C-140,\nshould now be T-882.' },
        { frames: 122, action: 'import', text: 'But where did the project land?\nT-019.' },
        { frames: 86, action: 'mismatch', text: 'That’s a real customer.\nIt’s the wrong one!' },
        { frames: 97, action: 'result', text: 'So only 85 of 86 links are right.' },
      ],
    } satisfies Trace,
    {
      kind: 'custom',
      renderer: 'article/owners',
      transition: 'cut',
      chapter: 'Before sign-off',
      heading: 'Hold the switch',
      data: trace,
      cues: [
        { frames: 44, text: 'Hold off on the switch.' },
        { frames: 109, action: 'propose', text: 'The proposed fix? Link that project\nto T-882.' },
        { frames: 67, action: 'count', text: 'We should still have 86 projects.' },
        {
          frames: 163,
          action: 'retest',
          text: 'Before you sign off, recheck all 86 links,\nthe identities and the counts.',
        },
        { frames: 74, action: 'workflow', text: 'Have your team run through the work again.' },
      ],
    } satisfies Trace,
    {
      kind: 'custom',
      renderer: 'article/worksheet',
      chapter: 'Fill in the worksheet',
      heading: 'Migration worksheet',
      data: owners,
      cues: [
        { frames: 54, text: 'Try this in the migration worksheet.' },
        { frames: 48, action: 'project', text: 'Pick one project ID.' },
        { frames: 45, action: 'expected', text: 'Write down who should own it,' },
        {
          frames: 122,
          action: 'observed',
          text: 'then who actually got it in rehearsal.\nDo they match?',
        },
      ],
    } satisfies Worksheet,
  ],
} satisfies Explainer;
