import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type DeskScene = CustomScene<
  { start: 'open' | 'older' | 'risk' | 'rewind' },
  | 'total'
  | 'quantity'
  | 'first-save'
  | 'price'
  | 'predict'
  | 'overwrite'
  | 'mistake-total'
  | 'block'
  | 'unchanged'
  | 'review'
  | 'keep'
  | 'confirm'
  | 'last-save'
>;

export type PaperScene = CustomScene<
  { sheet: 'quote' | 'worksheet' },
  'question' | 'recover' | 'retain'
>;
export type TotalsScene = CustomScene<{ label: string }, 'count'>;

const desk = {
  kind: 'custom',
  renderer: 'article/quote-desk',
  transition: 'cut',
} as const;

export default {
  title: 'How one save can change a draft quote by $135',
  posterFrame: 198,
  audio: 'concurrent-editing-requirements.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Cedar voice. Original illustrations and fictional Q17 example by Techsouq. Type set in Figtree and Inter.',
  sounds: [
    {
      file: 'concurrent-editing-requirements-music.mp3',
      from: 0,
      volume: 0.78,
      title: 'Tape No. R-S 5 (Lo-fi loop, No tape effect)',
      creator: 'Dwy',
      source: 'https://freesound.org/people/Dwy/sounds/581828/',
      openverseId: '4fd9b417-e0b5-4f7e-b158-5b4831887ca5',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'enter-key.mp3',
      from: 543,
      volume: 0.112,
      title: 'enter key',
      creator: 'uEffects',
      source: 'https://freesound.org/people/uEffects/sounds/180997/',
      openverseId: '2d12a7b1-a6b4-4645-8036-95a1335a6276',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'phone-buzz.mp3',
      from: 1321,
      volume: 0.22,
      title: 'phone short buzz',
      creator: 'richwise',
      source: 'https://freesound.org/people/richwise/sounds/476836/',
      openverseId: 'c3af46e7-e083-4dcf-a373-4e645078a5c9',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'soft-button-click.mp3',
      from: 1641,
      volume: 0.31,
      title: 'Soft UI Button Click',
      creator: 'Jummit',
      source: 'https://freesound.org/people/Jummit/sounds/528561/',
      openverseId: 'aa763a9d-65bd-4f53-b1ad-a38a4dc1e475',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/quote-paper',
      data: { sheet: 'quote' },
      heading: 'Two people.\nOne quote.',
      chapter: 'The $135 question',
      cues: [
        { frames: 88, text: 'Two people edit the same quote.' },
        {
          frames: 149,
          action: 'question',
          text: 'How can a successful save wipe $135\noff the draft?',
        },
      ],
    } satisfies PaperScene,
    {
      ...desk,
      data: { start: 'open' },
      heading: 'Two copies of version 7',
      chapter: 'Alex saves first',
      cues: [
        { frames: 132, text: 'Alex and Sam open quote Q17, version 7.' },
        { frames: 122, action: 'total', text: '12 units at $50 each.\nThat’s $600.' },
        { frames: 81, action: 'quantity', text: 'Alex bumps it up to 15 units and saves.' },
        { frames: 93, action: 'first-save', text: 'Version 8. $750.' },
      ],
    } satisfies DeskScene,
    {
      ...desk,
      data: { start: 'older' },
      heading: 'Sam still has version 7',
      chapter: 'Which quantity stays?',
      cues: [
        { frames: 63, text: 'But Sam’s still looking at version 7.' },
        { frames: 83, action: 'price', text: 'Sam changes the price to $45 each.' },
        {
          frames: 181,
          action: 'predict',
          text: 'When Sam hits save, how many units\nwill we have? 12 or 15?',
        },
      ],
    } satisfies DeskScene,
    {
      ...desk,
      data: { start: 'risk' },
      heading: 'Hypothetical mistake',
      chapter: 'A whole-form save',
      cues: [
        { frames: 103, text: 'Without a check, Sam’s whole form\nreplaces the quote.' },
        { frames: 72, action: 'overwrite', text: 'Look! We’re back to 12 units.' },
        { frames: 100, action: 'mistake-total', text: 'The draft drops to $540.' },
      ],
    } satisfies DeskScene,
    {
      ...desk,
      data: { start: 'rewind' },
      heading: 'Rewind to Sam’s save',
      chapter: 'Block and review',
      cues: [
        { frames: 34, text: 'Let’s rewind.' },
        {
          frames: 128,
          action: 'block',
          text: 'This time the app stops the save.\nVersion 7 is out of date.',
        },
        { frames: 51, action: 'unchanged', text: 'Version 8 stays put.' },
        { frames: 74, action: 'review', text: 'Sam can still see that unsaved price,' },
        { frames: 52, action: 'keep', text: 'keep Alex’s 15 units,' },
        { frames: 75, action: 'confirm', text: 'and confirm $45 each.' },
        { frames: 96, action: 'last-save', text: 'Now version 9 comes to $675.' },
      ],
    } satisfies DeskScene,
    {
      kind: 'custom',
      renderer: 'article/draft-totals',
      data: { label: 'Difference' },
      heading: 'Two draft totals',
      chapter: 'Compare the drafts',
      cues: [
        { frames: 76, text: 'That’s a difference of $135.' },
        { frames: 67, action: 'count', text: 'Three attempts to save two changes.' },
      ],
    } satisfies TotalsScene,
    {
      kind: 'custom',
      renderer: 'article/quote-paper',
      data: { sheet: 'worksheet' },
      heading: 'Try two\nsessions.',
      chapter: 'Try the worksheet',
      cues: [
        { frames: 101, text: 'Open the acceptance worksheet.\nTry this in two sessions.' },
        { frames: 62, action: 'recover', text: 'Can the second editor recover that price' },
        { frames: 131, action: 'retain', text: 'without undoing the first editor’s\nquantity?' },
      ],
    } satisfies PaperScene,
  ],
} satisfies Explainer;
