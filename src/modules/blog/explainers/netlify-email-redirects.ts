import type { Explainer } from '../utils/explainer.ts';

const shot = { kind: 'custom', renderer: 'article/redirect-paths', transition: 'cut' } as const;

export default {
  title: 'Which redirect handled the newsletter link?',
  audio: 'netlify-email-redirects.mp3',
  narrationCredit: 'AI narration by Marin using OpenAI GPT-Realtime 2.1 Mini.',
  posterFrame: 236,

  scenes: [
    {
      ...shot,
      heading: 'Can you switch sites?',
      chapter: 'The newsletter',
      data: { view: 'letter' },
      cues: [
        { frames: 97, text: 'Your newsletter promises\na link to pottery.' },
        { frames: 46, text: 'Can you switch sites?' },
        {
          frames: 110,
          action: 'link',
          text: 'The link carries class number fourteen\nand a newsletter tag.',
        },
      ],
    },
    {
      ...shot,
      heading: 'Local Netlify test',
      chapter: 'Remove a rule',
      data: { view: 'remove' },
      cues: [
        { frames: 103, text: 'We tried it in Netlify’s\nlocal redirect package.' },
        {
          frames: 99,
          action: 'first',
          text: 'The address came back with the path\nfor class fourteen.',
        },
        { frames: 45, action: 'remove', text: 'Delete the email rule.' },
        { frames: 94, text: 'What path would you expect?' },
        { frames: 59, action: 'again', text: 'We got the same path.' },
      ],
    },
    {
      ...shot,
      heading: 'Which rule ran locally?',
      chapter: 'Mark a destination',
      data: { view: 'mark' },
      cues: [
        { frames: 80, text: 'So which rule ran the first time?' },
        {
          frames: 96,
          action: 'restore',
          text: 'We put the email rule back\nand pointed it somewhere different.',
        },
        { frames: 64, action: 'marked', text: 'Now the email got the marked path.' },
        {
          frames: 85,
          action: 'bookmark',
          text: 'The plain bookmark kept\nthe original path.',
        },
      ],
    },
    {
      ...shot,
      heading: 'Before you switch',
      chapter: 'The hosted check',
      data: { view: 'check' },
      cues: [
        {
          frames: 111,
          text: 'For direct links, keep the rule\nthat covers both parts.',
        },
        {
          frames: 101,
          action: 'verify',
          text: 'On the hosted build, check the page\nand the booking button.',
        },
        { frames: 91, action: 'hold', text: 'Wrong class? Hold the switch.' },
      ],
    },
  ],
} satisfies Explainer;
