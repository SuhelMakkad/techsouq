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
  posterFrame: 175,
  audio: 'appsheet-user-pass-budget.mp3',
  narrationCredit:
    'Narration generated with the Kokoro af_heart voice. Original animation by Techsouq. The repair shop and account lists are fictional.',
  scenes: [
    {
      ...shot,
      chapter: 'Same counts, different totals',
      heading: '100 or 125 passes?',
      data: { view: 'question' },
      cues: [
        { frames: 70, text: 'How can the same two customer counts' },
        { frames: 137, action: 'compare', text: 'use either 100 or 125 passes\nin one app?' },
      ],
    },
    {
      ...shot,
      chapter: 'Who uses a pass?',
      heading: 'One calendar month',
      data: { view: 'rules' },
      cues: [
        { frames: 124, text: 'Our fictional repair shop has\n120 AppSheet User Passes.' },
        { frames: 49, action: 'reserve', text: 'Other apps need 10.' },
        {
          frames: 137,
          action: 'eligible',
          text: 'Count only eligible, signed-in\nexternal accounts for one calendar month.',
        },
        { frames: 70, action: 'open', text: 'Each account uses one pass per app.' },
        {
          frames: 91,
          action: 'reopen',
          text: 'Reopen the same app that month,\nand you add nothing.',
        },
      ],
    },
    {
      ...shot,
      chapter: 'Two separate apps',
      heading: 'Two separate apps',
      data: { view: 'split' },
      cues: [
        { frames: 84, text: 'With separate apps,\n90 accounts use intake,' },
        { frames: 44, action: 'status', text: 'and 40 check status.' },
        { frames: 88, action: 'sum', text: 'Add the other 10, and that’s 140.' },
      ],
    },
    {
      ...shot,
      chapter: 'One app for both jobs',
      heading: 'One app for both jobs',
      data: { view: 'combined', from: 0, to: 40 },
      cues: [
        { frames: 51, text: 'Put both jobs in one app.' },
        { frames: 91, action: 'once', text: 'Now each account on both lists\ncounts just once.' },
        { frames: 72, action: 'move', text: 'If all 40 match, subtract 40.' },
        { frames: 90, text: 'That’s 100 passes,\nincluding the other 10.' },
      ],
    },
    {
      ...shot,
      chapter: 'What if fewer match?',
      heading: 'Fewer matches',
      data: { view: 'combined', from: 40, to: 15 },
      cues: [
        { frames: 32, text: 'Same counts,' },
        { frames: 45, action: 'move', text: 'but only 15 match.' },
        { frames: 116, text: 'Now you need 125. Five over budget.' },
        { frames: 114, action: 'predict', text: 'How many more matches would make it fit?' },
      ],
    },
    {
      ...shot,
      chapter: 'The break-even point',
      heading: 'Five more matches',
      data: { view: 'combined', from: 15, to: 20 },
      cues: [
        { frames: 66, action: 'move', text: 'Five. With 20 shared accounts,' },
        { frames: 90, text: 'you use exactly 120 passes.' },
      ],
    },
    {
      ...shot,
      chapter: 'Test your busiest month',
      heading: 'Match by account',
      data: { view: 'check' },
      cues: [
        { frames: 71, text: 'Match your two monthly lists by account.' },
        {
          frames: 121,
          action: 'test',
          text: 'Test your busiest credible month\nbefore choosing a design.',
        },
      ],
    },
  ] satisfies [PassScene, ...PassScene[]],
} satisfies Explainer;
