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
  posterFrame: 164,
  audio: 'concurrent-editing-requirements.mp3',
  narrationCredit:
    'AI narration generated with OpenAI’s Marin voice. Original illustrations and fictional Q17 example by Techsouq. Type set in Figtree and Inter.',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/quote-paper',
      data: { sheet: 'quote' },
      heading: 'Two people.\nOne quote.',
      chapter: 'The $135 question',
      cues: [
        { frames: 58, text: 'Two people edit the same quote.' },
        {
          frames: 141,
          action: 'question',
          text: 'How can a successful save\nerase $135 from the draft?',
        },
      ],
    } satisfies PaperScene,
    {
      ...desk,
      data: { start: 'open' },
      heading: 'Two copies of version 7',
      chapter: 'Alex saves first',
      cues: [
        { frames: 102, text: 'Alex and Sam open quote Q17,\nversion 7.' },
        { frames: 105, action: 'total', text: '12 units at $50 each. $600.' },
        { frames: 50, action: 'quantity', text: 'Alex saves 15 units.' },
        { frames: 87, action: 'first-save', text: 'Version 8 totals $750.' },
      ],
    } satisfies DeskScene,
    {
      ...desk,
      data: { start: 'older' },
      heading: 'Sam still has version 7',
      chapter: 'Which quantity stays?',
      cues: [
        { frames: 53, text: 'Sam’s still on version 7.' },
        { frames: 91, action: 'price', text: 'Sam changes the unit price to $45.' },
        { frames: 128, action: 'predict', text: 'When Sam saves,\nwill it be 12 or 15?' },
      ],
    } satisfies DeskScene,
    {
      ...desk,
      data: { start: 'risk' },
      heading: 'Hypothetical mistake',
      chapter: 'A whole-form save',
      cues: [
        { frames: 87, text: 'Without a check, Sam’s whole form\nreplaces the quote.' },
        { frames: 50, action: 'overwrite', text: 'That brings back 12 units.' },
        { frames: 86, action: 'mistake-total', text: 'The draft drops to $540.' },
      ],
    } satisfies DeskScene,
    {
      ...desk,
      data: { start: 'rewind' },
      heading: 'Rewind to Sam’s save',
      chapter: 'Block and review',
      cues: [
        { frames: 35, text: 'Rewind.' },
        {
          frames: 110,
          action: 'block',
          text: 'This time, the app blocks the save.\nVersion 7 is out of date.',
        },
        { frames: 46, action: 'unchanged', text: 'Version 8 stays put.' },
        { frames: 71, action: 'review', text: 'Sam can still review the unsaved price.' },
        { frames: 59, action: 'keep', text: 'Sam keeps Alex’s 15 units' },
        { frames: 69, action: 'confirm', text: 'and confirms $45 each.' },
        { frames: 103, action: 'last-save', text: 'Now version 9 totals $675.' },
      ],
    } satisfies DeskScene,
    {
      kind: 'custom',
      renderer: 'article/draft-totals',
      data: { label: 'Difference' },
      heading: 'Two draft totals',
      chapter: 'Compare the drafts',
      cues: [
        { frames: 88, text: 'The two drafts differ by $135.' },
        { frames: 60, action: 'count', text: 'Three attempts. Two changes.' },
      ],
    } satisfies TotalsScene,
    {
      kind: 'custom',
      renderer: 'article/quote-paper',
      data: { sheet: 'worksheet' },
      heading: 'Try two\nsessions.',
      chapter: 'Try the worksheet',
      cues: [
        { frames: 82, text: 'Use the acceptance worksheet\nto try two sessions.' },
        { frames: 81, action: 'recover', text: 'Can the second editor recover\nthe unsaved price' },
        { frames: 92, action: 'retain', text: 'without undoing\nthe first editor’s quantity?' },
      ],
    } satisfies PaperScene,
  ],
} satisfies Explainer;
