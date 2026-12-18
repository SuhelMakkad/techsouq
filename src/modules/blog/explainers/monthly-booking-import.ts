import type { CustomScene, Explainer } from '../utils/explainer.ts';

type Change =
  | 'fixed'
  | 'unchanged'
  | 'fallback'
  | 'original'
  | 'range'
  | 'protect'
  | 'predict'
  | 'choice'
  | 'april'
  | 'check'
  | 'release';

export type CalendarScene = CustomScene<{ record: 'feb' | 'nov' | 'dec' }, Change>;

const calendar = {
  kind: 'custom',
  renderer: 'article/room-calendar',
  transition: 'cut',
} as const;

export default {
  title: 'Which hours can the studio put back on sale?',
  posterFrame: 118,
  audio: 'monthly-booking-import.mp3',
  narrationCredit:
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Marin. The studio is fictional.',

  scenes: [
    {
      ...calendar,
      data: { record: 'feb' },
      chapter: 'The missing rule',
      heading: 'Which hours stay off sale?',

      cues: [
        { frames: 96, text: 'A studio lost a regular customer’s\nbooking rule.' },
        { frames: 68, text: 'Which hours should stay off sale?' },
        { frames: 76, action: 'fixed', text: 'They get one hour each month\non a fixed date.' },
        {
          frames: 113,
          action: 'fallback',
          text: 'If that date doesn’t exist,\nthey get the last day.',
        },
        { frames: 48, action: 'unchanged', text: 'No visits have moved.' },
        { frames: 74, action: 'original', text: 'The February booking is on the 28th.' },
        {
          frames: 126,
          action: 'range',
          text: 'They could have chosen any day\nfrom the 28th to the 31st.',
        },
        { frames: 129, action: 'protect', text: 'Hold four hours in March\nand three in April.' },
      ],
    } satisfies CalendarScene,
    {
      ...calendar,
      data: { record: 'nov' },
      chapter: 'The November record',
      heading: 'Add 30 November 2026',

      cues: [
        { frames: 64, text: 'Now you find November 30th.' },
        { frames: 98, action: 'predict', text: 'Does that settle April?' },
        { frames: 92, action: 'choice', text: 'Yes. They chose the 30th or the 31st.' },
        { frames: 71, action: 'april', text: 'Both land on April 30th.' },
        { frames: 70, action: 'check', text: 'Check the diary and test the holds.' },
        { frames: 105, action: 'release', text: 'Four hours can reopen.' },
      ],
    } satisfies CalendarScene,
    {
      ...calendar,
      data: { record: 'dec' },
      chapter: 'One more clue',
      heading: 'Add 30 December 2026',

      cues: [
        { frames: 30, text: 'One more clue.' },
        {
          frames: 148,
          action: 'original',
          text: 'Their original December booking\nis on the 30th, with a day to spare.',
        },
        { frames: 94, action: 'protect', text: 'Protect March 30th and April 30th.' },
        { frames: 25, action: 'check', text: 'Check again,' },
        { frames: 111, action: 'release', text: 'then release March 31st.' },
      ],
    } satisfies CalendarScene,
  ],
} satisfies Explainer;
