import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type InboxScene = CustomScene<
  { view: 'artwork' | 'brief' | 'logo' | 'compare' },
  | 'limit'
  | 'upload'
  | 'received'
  | 'result'
  | 'open'
  | 'approval'
  | 'message'
  | 'follow-up'
  | 'answer'
>;

const inbox = {
  kind: 'custom',
  renderer: 'article/project-inbox',
  transition: 'cut',
} as const;

export default {
  title: 'Which file can the team open?',
  posterFrame: 116,
  audio: 'customer-file-upload-requirements.mp3',
  narrationCredit:
    'Narration generated with the Kokoro af_heart voice. Original illustrations and fictional project inbox by Techsouq.',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/locked-file',
      chapter: 'What 100% means',
      heading: 'Why is the file\nstill locked?',
      data: {},
      cues: [
        { frames: 65, text: 'The upload says 100%.' },
        { frames: 68, action: 'lock', text: 'Why can’t the team open the file?' },
        { frames: 70, action: 'transfer', text: 'That bar only tracks the transfer.' },
      ],
    },
    {
      ...inbox,
      transition: 'rise',
      chapter: 'Artwork and approval',
      heading: 'P41 inbox',
      data: { view: 'artwork' },
      cues: [
        { frames: 72, text: 'In our fictional project, P41,' },
        { frames: 73, action: 'limit', text: 'the limit is 10 MB per file.' },
        { frames: 64, action: 'upload', text: 'The 8 MB artwork arrives.' },
        { frames: 57, action: 'received', text: 'It stays locked during the check.' },
        { frames: 39, action: 'result', text: 'The check passes.' },
        { frames: 81, action: 'open', text: 'Now authorized staff can open the artwork.' },
        { frames: 81, action: 'approval', text: 'Business approval is a separate decision.' },
      ],
    } satisfies InboxScene,
    {
      ...inbox,
      chapter: 'The delayed brief',
      heading: 'P41 inbox',
      data: { view: 'brief' },
      cues: [
        { frames: 88, action: 'upload', text: 'The 2 MB brief reaches 100%.' },
        { frames: 46, action: 'received', text: 'But its check times out.' },
        { frames: 55, action: 'result', text: 'The team still can’t open it.' },
        {
          frames: 97,
          action: 'message',
          text: 'The customer sees “Check delayed”\nand a reference, F2.',
        },
        {
          frames: 89,
          action: 'follow-up',
          text: 'They can follow up\nwithout sending another copy.',
        },
      ],
    } satisfies InboxScene,
    {
      ...inbox,
      chapter: 'The logo’s size',
      heading: 'P41 inbox',
      data: { view: 'logo' },
      cues: [
        { frames: 64, text: 'The logo is 12 MB.' },
        {
          frames: 98,
          action: 'result',
          text: 'It’s over the limit, so it’s rejected\nbefore upload.',
        },
      ],
    } satisfies InboxScene,
    {
      ...inbox,
      chapter: 'Pick one file',
      heading: 'Which file can the team open?',
      data: { view: 'compare' },
      cues: [
        { frames: 106, text: 'Which file can the team open?' },
        { frames: 52, action: 'answer', text: 'Only the artwork.' },
      ],
    } satisfies InboxScene,
    {
      kind: 'custom',
      renderer: 'article/worksheet',
      chapter: 'The supplier test',
      heading: 'Download the file-upload worksheet',
      data: {},
      cues: [
        { frames: 70, text: 'Download the file-upload worksheet.' },
        { frames: 54, action: 'ask', text: 'Ask your supplier to show exactly' },
        {
          frames: 116,
          action: 'views',
          text: 'what the customer and staff see\nwhen a check times out.',
        },
      ],
    },
  ],
} satisfies Explainer;
