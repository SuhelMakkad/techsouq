import type { Explainer } from '../utils/explainer.ts';

export default {
  title: 'Would you pay extra to shorten fewer booking links?',
  posterFrame: 305,
  audio: 'twilio-reminder-short-links.mp3',
  narrationCredit: 'AI narration by Marin using OpenAI GPT-Realtime 2.1 Mini.',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/receipts',
      transition: 'cut',
      heading: 'Pay to shorten fewer links?',
      chapter: 'Two reminder batches',
      data: {
        mode: 'parts',
      },
      cues: [
        {
          frames: 91,
          action: 'ask',
          text: 'Would you pay extra\nto shorten fewer links?',
        },
        {
          frames: 78,
          action: 'fixed',
          text: 'Suppose your reminder wording has to stay.',
        },
        {
          frames: 79,
          action: 'first',
          text: 'Twilio schedules five thousand\ntexts a month.',
        },
        {
          frames: 72,
          action: 'next',
          text: 'Your app times another five thousand.',
        },
        {
          frames: 162,
          action: 'short',
          text: 'In this U.S. example, short links cut\neach text from two parts to one.',
        },
        {
          frames: 96,
          action: 'saving',
          text: 'Each batch saves fifty-nine dollars\nin sending charges.',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/receipts',
      transition: 'cut',
      heading: 'Who pays a new fee?',
      chapter: 'The feature fee',
      data: {
        mode: 'fees',
      },
      cues: [
        {
          frames: 50,
          action: 'fee',
          text: 'Now check the feature fee.',
        },
        {
          frames: 85,
          action: 'counted',
          text: 'Twilio already counts\nthe first batch for scheduling.',
        },
        {
          frames: 59,
          action: 'used',
          text: 'The free allowance is used up.',
        },
        {
          frames: 77,
          action: 'predict',
          text: "What about the app's batch?",
        },
        {
          frames: 103,
          action: 'added',
          text: 'Shortening adds seventy-five dollars\nin fees to that batch.',
        },
        {
          frames: 92,
          action: 'cost',
          text: "That's sixteen dollars more than it saves.",
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/receipts',
      transition: 'cut',
      heading: 'How much extra?',
      chapter: 'The extra quote',
      data: {
        mode: 'quotes',
      },
      cues: [
        {
          frames: 61,
          action: 'leave',
          text: 'Leave those links alone for a year.',
        },
        {
          frames: 84,
          action: 'limit',
          text: "That's worth a hundred\nand ninety-two dollars.",
        },
        {
          frames: 100,
          action: 'base',
          text: 'If shortening both batches costs\nfive hundred dollars to set up,',
        },
        {
          frames: 123,
          action: 'offer',
          text: 'would you pay a hundred extra\nto change just the first batch?',
        },
        {
          frames: 124,
          action: 'second',
          text: 'Yes. Two hundred extra?',
        },
        {
          frames: 106,
          action: 'result',
          text: 'Take the cheaper quote for both.',
        },
      ],
    },
  ],
} satisfies Explainer;
