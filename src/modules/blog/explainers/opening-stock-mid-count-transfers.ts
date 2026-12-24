import type { Explainer } from '../utils/explainer.ts';

export default {
  title: 'How many boxes belong on each shelf?',
  posterFrame: 80,
  audio: 'opening-stock-mid-count-transfers.mp3',
  narrationCredit: 'AI narration by Marin using OpenAI GPT-Realtime 2.1 Mini.',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/shelves',
      transition: 'cut',
      heading: 'Where are the 20 boxes?',
      chapter: 'The two trips',
      data: {
        mode: 'count',
      },
      cues: [
        {
          frames: 147,
          action: 'start',
          text: 'Twenty boxes. How many should\nyour new system show on each shelf?',
        },
        {
          frames: 85,
          action: 'left',
          text: 'In this example, count eight on the left.',
        },
        {
          frames: 57,
          action: 'out',
          text: 'Move two to the middle.',
        },
        {
          frames: 83,
          action: 'middle',
          text: 'Now count the middle shelf. Five.',
        },
        {
          frames: 67,
          action: 'in',
          text: 'Two more arrive from the right.',
        },
        {
          frames: 80,
          action: 'right',
          text: 'Count the right shelf last. Seven.',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/shelves',
      transition: 'cut',
      heading: 'The slips add up to 20',
      chapter: 'The opening file',
      data: {
        mode: 'load',
      },
      cues: [
        {
          frames: 50,
          action: 'total',
          text: 'The sheets add up to twenty.',
        },
        {
          frames: 106,
          action: 'guess',
          text: 'So how many boxes belong in the middle?',
        },
        {
          frames: 42,
          action: 'seven',
          text: 'Seven.',
        },
        {
          frames: 63,
          action: 'first',
          text: 'The first pair was already in the five.',
        },
        {
          frames: 78,
          action: 'second',
          text: 'Only the second pair\narrived after the count.',
        },
        {
          frames: 67,
          action: 'subtract',
          text: 'On the left, take two off eight.',
        },
        {
          frames: 88,
          action: 'keep',
          text: 'On the right,\nwe counted seven after the move.',
        },
        {
          frames: 154,
          action: 'file',
          text: 'Keep stock still and check the file.\nSix, seven and seven.',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/shelves',
      transition: 'cut',
      heading: 'Only the slips remain',
      chapter: 'A missing time',
      data: {
        mode: 'recount',
      },
      cues: [
        {
          frames: 103,
          action: 'slips',
          text: 'Now suppose you only have\nthe count sheets and transfer slips.',
        },
        {
          frames: 88,
          action: 'unknown',
          text: 'No starting figures. No reliable total.',
        },
        {
          frames: 96,
          action: 'depart',
          text: 'We know the second pair left\nbefore the right shelf was counted.',
        },
        {
          frames: 120,
          action: 'arrive',
          text: 'Both boxes arrived. But was that\nbefore the middle count, or after?',
        },
        {
          frames: 88,
          action: 'hold',
          text: 'If you can’t tell, leave the boxes still.',
        },
        {
          frames: 102,
          action: 'recount',
          text: 'Recount just the middle shelf\nbefore you load.',
        },
      ],
    },
  ],
} satisfies Explainer;
