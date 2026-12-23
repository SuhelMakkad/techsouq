import type { Explainer } from '../utils/explainer.ts';

export default {
  title: 'Will a new menu link reach your regulars?',
  posterFrame: 318,
  audio: 'qr-menu-old-prices.mp3',
  narrationCredit: 'AI narration by Marin using OpenAI GPT-Realtime 2.1 Mini.',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/menu-route',
      transition: 'cut',
      heading: 'Keep the menu cards?',
      chapter: 'The table card',
      data: {
        mode: 'table',
      },
      cues: [
        {
          frames: 103,
          text: 'Can you keep the cards on the tables?',
        },
        {
          frames: 121,
          action: 'change',
          text: 'In this café,\nsoup went from eight dollars to nine.',
        },
        {
          frames: 73,
          action: 'current',
          text: 'A new visitor sees nine.',
        },
        {
          frames: 82,
          action: 'guess',
          text: 'What about a regular?',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/menu-route',
      transition: 'cut',
      heading: 'Where does the browser go?',
      chapter: 'The saved redirect',
      data: {
        mode: 'redirect',
      },
      cues: [
        {
          frames: 123,
          text: 'We tried the menu link\nin Chrome and Firefox on a computer.',
        },
        {
          frames: 105,
          action: 'directions',
          text: 'In one test\nthe browser remembered where to go.',
        },
        {
          frames: 94,
          action: 'request',
          text: 'It still asked for the old lunch page.',
        },
        {
          frames: 110,
          action: 'send',
          text: 'That gave us a place\nto send it to today’s menu.',
        },
        {
          frames: 90,
          action: 'price',
          text: 'Now the regular sees nine.',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/menu-route',
      transition: 'cut',
      heading: 'What if it saved both?',
      chapter: 'The saved page',
      data: {
        mode: 'both',
      },
      cues: [
        {
          frames: 124,
          text: 'What if the browser\nremembers the page too?',
        },
        {
          frames: 72,
          action: 'stop',
          text: 'This time it asked for nothing.',
        },
        {
          frames: 61,
          action: 'miss',
          text: 'Our fix never reached it.',
        },
        {
          frames: 109,
          action: 'price',
          text: 'Soup still cost eight on that screen.',
        },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/menu-route',
      transition: 'cut',
      heading: 'Check both visits',
      chapter: 'Before service',
      data: {
        mode: 'check',
      },
      cues: [
        {
          frames: 150,
          text: 'Before service, scan the same card\non a returning phone and a new one.',
        },
        {
          frames: 48,
          action: 'compare',
          text: 'If either price is wrong,',
        },
        {
          frames: 135,
          action: 'cover',
          text: 'cover the code\nand use a checked paper menu.',
        },
      ],
    },
  ],
} satisfies Explainer;
