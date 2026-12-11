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
  posterFrame: 195,
  audio: 'business-data-migration-checklist.mp3',
  narrationCredit:
    'Narration generated with the Kokoro af_heart voice. Original diagrams and fictional rehearsal by Techsouq. Type set in Figtree and Inter.',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/counts',
      chapter: 'The switch decision',
      heading: 'Switch systems today?',
      data: totals,
      cues: [
        { frames: 76, text: 'All 1,210 customers' },
        { frames: 72, action: 'projects', text: 'and all 86 projects arrived.' },
        { frames: 73, action: 'ask', text: 'Would you switch systems today?' },
      ],
    } satisfies Counts,
    {
      kind: 'custom',
      renderer: 'article/counts',
      chapter: 'Reconcile the counts',
      heading: 'Ready to sign off?',
      data: totals,
      cues: [
        { frames: 126, text: 'Our fictional rehearsal starts with\n1,240 customer rows.' },
        { frames: 61, action: 'exclude', text: 'We remove 12 approved test rows' },
        {
          frames: 110,
          action: 'merge',
          text: 'and merge 18 duplicate rows\ninto the accounts we keep.',
        },
        { frames: 68, action: 'result', text: 'That leaves 1,210 customers.' },
        { frames: 44, action: 'compare', text: 'Both totals match.' },
        { frames: 80, action: 'ask', text: 'Ready to sign off?' },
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
        { frames: 69, text: 'Follow project P-041.' },
        { frames: 117, action: 'source', text: 'Its customer, C-140, maps to T-882.' },
        { frames: 93, action: 'import', text: 'But the project landed under T-019.' },
        { frames: 79, action: 'mismatch', text: 'That customer exists.\nIt’s the wrong one.' },
        { frames: 90, action: 'result', text: 'Only 85 of 86 links are correct.' },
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
        { frames: 39, text: 'Hold the switch.' },
        {
          frames: 111,
          action: 'propose',
          text: 'The proposed fix is to link\nthis project to T-882.',
        },
        { frames: 65, action: 'count', text: 'Keep the project count at 86.' },
        {
          frames: 124,
          action: 'retest',
          text: 'Before sign-off, recheck all 86 links,\nidentities and counts.',
        },
        { frames: 60, action: 'workflow', text: 'Have staff repeat the workflow.' },
      ],
    } satisfies Trace,
    {
      kind: 'custom',
      renderer: 'article/worksheet',
      chapter: 'Fill in the worksheet',
      heading: 'Migration worksheet',
      data: owners,
      cues: [
        { frames: 57, text: 'Open the migration worksheet.' },
        { frames: 58, action: 'project', text: 'Write down one project ID,' },
        { frames: 42, action: 'expected', text: 'its expected owner,' },
        { frames: 86, action: 'observed', text: 'and the owner you found in rehearsal.' },
      ],
    } satisfies Worksheet,
  ],
} satisfies Explainer;
