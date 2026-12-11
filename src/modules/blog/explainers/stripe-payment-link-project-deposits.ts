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
  posterFrame: 220,
  audio: 'stripe-payment-link-project-deposits.mp3',
  narrationCredit:
    'Narration generated with the Kokoro af_heart voice. Original billing desk illustrations by Techsouq. All records are fictional.',
  scenes: [
    {
      ...desk,
      heading: 'Which job can start?',
      chapter: 'One shared link',
      data: { stage: 'shared', jobs: [first, second], payments: [shared] },
      cues: [
        { frames: 103, text: 'One customer owes two $500 deposits.' },
        { frames: 64, action: 'receipt', text: 'A $500 payment arrives.' },
        { frames: 89, text: 'Which job can start?' },
        { frames: 70, action: 'hold', text: 'Neither. Northline used a shared link.' },
        { frames: 88, action: 'details', text: 'The customer, amount, and date\nfit both jobs.' },
        { frames: 82, action: 'identify', text: 'The transaction ID identifies the payment,' },
        { frames: 61, text: 'but which job was it for?' },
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
        { frames: 84, action: 'receipt', text: 'Now there’s a second $500 payment.' },
        { frames: 52, action: 'split', text: 'One for each job?' },
        { frames: 88, action: 'repeat', text: 'Or did Northline pay twice\nfor the same job?' },
        { frames: 51, action: 'hold', text: 'Keep both on hold.' },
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
        { frames: 41, text: 'Let’s rewind.' },
        { frames: 43, text: 'Before you send the invoice,' },
        { frames: 91, action: 'save', text: 'save its number on job J-105.' },
        { frames: 52, action: 'check', text: 'Check that exact invoice.' },
        {
          frames: 104,
          action: 'receipt',
          text: 'There’s a successful payment\nfor 500 US dollars.',
        },
        { frames: 65, action: 'active', text: 'J-105 is still active,' },
        { frames: 35, action: 'start', text: 'so it can start.' },
        { frames: 74, action: 'proof', text: 'J-104 still needs proof.' },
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
        { frames: 57, text: 'Compare the three setups below.' },
        {
          frames: 180,
          text: 'What record would your scheduling team use\nto match a deposit to a specific project?',
        },
      ],
    } satisfies CustomScene<{ setups: [string, string][] }>,
  ],
} satisfies Explainer;
