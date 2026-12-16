import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type Receipt = CustomScene<
  { stage: 'labels' | 'digits' | 'formats' | 'return' },
  | 'dish'
  | 'question'
  | 'extra'
  | 'read'
  | 'match'
  | 'post'
  | 'strip'
  | 'equal'
  | 'soapType'
  | 'dishType'
  | 'correct'
  | 'assign'
  | 'old'
  | 'hold'
>;

const receipt = {
  kind: 'custom',
  renderer: 'article/receipt',
  transition: 'cut',
} as const;

export default {
  title: 'How did one soap and one dish become two dishes?',
  posterFrame: 171,
  audio: 'barcode-leading-zero-stock-lookup.mp3',
  narrationCredit:
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Cedar. The stock movements are simulated.',

  scenes: [
    {
      ...receipt,
      heading: 'What arrived?',
      chapter: 'The two labels',
      data: { stage: 'labels' },

      cues: [
        { frames: 61, text: 'One bar of soap.' },
        { frames: 50, action: 'dish', text: 'One soap dish.' },
        { frames: 82, action: 'question', text: 'How did our test end up with two dishes?' },
        { frames: 41, text: 'Look at the labels.' },
        { frames: 95, action: 'extra', text: 'The dish has one more zero at the front.' },
      ],
    } satisfies Receipt,
    {
      ...receipt,
      heading: 'What did the software read?',
      chapter: 'The extra zero',
      data: { stage: 'digits' },

      cues: [
        { frames: 35, text: 'In our image test,' },
        { frames: 85, action: 'read', text: 'the software added a zero\nto the soap code.' },
        { frames: 63, action: 'match', text: 'Now the digits match.' },
        { frames: 77, action: 'post', text: 'Our stock list found the dish both times.' },
        { frames: 65, action: 'strip', text: 'Take a zero off both readings.' },
        { frames: 80, text: 'Can you tell them apart?' },
        { frames: 53, action: 'equal', text: 'The digits still match.' },
      ],
    } satisfies Receipt,
    {
      ...receipt,
      heading: 'Read the format too.',
      chapter: 'Two barcode formats',
      data: { stage: 'formats' },

      cues: [
        { frames: 51, text: 'But look at the formats.' },
        { frames: 90, action: 'soapType', text: 'One says EAN-13.' },
        { frames: 79, action: 'dishType', text: 'The other says Code 128.' },
        { frames: 54, text: 'Keep the format with the digits,' },
        { frames: 88, action: 'correct', text: 'and we get one of each.' },
      ],
    } satisfies Receipt,
    {
      ...receipt,
      heading: 'A new sticker for the dish',
      chapter: 'An old sticker comes back',
      data: { stage: 'return' },

      cues: [
        { frames: 54, text: 'What if you print a new dish label' },
        { frames: 98, action: 'assign', text: 'and give the old number to soap?' },
        { frames: 93, action: 'old', text: 'One old dish sticker\ncould add a bar of soap.' },
        {
          frames: 112,
          action: 'hold',
          text: 'Hold those shared digits\nuntil you can tell the two apart.',
        },
      ],
    } satisfies Receipt,
  ],
} satisfies Explainer;
