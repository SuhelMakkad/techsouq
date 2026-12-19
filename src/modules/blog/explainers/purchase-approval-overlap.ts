import type { CustomScene, Explainer } from '../utils/explainer.ts';

type Cue =
  | 'people'
  | 'shop'
  | 'finance'
  | 'leave'
  | 'predict'
  | 'first'
  | 'exclude'
  | 'hold'
  | 'second'
  | 'check';

export type ApprovalScene = CustomScene<{ order: 'example' | 'fresh' | 'reverse' }, Cue>;

const slip = {
  kind: 'custom',
  renderer: 'article/approval-slip',
  transition: 'cut',
} as const;

export default {
  title: 'Who can sign while Lee is away?',
  posterFrame: 441,
  audio: 'purchase-approval-overlap.mp3',
  narrationCredit:
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Marin. The shop is fictional.',

  scenes: [
    {
      ...slip,
      data: { order: 'example' },
      chapter: 'The two teams',
      heading: 'Who can sign first?',

      cues: [
        { frames: 88, text: 'Who can sign this purchase order first?' },
        { frames: 72, action: 'people', text: 'Our example shop needs\ntwo different people.' },
        { frames: 72, action: 'shop', text: 'Jo or Sam checks the quantities.' },
        {
          frames: 108,
          action: 'finance',
          text: 'Then Sam or Lee approves the spend\nfor Finance.',
        },
        { frames: 48, action: 'leave', text: 'Today, Lee’s away.' },
        { frames: 88, action: 'predict', text: 'Can Sam go first?' },
        { frames: 48, action: 'first', text: 'If Sam signs for the shop,' },
        { frames: 71, action: 'exclude', text: 'cross Sam off the Finance list too.' },
        { frames: 66, action: 'hold', text: 'Nobody’s left.' },
      ],
    } satisfies ApprovalScene,
    {
      ...slip,
      data: { order: 'fresh' },
      chapter: 'A fresh order',
      heading: 'Fresh order with Lee away',

      cues: [
        { frames: 60, text: 'Start again on a fresh order.' },
        { frames: 48, action: 'first', text: 'Let Jo sign first.' },
        { frames: 70, action: 'second', text: 'Now Sam can finish.' },
      ],
    } satisfies ApprovalScene,
    {
      ...slip,
      data: { order: 'reverse' },
      chapter: 'Change the absence',
      heading: 'What if Jo is away?',

      cues: [
        { frames: 98, text: 'What if Jo’s away instead?' },
        { frames: 39, action: 'first', text: 'Sam has to go first,' },
        { frames: 68, action: 'second', text: 'and Lee can finish.' },
        { frames: 82, text: 'Ask your supplier to show both absences.' },
        {
          frames: 113,
          action: 'check',
          text: 'Check who can still sign\nafter each first choice.',
        },
      ],
    } satisfies ApprovalScene,
  ],
} satisfies Explainer;
