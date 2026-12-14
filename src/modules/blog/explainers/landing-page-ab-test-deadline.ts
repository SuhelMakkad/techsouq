import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type CalendarScene = CustomScene<
  { stage: 'plan' | 'saturday' | 'sunday' },
  | 'report'
  | 'minimum'
  | 'traffic'
  | 'window'
  | 'back'
  | 'count'
  | 'ask'
  | 'missing'
  | 'complete'
  | 'compare'
  | 'fallback'
>;

const calendar = {
  kind: 'custom',
  renderer: 'article/calendar',
  transition: 'cut',
} as const;

export default {
  title: 'Will Monday’s sales report cover the landing page test?',
  posterFrame: 55,
  audio: 'landing-page-ab-test-deadline.mp3',
  narrationCredit:
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Marin. The campaign and visitor counts are illustrative.',

  scenes: [
    {
      ...calendar,
      heading: 'Two landing pages?',
      chapter: 'The two-week plan',
      data: { stage: 'plan' },

      cues: [
        { frames: 100, text: 'Should you pay for two landing pages?' },
        {
          frames: 153,
          action: 'report',
          text: 'In this example, you need Monday’s\nsales report to choose a page on Tuesday.',
        },
        {
          frames: 157,
          action: 'minimum',
          text: 'You’ve agreed to compare two full weeks,\nwith at least 1,000 visitors per page.',
        },
        {
          frames: 99,
          action: 'traffic',
          text: 'Expect 80 new visitors per page each day.',
        },
        {
          frames: 141,
          action: 'window',
          text: 'Sales gets seven days from each visitor’s\nfirst visit to qualify a lead.',
        },
      ],
    } satisfies CalendarScene,
    {
      ...calendar,
      heading: 'Through Saturday',
      chapter: 'The Saturday cutoff',
      data: { stage: 'saturday' },

      cues: [
        { frames: 110, text: 'Monday’s report covers through\nSaturday, February 20th.' },
        {
          frames: 112,
          action: 'back',
          text: 'Count back seven days.\nThat takes you to the 13th.',
        },
        {
          frames: 132,
          action: 'count',
          text: '13 days at 80 gives you\n1,040 visitors per page.',
        },
        { frames: 54, action: 'ask', text: 'Enough?' },
        {
          frames: 120,
          action: 'missing',
          text: 'Look at February 14th.\nThose visitors need through Sunday.',
        },
      ],
    } satisfies CalendarScene,
    {
      ...calendar,
      heading: 'Through Sunday',
      chapter: 'A different export',
      data: { stage: 'sunday' },

      cues: [
        { frames: 122, text: 'Ask for the same Monday delivery,\nwith Sunday’s records included.' },
        {
          frames: 70,
          action: 'complete',
          text: 'Now all 14 days fit.',
        },
        { frames: 110, text: 'That’s 1,120 expected visitors per page.' },
        {
          frames: 102,
          action: 'compare',
          text: 'You can compare the pages,\nwith no guarantee of a winner.',
        },
        {
          frames: 155,
          action: 'fallback',
          text: 'If sales can’t cover Sunday in time,\nkeep one page and track its leads.',
        },
      ],
    } satisfies CalendarScene,
  ],
} satisfies Explainer;
