import type { CustomScene, Explainer } from '../utils/explainer.ts';

type WindowScene = CustomScene<
  { view: 'plan' | 'withdraw' | 'sunday' | 'repair' | 'split' },
  'dates' | 'remove' | 'swap' | 'guess' | 'reveal' | 'hold' | 'approve' | 'divide' | 'restore'
>;

const windowScene = {
  kind: 'custom',
  renderer: 'article/shop-window',
  transition: 'cut',
} as const;

export default {
  title: 'What goes live on Sunday?',
  posterFrame: 185,
  audio: 'contentful-homepage-promotions.mp3',
  narrationCredit: 'AI narration by Marin using OpenAI GPT-Realtime 2.1 Mini.',
  scenes: [
    {
      ...windowScene,
      heading: 'Why is the sale still scheduled?',
      chapter: 'The four saved pages',
      data: { view: 'plan' },
      cues: [
        { frames: 134, text: 'The bike shop cancelled its sale.\nWhy does it still go live?' },
        { frames: 108, text: 'In this example, each saved page\nsets both banners.' },
        {
          frames: 114,
          action: 'dates',
          text: 'The plan is to start the sale on Friday\nand end it on Monday.',
        },
      ],
    },
    {
      ...windowScene,
      heading: 'Cancel both sale dates',
      chapter: 'Thursday’s cancellation',
      data: { view: 'withdraw' },
      cues: [
        { frames: 88, action: 'remove', text: 'Cross out both dates\nbefore anything goes live.' },
        { frames: 87, text: 'The workshop still needs\nSaturday and Sunday.' },
        {
          frames: 134,
          action: 'swap',
          text: 'On Saturday’s page, the editor swaps\nSale for Bikes and keeps the demo.',
        },
        { frames: 127, action: 'guess', text: 'Looks good. What happens\nwhen the demo ends?' },
      ],
    },
    {
      ...windowScene,
      heading: 'Sunday ends the demo',
      chapter: 'Sunday’s page',
      data: { view: 'sunday' },
      cues: [
        { frames: 98, text: 'Sunday puts Repairs back.\nBut look at the top.' },
        { frames: 71, action: 'reveal', text: 'That saved page still says Sale.' },
        { frames: 108, action: 'hold', text: 'And we crossed out Monday,\nso the sale stays up.' },
      ],
    },
    {
      ...windowScene,
      heading: 'Try again before launch',
      chapter: 'Two approved edits',
      data: { view: 'repair' },
      cues: [
        { frames: 47, text: 'Try again before launch.' },
        {
          frames: 150,
          action: 'approve',
          text: 'If you can get both edits approved\nin time, change Sunday to Bikes as well.',
        },
      ],
    },
    {
      ...windowScene,
      heading: 'Need independent schedules?',
      chapter: 'Separate sections',
      data: { view: 'split' },
      cues: [
        { frames: 76, text: 'Need to leave the workshop’s\nplans untouched?' },
        { frames: 58, action: 'divide', text: 'Schedule the sections separately.' },
        { frames: 113, action: 'restore', text: 'Let the workshop change just the bottom.' },
      ],
    },
  ] satisfies [WindowScene, ...WindowScene[]],
} satisfies Explainer;
