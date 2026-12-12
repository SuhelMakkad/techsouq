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
  posterFrame: 125,
  audio: 'customer-file-upload-requirements.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Marin voice. Original illustrations and fictional project inbox by Techsouq.',
  sounds: [
    {
      file: 'customer-file-upload-requirements-music.mp3',
      from: 0,
      volume: 0.88,
      title: 'Lofi Piano Loop 80 BPM(2).wav',
      creator: 'holizna',
      source: 'https://freesound.org/people/holizna/sounds/629174/',
      openverseId: '88cd9e15-0720-4875-940e-1bbccfb3971c',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'soft-button-click.mp3',
      from: 88,
      volume: 0.33,
      title: 'Soft UI Button Click',
      creator: 'Jummit',
      source: 'https://freesound.org/people/Jummit/sounds/528561/',
      openverseId: 'aa763a9d-65bd-4f53-b1ad-a38a4dc1e475',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'electronic-ping.mp3',
      from: 529,
      volume: 0.032,
      title: 'soft electronic ping',
      creator: 'Metrolynn',
      source: 'https://freesound.org/people/Metrolynn/sounds/719210/',
      openverseId: 'b97aa2cc-d5c9-4e72-b3fa-8c54af06148a',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'phone-buzz.mp3',
      from: 887,
      volume: 0.24,
      title: 'phone short buzz',
      creator: 'richwise',
      source: 'https://freesound.org/people/richwise/sounds/476836/',
      openverseId: 'c3af46e7-e083-4dcf-a373-4e645078a5c9',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/locked-file',
      chapter: 'What 100% means',
      heading: 'Why is the file\nstill locked?',
      data: {},
      cues: [
        { frames: 77, text: 'Your upload just hit 100%.' },
        { frames: 58, action: 'lock', text: 'So why’s the file still locked?' },
        {
          frames: 91,
          action: 'transfer',
          text: 'That bar only tells you\nthe transfer’s finished.',
        },
      ],
    },
    {
      ...inbox,
      transition: 'rise',
      chapter: 'Artwork and approval',
      heading: 'P41 inbox',
      data: { view: 'artwork' },
      cues: [
        { frames: 60, text: 'Take project P41.' },
        { frames: 68, action: 'limit', text: 'Each file can be up to 10 MB.' },
        { frames: 72, action: 'upload', text: 'Here comes the artwork. 8 MB.' },
        {
          frames: 99,
          action: 'received',
          text: 'It’s arrived, but it stays locked\nwhile it’s checked.',
        },
        { frames: 52, action: 'result', text: 'There we go. It passed.' },
        { frames: 60, action: 'open', text: 'Now authorized staff can open it.' },
        {
          frames: 107,
          action: 'approval',
          text: 'Approving the artwork itself?\nThat’s a separate decision.',
        },
      ],
    } satisfies InboxScene,
    {
      ...inbox,
      chapter: 'The delayed brief',
      heading: 'P41 inbox',
      data: { view: 'brief' },
      cues: [
        { frames: 73, action: 'upload', text: 'Now the brief. Just 2 MB.' },
        { frames: 69, action: 'received', text: 'It reaches 100% too.' },
        {
          frames: 92,
          action: 'result',
          text: 'Oh, its check timed out.\nThe team still can’t open it.',
        },
        {
          frames: 98,
          action: 'message',
          text: 'The customer sees “Check delayed”\nand a reference, F2.',
        },
        {
          frames: 115,
          action: 'follow-up',
          text: 'That’s all they need to follow up.\nNo need to upload it again.',
        },
      ],
    } satisfies InboxScene,
    {
      ...inbox,
      chapter: 'The logo’s size',
      heading: 'P41 inbox',
      data: { view: 'logo' },
      cues: [
        { frames: 70, text: 'And the logo? That’s 12 MB.' },
        {
          frames: 104,
          action: 'result',
          text: 'Too big. It’s rejected\nbefore the upload even starts.',
        },
      ],
    } satisfies InboxScene,
    {
      ...inbox,
      chapter: 'Pick one file',
      heading: 'Which file can the team open?',
      data: { view: 'compare' },
      cues: [
        { frames: 113, text: 'So which file can the team actually open?' },
        { frames: 50, action: 'answer', text: 'Just the artwork.' },
      ],
    } satisfies InboxScene,
    {
      kind: 'custom',
      renderer: 'article/worksheet',
      chapter: 'The supplier test',
      heading: 'Download the file-upload worksheet',
      data: {},
      cues: [
        { frames: 55, text: 'Grab the file upload worksheet.' },
        { frames: 53, action: 'ask', text: 'Ask your supplier for a demo.' },
        {
          frames: 146,
          action: 'views',
          text: 'When a check times out, show me\nthe customer’s view and the team’s view.',
        },
      ],
    },
  ],
} satisfies Explainer;
