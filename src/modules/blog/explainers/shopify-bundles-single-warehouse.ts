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
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Marin voice. Original illustrations and animation by Techsouq.',
  posterFrame: 133,
  sounds: [
    {
      file: 'shopify-bundles-single-warehouse-music.mp3',
      from: 0,
      volume: 0.84,
      title: 'Lofi Piano loop Gmaj 90 BPM.wav',
      creator: 'holizna',
      source: 'https://freesound.org/people/holizna/sounds/629171/',
      openverseId: '6cffd236-351e-4397-942c-3c3f4e3fd97f',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'sliding-envelope.mp3',
      from: 158,
      volume: 1,
      title: 'Sliding Envelope.wav',
      creator: 'MTJohnson',
      source: 'https://freesound.org/people/MTJohnson/sounds/444431/',
      openverseId: '224c60fe-feca-4d07-817f-62e68625953b',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'ceramic-cup.mp3',
      from: 1147,
      volume: 0.081,
      title: 'cup_02.wav',
      creator: 'Nightflame',
      source: 'https://freesound.org/people/Nightflame/sounds/368613/',
      openverseId: 'fafe1c2e-87b3-429a-9ef2-6b75e13ac57d',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/recipe',
      chapter: 'The gift kit',
      heading: 'Why can’t one\nwarehouse\nship 3 kits?',
      data: { shot: 'opening' },
      cues: [
        { frames: 75, text: 'You’ve got parts for four gift kits.' },
        { frames: 79, action: 'ask', text: 'Why can’t one warehouse ship three kits?' },
        { frames: 76, action: 'wrap', text: 'Each kit needs two cups and one sleeve.' },
      ],
    } satisfies Recipe,
    {
      ...shelves,
      chapter: 'Pool the stock',
      heading: 'Available stock',
      data: { shot: 'count' },
      cues: [
        { frames: 74, text: 'East has five cups and three sleeves\navailable.' },
        { frames: 79, action: 'west', text: 'West has four cups and two sleeves.' },
        { frames: 100, action: 'pool', text: 'Put it all together.\nNine cups make four pairs.' },
        { frames: 76, action: 'estimate', text: 'Five sleeves are more than enough.' },
      ],
    } satisfies Shelves,
    {
      ...shelves,
      chapter: 'Pack by location',
      heading: 'Order for 3 kits · One warehouse',
      data: { shot: 'pack' },
      cues: [
        {
          frames: 112,
          text: 'Here’s the catch. Each warehouse\ncan only pack two kits on its own.',
        },
        {
          frames: 101,
          action: 'target',
          text: 'To ship three together, we need\nsix cups and three sleeves.',
        },
        { frames: 60, action: 'missing', text: 'Oh, East is one cup short.' },
        { frames: 83, action: 'predict', text: 'Can West spare one?' },
      ],
    } satisfies Shelves,
    {
      ...shelves,
      chapter: 'Keep one kit at West',
      heading: 'Keep 1 kit at West',
      data: { shot: 'transfer' },
      cues: [
        { frames: 87, text: 'Yes, if West only needs to keep one kit.' },
        { frames: 50, action: 'send', text: 'Send a cup east.' },
        { frames: 62, text: 'While it’s on the way,\nit’s still incoming.' },
        {
          frames: 99,
          action: 'receive',
          text: 'Once East receives it as available,\nEast can make three kits.',
        },
        { frames: 52, text: 'West can make one.' },
        {
          frames: 138,
          action: 'route',
          text: 'Before you promise three, check shipping\nto that address and routing to East.',
        },
      ],
    } satisfies Shelves,
    {
      ...shelves,
      chapter: 'Keep two kits at West',
      heading: 'Keep 2 kits at West',
      data: { shot: 'rewind' },
      cues: [
        { frames: 80, text: 'Now rewind. Keep two kits at West.' },
        {
          frames: 113,
          action: 'block',
          text: 'That uses all four cups.\nThere’s nothing to send!',
        },
      ],
    } satisfies Shelves,
    {
      kind: 'custom',
      renderer: 'article/recipe',
      chapter: 'Check your bundle',
      heading: 'Pick a bundle recipe',
      data: { shot: 'check' },
      cues: [
        { frames: 50, text: 'Try it with one of your bundles.' },
        { frames: 62, action: 'stock', text: 'Check available stock at each location.' },
        {
          frames: 134,
          action: 'limits',
          text: 'What runs out first? And what does\nthe other warehouse need to keep?',
        },
      ],
    } satisfies Recipe,
  ],
} satisfies Explainer;
