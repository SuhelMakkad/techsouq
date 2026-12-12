import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type PassScene = CustomScene<
  | { view: 'question' }
  | { view: 'rules' }
  | { view: 'split' }
  | { view: 'check' }
  | { view: 'combined'; from: number; to: number },
  | 'compare'
  | 'reserve'
  | 'eligible'
  | 'open'
  | 'reopen'
  | 'status'
  | 'sum'
  | 'once'
  | 'move'
  | 'predict'
  | 'test'
>;

const shot = { kind: 'custom', renderer: 'article/account-overlap', transition: 'cut' } as const;

export default {
  title: 'When does one AppSheet app fit a 120-pass pool?',
  posterFrame: 212,
  audio: 'appsheet-user-pass-budget.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Marin voice. Original animation by Techsouq. The repair shop and account lists are fictional.',
  sounds: [
    {
      file: 'appsheet-user-pass-budget-music.mp3',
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
      file: 'hollow-pop.mp3',
      from: 610,
      volume: 0.074,
      title: 'UI Series: Hollow pop',
      creator: 'brandondelehoy',
      source: 'https://freesound.org/people/brandondelehoy/sounds/333428/',
      openverseId: '2485943f-8c26-4537-a7c1-048f21a8ef86',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'soft-button-click.mp3',
      from: 1647,
      volume: 0.32,
      title: 'Soft UI Button Click',
      creator: 'Jummit',
      source: 'https://freesound.org/people/Jummit/sounds/528561/',
      openverseId: 'aa763a9d-65bd-4f53-b1ad-a38a4dc1e475',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      ...shot,
      chapter: 'Same counts, different totals',
      heading: '100 or 125 passes?',
      data: { view: 'question' },
      cues: [
        { frames: 91, text: 'Same app. Same customer counts.' },
        {
          frames: 151,
          action: 'compare',
          text: 'How could you use 100 passes one month,\nand 125 the next?',
        },
      ],
    },
    {
      ...shot,
      chapter: 'Who uses a pass?',
      heading: 'One calendar month',
      data: { view: 'rules' },
      cues: [
        { frames: 113, text: 'Say a repair shop has\n120 AppSheet User Passes.' },
        { frames: 48, action: 'reserve', text: 'Other apps need 10.' },
        {
          frames: 133,
          action: 'eligible',
          text: 'For one calendar month, count eligible,\nsigned-in external accounts.',
        },
        { frames: 66, action: 'open', text: 'Each one uses a pass per app.' },
        {
          frames: 115,
          action: 'reopen',
          text: 'Open that same app again this month?\nNo extra pass.',
        },
      ],
    },
    {
      ...shot,
      chapter: 'Two separate apps',
      heading: 'Two separate apps',
      data: { view: 'split' },
      cues: [
        { frames: 96, text: 'With separate apps, 90 accounts\nsend in repairs,' },
        { frames: 55, action: 'status', text: 'and 40 check the status.' },
        { frames: 90, action: 'sum', text: 'Add those other 10 and you’re at 140.' },
      ],
    },
    {
      ...shot,
      chapter: 'One app for both jobs',
      heading: 'One app for both jobs',
      data: { view: 'combined', from: 0, to: 40 },
      cues: [
        { frames: 64, text: 'Now put both jobs in one app.' },
        {
          frames: 110,
          action: 'once',
          text: 'See anyone on both lists?\nCount that account just once.',
        },
        { frames: 78, action: 'move', text: 'If all 40 match, subtract 40.' },
        { frames: 88, text: 'That’s 100 passes, including the other 10.' },
      ],
    },
    {
      ...shot,
      chapter: 'What if fewer match?',
      heading: 'Fewer matches',
      data: { view: 'combined', from: 40, to: 15 },
      cues: [
        { frames: 35, text: 'Same counts.' },
        { frames: 67, action: 'move', text: 'But this time, only 15 match.' },
        { frames: 96, text: 'That’s 125. You’re five over!' },
        {
          frames: 115,
          action: 'predict',
          text: 'How many more matches would get you\nback on budget?',
        },
      ],
    },
    {
      ...shot,
      chapter: 'The break-even point',
      heading: 'Five more matches',
      data: { view: 'combined', from: 15, to: 20 },
      cues: [
        { frames: 57, action: 'move', text: 'Five! With 20 shared accounts,' },
        { frames: 86, text: 'you use exactly 120 passes.' },
      ],
    },
    {
      ...shot,
      chapter: 'Test your busiest month',
      heading: 'Match by account',
      data: { view: 'check' },
      cues: [
        { frames: 69, text: 'So match your monthly lists by account.' },
        {
          frames: 153,
          action: 'test',
          text: 'Before you pick a design,\ntry your busiest realistic month.',
        },
      ],
    },
  ] satisfies [PassScene, ...PassScene[]],
} satisfies Explainer;
