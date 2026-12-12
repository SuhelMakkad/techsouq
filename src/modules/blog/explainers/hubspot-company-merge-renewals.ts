import type { CustomScene, Explainer } from '../utils/explainer.ts';
import type { Renewal, RenewalRows } from '../utils/renewal-lookup.ts';

const rows: RenewalRows = [
  { renewal: 'R-17', customer: 'Harbor Lift', stored: '101', approved: '303' },
  { renewal: 'R-22', customer: 'Harbor Lift', stored: '202', approved: '303' },
  { renewal: 'R-31', customer: 'Canal Lift', stored: '404', approved: '404' },
];

export type RenewalScene = CustomScene<
  { stage: 'stored' | 'refresh' | 'map' | 'test'; rows: RenewalRows },
  | 'first'
  | 'second'
  | 'third'
  | 'merge'
  | 'ask'
  | 'matches'
  | 'primary'
  | 'missing'
  | 'map'
  | 'separate'
  | 'unchanged'
  | 'wrong'
  | 'count'
>;

export type CheckScene = CustomScene<
  { expected: Renewal; other: Renewal },
  'hold' | 'correct' | 'review' | 'company' | 'date'
>;

const sheet = {
  kind: 'custom',
  renderer: 'article/renewal-sheet',
  transition: 'cut',
} as const;

export default {
  title: 'Which renewals still match after a HubSpot merge?',
  posterFrame: 71,
  reserveControls: true,
  audio: 'hubspot-company-merge-renewals.mp3',
  narrationCredit:
    'Narration generated with OpenAI text to speech using the Marin voice. All renewal and company records are fictional.',
  scenes: [
    {
      ...sheet,
      heading: 'Before the HubSpot merge',
      chapter: 'The three renewals',
      data: { stage: 'stored', rows },
      cues: [
        { frames: 91, text: 'Harbor Lift has two pending renewals.' },
        { frames: 78, action: 'first', text: 'One row stores company ID 101.' },
        { frames: 63, action: 'second', text: 'The other stores 202.' },
        { frames: 95, action: 'third', text: 'Canal Lift has one renewal under 404.' },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'After the HubSpot merge',
      chapter: 'Try the stored IDs',
      data: { stage: 'refresh', rows },
      cues: [
        { frames: 65, text: 'In the refreshed company export,' },
        { frames: 76, action: 'merge', text: 'Harbor Lift is now 303.' },
        { frames: 45, action: 'ask', text: 'With the old IDs,' },
        { frames: 63, text: 'which renewals still match?' },
        { frames: 78, action: 'matches', text: 'Only R-31 for Canal Lift.' },
        { frames: 53, action: 'primary', text: 'If Harbor keeps 101,' },
        { frames: 71, text: 'R-17 also matches.' },
        { frames: 79, action: 'missing', text: 'R-22 still drops out.' },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'Use the verified ID map',
      chapter: 'Map both IDs to 303',
      data: { stage: 'map', rows },
      cues: [
        { frames: 57, text: 'In the new-ID example,' },
        { frames: 70, text: 'use the verified company map.' },
        { frames: 95, action: 'map', text: 'Point both old Harbor IDs to 303.' },
        { frames: 114, action: 'separate', text: 'Keep R-17 and R-22 as separate renewals.' },
        { frames: 94, action: 'unchanged', text: 'Canal Lift stays on 404.' },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'What if R-22 points to 404?',
      chapter: 'Test a wrong ID',
      data: { stage: 'test', rows },
      cues: [
        { frames: 66, text: 'What if R-22' },
        { frames: 89, action: 'wrong', text: 'points to 404 instead?' },
        { frames: 62, action: 'count', text: 'All three rows still match,' },
      ],
    } satisfies RenewalScene,
    {
      kind: 'custom',
      renderer: 'article/contract-check',
      heading: 'Wrong customer for R-22',
      chapter: 'Check the contract register',
      data: { expected: rows[1], other: rows[2] },
      cues: [
        { frames: 95, text: 'but R-22 is under the wrong customer.' },
        { frames: 44, action: 'hold', text: 'Hold the reminders.' },
        { frames: 94, action: 'correct', text: 'Correct R-22 to 303.' },
        { frames: 78, action: 'review', text: 'Make sure each renewal appears once.' },
        { frames: 31, action: 'company', text: 'Check its company' },
        { frames: 41, action: 'date', text: 'and original due date' },
        { frames: 77, text: 'against the contract register.' },
      ],
    } satisfies CheckScene,
  ],
} satisfies Explainer;
