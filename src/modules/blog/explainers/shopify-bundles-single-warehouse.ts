import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type Recipe = CustomScene<
  { shot: 'opening' | 'check' },
  'ask' | 'wrap' | 'stock' | 'limits'
>;
export type Shelves = CustomScene<
  { shot: 'count' | 'pack' | 'transfer' | 'rewind' },
  | 'west'
  | 'pool'
  | 'estimate'
  | 'target'
  | 'missing'
  | 'predict'
  | 'send'
  | 'receive'
  | 'route'
  | 'block'
>;

const shelves = {
  kind: 'custom',
  renderer: 'article/shelves',
  transition: 'cut',
} as const;

export default {
  title: 'Can one warehouse ship three gift kits?',
  audio: 'shopify-bundles-single-warehouse.mp3',
  narrationCredit:
    'Narration generated with Kokoro’s af_heart voice. Original illustrations and animation by Techsouq.',
  posterFrame: 128,
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/recipe',
      chapter: 'The gift kit',
      heading: 'Why can’t one\nwarehouse\nship 3 kits?',
      data: { shot: 'opening' },
      cues: [
        { frames: 74, text: 'The shop has parts for four gift kits.' },
        { frames: 69, action: 'ask', text: 'Why can’t one warehouse ship three?' },
        { frames: 88, action: 'wrap', text: 'Each kit takes two cups\nwrapped in one sleeve.' },
      ],
    } satisfies Recipe,
    {
      ...shelves,
      chapter: 'Pool the stock',
      heading: 'Available stock',
      data: { shot: 'count' },
      cues: [
        { frames: 88, text: 'East has five available cups\nand three sleeves.' },
        { frames: 70, action: 'west', text: 'West has four cups and two sleeves.' },
        { frames: 78, action: 'pool', text: 'Pool them, and nine cups make four pairs.' },
        { frames: 53, action: 'estimate', text: 'Five sleeves are plenty.' },
      ],
    } satisfies Shelves,
    {
      ...shelves,
      chapter: 'Pack by location',
      heading: 'Order for 3 kits · One warehouse',
      data: { shot: 'pack' },
      cues: [
        {
          frames: 122,
          text: 'But pack them where they are,\nand each warehouse can make just two kits.',
        },
        { frames: 78, action: 'target', text: 'Three kits need six cups\nand three sleeves.' },
        { frames: 53, action: 'missing', text: 'East is one cup short.' },
        { frames: 81, action: 'predict', text: 'Can West spare one?' },
      ],
    } satisfies Shelves,
    {
      ...shelves,
      chapter: 'Keep one kit at West',
      heading: 'Keep 1 kit at West',
      data: { shot: 'transfer' },
      cues: [
        { frames: 85, text: 'If West only needs to keep one kit, yes.' },
        { frames: 47, action: 'send', text: 'Send one cup east.' },
        { frames: 67, text: 'In transit, it’s still Incoming.' },
        {
          frames: 118,
          action: 'receive',
          text: 'Once East receives it as Available,\nEast can make three kits.',
        },
        { frames: 45, text: 'West can make one.' },
        {
          frames: 143,
          action: 'route',
          text: 'Before promising all three, check shipping\nto that address and routing to East.',
        },
      ],
    } satisfies Shelves,
    {
      ...shelves,
      chapter: 'Keep two kits at West',
      heading: 'Keep 2 kits at West',
      data: { shot: 'rewind' },
      cues: [
        { frames: 74, text: 'Rewind. Protect two kits at West.' },
        { frames: 92, action: 'block', text: 'That takes all four cups. Nothing moves.' },
      ],
    } satisfies Shelves,
    {
      kind: 'custom',
      renderer: 'article/recipe',
      chapter: 'Check your bundle',
      heading: 'Pick a bundle recipe',
      data: { shot: 'check' },
      cues: [
        { frames: 47, text: 'Try one real bundle.' },
        { frames: 77, action: 'stock', text: 'Check Available stock at each location.' },
        {
          frames: 113,
          action: 'limits',
          text: 'What runs out first, and what must\nthe other warehouse keep?',
        },
      ],
    } satisfies Recipe,
  ],
} satisfies Explainer;
