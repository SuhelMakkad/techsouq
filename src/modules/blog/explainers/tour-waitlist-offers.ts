import type { Explainer } from '../utils/explainer.ts';

export default {
  title: 'Who gets the offer when two tour seats open?',
  posterFrame: 234,
  audio: 'tour-waitlist-offers.mp3',
  narrationCredit: 'AI narration by OpenAI’s Marin using GPT-Realtime 2.1 Mini.',
  toolPrompt: 'Change the seat totals to 2, 4. Can you offer B two seats now?',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/passengers',
      transition: 'cut',
      data: {
        mode: 'start',
      },
      heading: 'Who gets the offer?',
      chapter: 'The first group that fits',
      cues: [
        {
          frames: 111,
          text: 'Two seats open on your tour.\nWho gets the offer?',
        },
        {
          frames: 91,
          text: 'In this example, a family of three\njoined first.',
          action: 'family',
        },
        {
          frames: 53,
          text: 'Two couples came next.',
          action: 'pairs',
        },
        {
          frames: 61,
          text: 'If you want the first group that fits,',
          action: 'fit',
        },
        {
          frames: 70,
          text: 'offer both seats to couple B.',
          action: 'offer',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/passengers',
      transition: 'cut',
      data: {
        mode: 'third',
      },
      heading: 'Offer the most seats',
      chapter: 'One more seat',
      cues: [
        {
          frames: 86,
          text: 'But suppose you want to offer\nas many seats as possible,',
        },
        {
          frames: 51,
          text: 'keeping groups together.',
        },
        {
          frames: 90,
          text: 'What if one more seat opens?',
          action: 'third',
        },
        {
          frames: 94,
          text: 'Promise two to B now,\nand the third goes spare.',
          action: 'spare',
        },
        {
          frames: 96,
          text: 'Wait, and you can offer all three\nto the family.',
          action: 'wait',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/passengers',
      transition: 'cut',
      data: {
        mode: 'fourth',
      },
      heading: 'Who gets four seats?',
      chapter: 'Two more seats',
      cues: [
        {
          frames: 123,
          text: 'Now make it four seats.\nStill the family?',
          action: 'fourth',
        },
        {
          frames: 44,
          text: 'That leaves one empty.',
          action: 'empty',
        },
        {
          frames: 90,
          text: 'Both couples together fill all four.',
          action: 'both',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/passengers',
      transition: 'cut',
      data: {
        mode: 'compare',
      },
      heading: 'What if three is impossible?',
      chapter: 'Remove one possible total',
      cues: [
        {
          frames: 78,
          text: 'Try removing three from the\npossible totals.',
          action: 'remove',
        },
        {
          frames: 67,
          text: 'If only two or four seats can open,',
        },
        {
          frames: 71,
          text: 'couple B belongs in both plans.',
          action: 'common',
        },
        {
          frames: 64,
          text: 'With a fixed list and protected seats,',
          action: 'fixed',
        },
        {
          frames: 110,
          text: 'you can offer B those two places now.',
          action: 'now',
        },
      ],
    },
  ],
} satisfies Explainer;
