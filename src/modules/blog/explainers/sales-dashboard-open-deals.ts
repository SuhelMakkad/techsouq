import type { CustomScene, Explainer } from '../utils/explainer.ts';

type Step = 'quotes' | 'range' | 'referral' | 'correction';
type Cue =
  | 'group'
  | 'extend'
  | 'compare'
  | 'check'
  | 'lost'
  | 'search'
  | 'signed'
  | 'referrals'
  | 'predict'
  | 'tie'
  | 'hold'
  | 'confirm';

export type RankingScene = CustomScene<{ step: Step }, Cue>;

const diagram = {
  kind: 'custom',
  renderer: 'article/ranking',
  transition: 'cut',
} as const;

export default {
  title: 'Which October deal should sales check first?',
  posterFrame: 228,
  audio: 'sales-dashboard-open-deals.mp3',
  narrationCredit:
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Marin. The studio is fictional.',

  scenes: [
    {
      ...diagram,
      data: { step: 'quotes' },
      chapter: 'Open quotes',
      heading: 'Which deal first?',
      cues: [
        { frames: 72, text: 'Which deal should you check first?' },
        { frames: 95, text: 'At the November review,\nthree October deals are open.' },
        { frames: 94, action: 'group', text: 'Two from search. One referral.' },
      ],
    } satisfies RankingScene,
    {
      ...diagram,
      data: { step: 'range' },
      chapter: 'The search deals',
      heading: 'How high can search finish?',
      cues: [
        { frames: 73, text: 'Search has won twelve out of twenty.' },
        { frames: 67, action: 'extend', text: 'Two more signatures would make fourteen.' },
        {
          frames: 106,
          action: 'compare',
          text: 'So search will finish between\nsixty and seventy percent.',
        },
      ],
    } satisfies RankingScene,
    {
      ...diagram,
      data: { step: 'referral' },
      chapter: 'The last referral',
      heading: 'One open referral',
      cues: [
        { frames: 70, text: 'Referrals have won two out of four.' },
        { frames: 105, action: 'predict', text: 'Can one update settle the ranking?' },
        { frames: 50, action: 'check', text: 'Check the referral first.' },
        { frames: 88, action: 'lost', text: 'A final refusal leaves referrals\nat fifty percent.' },
        { frames: 109, action: 'search', text: 'Search finishes ahead\neven if it loses both.' },
        { frames: 96, action: 'signed', text: 'A signature puts referrals\nat three out of four.' },
        {
          frames: 124,
          action: 'referrals',
          text: 'That’s seventy-five percent.\nReferrals finish first.',
        },
      ],
    } satisfies RankingScene,
    {
      ...diagram,
      data: { step: 'correction' },
      chapter: 'One corrected loss',
      heading: 'One loss is still open',
      cues: [
        { frames: 71, text: 'Now change one search loss to open.' },
        { frames: 110, action: 'predict', text: 'Can referrals still claim first place?' },
        { frames: 56, action: 'tie', text: 'Fifteen out of twenty would tie.' },
        { frames: 49, action: 'hold', text: 'Keep the ranking open.' },
        {
          frames: 113,
          action: 'confirm',
          text: 'Confirm one search loss and search\ncan only reach seventy percent.',
        },
        { frames: 74, action: 'referrals', text: 'Referrals finish first.' },
      ],
    } satisfies RankingScene,
  ],
} satisfies Explainer;
