import type { Explainer } from '../utils/explainer.ts';

export default {
  title: 'When to charge for the third board',
  audio: 'cut-list-material-quotes.mp3',
  narrationCredit: 'AI narration by Marin using OpenAI GPT-Realtime 2.1 Mini.',
  posterFrame: 365,

  scenes: [
    {
      kind: 'custom',
      renderer: 'article/cutting-plan',
      heading: 'Charge for a third board?',
      chapter: 'Two gaps',
      data: { view: 'estimate' },
      cues: [
        { frames: 86, text: 'Would you charge for that third board?' },
        { frames: 87, text: 'Each board gives us\ntwo thousand millimetres.' },
        { frames: 79, text: 'These six lengths include the saw cuts.' },
        { frames: 62, action: 'gaps', text: 'Both gaps are three hundred.' },
        { frames: 69, action: 'last', text: 'Neither takes the last four hundred.' },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/cutting-plan',
      transition: 'cut',
      heading: 'Try the old grouping',
      chapter: 'The saved plan',
      data: { view: 'regroup' },
      cues: [
        { frames: 66, text: 'Try the grouping from the old quote.' },
        { frames: 60, text: 'Rail B takes twelve hundred.' },
        { frames: 57, action: 'swap', text: 'Give it two four hundreds.' },
        { frames: 83, action: 'fit', text: 'Everything fits on two boards.' },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/cutting-plan',
      transition: 'cut',
      heading: 'Move 1 mm from A to B',
      chapter: 'The one millimetre change',
      data: { view: 'limit' },
      cues: [
        { frames: 81, text: 'Now move one millimetre from A to B.' },
        { frames: 84, action: 'ask', text: 'Still two boards?' },
        { frames: 106, action: 'over', text: 'No. Two small pieces would put B\nover the limit.' },
        { frames: 66, action: 'single', text: 'The most we can add is five hundred.' },
        {
          frames: 99,
          action: 'rest',
          text: 'That leaves two thousand and ninety-nine\nfor the other board.',
        },
        { frames: 96, action: 'split', text: "That's ninety-nine too much." },
      ],
    },
    {
      kind: 'custom',
      renderer: 'article/cutting-plan',
      transition: 'cut',
      heading: 'Keep the total at 3,800 mm',
      chapter: 'Another arrangement',
      data: { view: 'finish' },
      cues: [
        {
          frames: 107,
          action: 'shift',
          text: 'Keep shifting length until B\nreaches thirteen hundred.',
        },
        { frames: 53, text: 'Leave the five hundred with B.' },
        { frames: 58, action: 'fit', text: 'Now the rest fit on one board.' },
        { frames: 91, action: 'save', text: 'Save that new layout with the quote.' },
      ],
    },
  ],
} satisfies Explainer;
