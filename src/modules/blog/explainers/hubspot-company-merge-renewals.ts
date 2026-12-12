import type { CustomScene, Explainer } from '../utils/explainer.ts';

type Renewal = { renewal: string; customer: string; stored: string; approved: string };

export type RenewalScene = CustomScene<
  { stage: 'stored' | 'refresh' | 'map' | 'check'; rows: Renewal[] },
  | 'first'
  | 'second'
  | 'third'
  | 'matches'
  | 'primary'
  | 'map'
  | 'separate'
  | 'wrong'
  | 'hold'
  | 'correct'
  | 'release'
>;

const rows: Renewal[] = [
  { renewal: 'R-17', customer: 'Harbor Lift', stored: '101', approved: '303' },
  { renewal: 'R-22', customer: 'Harbor Lift', stored: '202', approved: '303' },
  { renewal: 'R-31', customer: 'Canal Lift', stored: '404', approved: '404' },
];

const sheet = {
  kind: 'custom',
  renderer: 'article/renewal-sheet',
  transition: 'cut',
} as const;

export default {
  title: 'Which renewals survive a company merge?',
  posterFrame: 310,
  audio: 'hubspot-company-merge-renewals.mp3',
  narrationCredit:
    'Narration generated with OpenAI text to speech using the Marin voice. All renewal and company records are fictional.',
  scenes: [
    {
      ...sheet,
      heading: 'Three pending renewals',
      chapter: 'Before the merge',
      data: { stage: 'stored', rows },
      cues: [
        {
          frames: 97,
          text: 'Harbor Lift has two pending renewals.',
        },
        {
          frames: 75,
          text: 'One row stores company ID 101.',
          action: 'first',
        },
        {
          frames: 68,
          text: 'The other stores 202.',
          action: 'second',
        },
        {
          frames: 90,
          text: 'Canal Lift has one renewal under 404.',
          action: 'third',
        },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'Refresh the company export',
      chapter: 'With the stored IDs',
      data: { stage: 'refresh', rows },
      cues: [
        {
          frames: 141,
          text: 'In the refreshed company export,\nHarbor Lift is now 303.',
        },
        {
          frames: 112,
          text: 'With the old IDs, which renewals\nstill match?',
        },
        {
          frames: 75,
          text: 'Only R-31 for Canal Lift.',
          action: 'matches',
        },
        {
          frames: 123,
          text: 'If Harbor keeps 101,\nR-17 also matches.',
          action: 'primary',
        },
        {
          frames: 79,
          text: 'R-22 still drops out.',
        },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'Map the old company IDs',
      chapter: 'With the verified map',
      data: { stage: 'map', rows },
      cues: [
        {
          frames: 136,
          text: 'In the new-ID example,\nuse the verified company map.',
        },
        {
          frames: 94,
          text: 'Point both old Harbor IDs to 303.',
          action: 'map',
        },
        {
          frames: 110,
          text: 'Keep R-17 and R-22 as separate renewals.',
          action: 'separate',
        },
        {
          frames: 89,
          text: 'Canal Lift stays on 404.',
        },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'Check each renewal',
      chapter: 'Before using the list',
      data: { stage: 'check', rows },
      cues: [
        {
          frames: 157,
          text: 'What if R-22 points to 404 instead?',
        },
        {
          frames: 161,
          text: 'All three rows still match, but R-22\nis under the wrong customer.',
          action: 'wrong',
        },
        {
          frames: 49,
          text: 'Hold the reminders.',
          action: 'hold',
        },
        {
          frames: 89,
          text: 'Correct R-22 to 303.',
          action: 'correct',
        },
        {
          frames: 78,
          text: 'Make sure each renewal appears once.',
          action: 'release',
        },
        {
          frames: 141,
          text: 'Check its company and original due date\nagainst the contract register.',
        },
      ],
    } satisfies RenewalScene,
  ],
} satisfies Explainer;
