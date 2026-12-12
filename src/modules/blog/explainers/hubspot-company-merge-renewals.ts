import type { CustomScene, Explainer } from '../utils/explainer.ts';
import type { Renewal, RenewalRows } from '../utils/renewal-lookup.ts';

const rows: RenewalRows = [
  { renewal: 'R-17', customer: 'Harbor Lift', stored: '101', approved: '303' },
  { renewal: 'R-22', customer: 'Harbor Lift', stored: '202', approved: '303' },
  { renewal: 'R-31', customer: 'Canal Lift', stored: '404', approved: '404' },
];

export type RenewalScene = CustomScene<
  { stage: 'stored' | 'refresh' | 'map' | 'test'; rows: RenewalRows },
  | 'disappear'
  | 'first'
  | 'second'
  | 'third'
  | 'merge'
  | 'exact'
  | 'ask'
  | 'matches'
  | 'primary'
  | 'missing'
  | 'map'
  | 'separate'
  | 'unchanged'
  | 'wrong'
  | 'follow'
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
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Marin. All renewal and company records are fictional.',
  sounds: [
    {
      file: 'hubspot-company-merge-renewals-piano.mp3',
      from: 0,
      volume: 1,
      title: 'Chill Lofi Epiano Loop 80 BPM.wav',
      creator: 'holizna',
      source: 'https://freesound.org/people/holizna/sounds/629170/',
      openverseId: 'dc318916-e4a2-4902-a481-6140e7b4ea23',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'sliding-envelope.mp3',
      from: 28,
      volume: 1,
      title: 'Sliding Envelope.wav',
      creator: 'MTJohnson',
      source: 'https://freesound.org/people/MTJohnson/sounds/444431/',
      openverseId: '224c60fe-feca-4d07-817f-62e68625953b',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'soft-button-click.mp3',
      from: 1308,
      volume: 0.29,
      title: 'Soft UI Button Click',
      creator: 'Jummit',
      source: 'https://freesound.org/people/Jummit/sounds/528561/',
      openverseId: 'aa763a9d-65bd-4f53-b1ad-a38a4dc1e475',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'electronic-ping.mp3',
      from: 1964,
      volume: 0.036,
      title: 'soft electronic ping',
      creator: 'Metrolynn',
      source: 'https://freesound.org/people/Metrolynn/sounds/719210/',
      openverseId: 'b97aa2cc-d5c9-4e72-b3fa-8c54af06148a',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      ...sheet,
      heading: 'Before the HubSpot merge',
      chapter: 'Two missing renewals',
      data: { stage: 'stored', rows },
      cues: [
        { frames: 63, text: 'Harbor Lift has two contracts' },
        { frames: 37, text: 'up for renewal.' },
        { frames: 59, action: 'disappear', text: 'So why would both disappear' },
        { frames: 82, text: 'when you merge two records in HubSpot?' },
        { frames: 37, action: 'first', text: 'Look at the company IDs' },
        { frames: 38, text: 'in your spreadsheet.' },
        { frames: 68, text: 'One renewal says 101.' },
        { frames: 59, action: 'second', text: 'The other says 202.' },
        { frames: 47, action: 'third', text: 'And over here, Canal Lift' },
        { frames: 81, text: 'has its own renewal under 404.' },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'After the HubSpot merge',
      chapter: 'Try the stored IDs',
      data: { stage: 'refresh', rows },
      cues: [
        { frames: 78, text: 'Now we merge the two Harbor records.' },
        { frames: 90, action: 'merge', text: 'In the new export, Harbor Lift is 303.' },
        { frames: 74, action: 'exact', text: 'If your sheet only shows exact matches,' },
        { frames: 88, action: 'ask', text: 'which renewals will you see?' },
        { frames: 88, action: 'matches', text: 'Just one! R-31, for Canal Lift.' },
        { frames: 51, action: 'primary', text: 'Even if Harbor keeps 101,' },
        { frames: 58, text: 'you only get R-17 back.' },
        { frames: 75, action: 'missing', text: 'R-22 is still missing.' },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'Verify the merge history',
      chapter: 'Map both IDs to 303',
      data: { stage: 'map', rows },
      cues: [
        { frames: 64, text: 'So let’s go back to 303.' },
        { frames: 37, text: 'Check the merge history,' },
        { frames: 96, action: 'map', text: 'then point both old Harbor IDs to 303.' },
        { frames: 49, action: 'separate', text: 'Keep the two renewals separate.' },
        { frames: 68, action: 'unchanged', text: 'And leave Canal on 404.' },
      ],
    } satisfies RenewalScene,
    {
      ...sheet,
      heading: 'Watch R-22',
      chapter: 'Test a wrong ID',
      data: { stage: 'test', rows },
      cues: [
        { frames: 36, text: 'Now watch what happens' },
        { frames: 95, action: 'wrong', text: 'if I send R-22 to 404 instead.' },
        { frames: 43, action: 'count', text: 'Three out of three.' },
        { frames: 65, text: 'Looks good, right?' },
        { frames: 73, action: 'follow', text: 'Wait. Follow that middle line.' },
      ],
    } satisfies RenewalScene,
    {
      kind: 'custom',
      renderer: 'article/contract-check',
      heading: 'Wrong customer for R-22',
      chapter: 'Check the contract register',
      data: { expected: rows[1], other: rows[2] },
      cues: [
        { frames: 33, text: 'We’re about to send' },
        { frames: 58, text: 'Harbor’s reminder to Canal Lift!' },
        { frames: 42, action: 'hold', text: 'Hold the reminders.' },
        { frames: 76, action: 'correct', text: 'Let’s put R-22 back on 303.' },
        { frames: 32, text: 'Before you hit send,' },
        { frames: 27, action: 'review', text: 'check each renewal' },
        { frames: 54, text: 'against the contract register.' },
        { frames: 55, action: 'company', text: 'One row, the right customer,' },
        { frames: 48, action: 'date', text: 'and the original due date.' },
        { frames: 71, text: 'Now you’re ready.' },
      ],
    } satisfies CheckScene,
  ],
} satisfies Explainer;
