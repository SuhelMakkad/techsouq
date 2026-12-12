import type { CustomScene, Explainer } from '../utils/explainer.ts';
import type { DepositJob, DepositPayment } from '../utils/project-deposit.ts';

export type DeskScene = CustomScene<
  {
    stage: 'shared' | 'second' | 'invoice';
    jobs: [DepositJob, DepositJob];
    payments: DepositPayment[];
  },
  | 'receipt'
  | 'hold'
  | 'details'
  | 'identify'
  | 'split'
  | 'repeat'
  | 'save'
  | 'check'
  | 'active'
  | 'start'
  | 'proof'
>;

const deposit = { customer: 'Northline', date: '8 Nov', amount: 500, currency: 'USD' };
const first = { ...deposit, id: 'J-104', active: true };
const second = { ...deposit, id: 'J-105', active: true };
const shared = { ...deposit, id: 'P71', succeeded: true };

const desk = {
  kind: 'custom',
  renderer: 'article/billing-desk',
  transition: 'cut',
} as const;

export default {
  title: 'Which job can start after a $500 deposit?',
  posterFrame: 246,
  audio: 'stripe-payment-link-project-deposits.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Cedar voice. Original billing desk illustrations by Techsouq. All records are fictional.',
  sounds: [
    {
      file: 'stripe-payment-link-project-deposits-music.mp3',
      from: 0,
      volume: 0.7,
      title: 'Lofi E-Piano Loop 95 BPM.wav',
      creator: 'holizna',
      source: 'https://freesound.org/people/holizna/sounds/629167/',
      openverseId: '1332fa2d-25db-4c10-a811-776e365ed6a3',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'payment-chime.mp3',
      from: 134,
      volume: 0.076,
      title: 'Chime Notification',
      creator: 'Jofae',
      source: 'https://freesound.org/people/Jofae/sounds/380482/',
      openverseId: 'adb6e260-e493-43fd-a56e-8ceb4f477fe2',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'keyboard-enter.mp3',
      from: 1056,
      volume: 0.14,
      title: 'Enter Key Press Mechanical Keyboard',
      creator: 'alpinemesh',
      source: 'https://freesound.org/people/alpinemesh/sounds/627647/',
      openverseId: '9c14f389-95b6-40dd-a843-b08f126c8670',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'soft-button-click.mp3',
      from: 1362,
      volume: 0.31,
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
      ...desk,
      heading: 'Which job can start?',
      chapter: 'One shared link',
      data: { stage: 'shared', jobs: [first, second], payments: [shared] },
      cues: [
        { frames: 128, text: 'Northline owes you two deposits\nof $500 each.' },
        { frames: 93, action: 'receipt', text: 'A payment just came in. $500.' },
        { frames: 84, text: 'Which job can you start?' },
        { frames: 81, action: 'hold', text: 'Neither. Both jobs use the same link.' },
        {
          frames: 127,
          action: 'details',
          text: 'The customer, the amount, even the date,\nfit both jobs.',
        },
        {
          frames: 90,
          action: 'identify',
          text: 'The transaction ID tells you\nwhich payment you’ve got.',
        },
        { frames: 58, text: 'But which job was it for?' },
      ],
    } satisfies DeskScene,
    {
      ...desk,
      heading: 'Two payments, two jobs?',
      chapter: 'A second payment',
      data: {
        stage: 'second',
        jobs: [first, second],
        payments: [shared, { ...shared, id: 'P72' }],
      },
      cues: [
        { frames: 75, action: 'receipt', text: 'Oh, here’s another $500.' },
        { frames: 42, action: 'split', text: 'One for each job?' },
        { frames: 95, action: 'repeat', text: 'Or did Northline pay twice\nfor the same one?' },
        { frames: 51, action: 'hold', text: 'Keep both jobs on hold.' },
      ],
    } satisfies DeskScene,
    {
      ...desk,
      heading: 'An invoice per job',
      chapter: 'Replay with an invoice',
      data: {
        stage: 'invoice',
        jobs: [
          { ...first, invoice: 'INV-104' },
          { ...second, invoice: 'INV-105' },
        ],
        payments: [{ ...deposit, id: 'P73', invoice: 'INV-105', succeeded: true }],
      },
      cues: [
        { frames: 36, text: 'Let’s rewind.' },
        { frames: 62, text: 'Give each job its own invoice.' },
        {
          frames: 114,
          action: 'save',
          text: 'Before you send it, save the invoice\nnumber on J-105.',
        },
        { frames: 60, action: 'check', text: 'Now check that exact invoice.' },
        {
          frames: 102,
          action: 'receipt',
          text: 'There’s a successful payment\nfor 500 US dollars.',
        },
        { frames: 58, action: 'active', text: 'J-105 is still active,' },
        { frames: 53, action: 'start', text: 'so you can get started!' },
        { frames: 88, action: 'proof', text: 'J-104 still needs proof.' },
      ],
    } satisfies DeskScene,
    {
      kind: 'custom',
      renderer: 'article/compare-records',
      heading: 'What links a deposit to one job?',
      chapter: 'Compare the records',
      data: {
        setups: [
          ['Invoice per job', 'Saved invoice number'],
          ['Link per job', 'Exact link on file'],
          ['Shared link', 'Confirm match with billing'],
        ],
      },
      cues: [
        { frames: 61, text: 'Compare the three setups below.' },
        {
          frames: 180,
          text: 'What record would your scheduling team use\nto match a deposit to one specific job?',
        },
      ],
    } satisfies CustomScene<{ setups: [string, string][] }>,
  ],
} satisfies Explainer;
