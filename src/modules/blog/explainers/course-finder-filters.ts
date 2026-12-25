import type { Explainer } from '../utils/explainer.ts';

export default {
  title: 'Which screen printing classes match all three filters?',
  posterFrame: 160,
  audio: 'course-finder-filters.mp3',
  narrationCredit: 'AI narration by Marin using OpenAI GPT-Realtime 2.1 Mini.',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/timetable',
      transition: 'cut',
      heading: 'A May evening in Leeds?',
      chapter: 'Three pairs',
      data: {
        mode: 'pairs',
      },
      cues: [
        {
          frames: 140,
          action: 'question',
          text: 'Can you take a screen printing class\nin Leeds on a May evening?',
        },
        {
          frames: 66,
          action: 'sample',
          text: 'Here’s a sample timetable.',
        },
        {
          frames: 91,
          action: 'cityMonth',
          text: 'Leeds in May? Yes, on the eighth.',
        },
        {
          frames: 91,
          action: 'cityTime',
          text: 'An evening in Leeds? Yes, in June.',
        },
        {
          frames: 114,
          action: 'monthTime',
          text: 'A May evening? Yes, in York.',
        },
        {
          frames: 106,
          action: 'predict',
          text: 'So which class works?',
        },
        {
          frames: 113,
          action: 'none',
          text: 'None.\nEach answer came from a different row.',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/timetable',
      transition: 'cut',
      heading: 'A May evening in Leeds?',
      chapter: 'Swap the times',
      data: {
        mode: 'swap',
      },
      cues: [
        {
          frames: 72,
          action: 'flip',
          text: 'Now swap mornings and evenings.',
        },
        {
          frames: 68,
          action: 'pairs',
          text: 'All three pairs still match.',
        },
        {
          frames: 92,
          action: 'match',
          text: 'This time, one row has everything.',
        },
        {
          frames: 104,
          action: 'eighth',
          text: 'Leeds, May the eighth, in the evening.',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/timetable',
      transition: 'cut',
      heading: 'Where do customers choose?',
      chapter: 'Two dates',
      data: {
        mode: 'links',
      },
      cues: [
        {
          frames: 109,
          action: 'extra',
          text: 'Add another Leeds evening\non May the twenty-second.',
        },
        {
          frames: 138,
          action: 'course',
          text: 'If people can choose on the course page,\nlink to the timetable.',
        },
        {
          frames: 102,
          action: 'dates',
          text: 'If they need to choose in the results,\nshow both dates.',
        },
        {
          frames: 142,
          action: 'link',
          text: 'Link each date to its own row\non that same page.',
        },
      ],
    },
  ],
} satisfies Explainer;
