import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type AlbumScene = CustomScene<
  { view: 'rules' | 'attempts' | 'proofs' | 'ending' },
  | 'options'
  | 'initial'
  | 'single'
  | 'filled'
  | 'boat'
  | 'blocked'
  | 'moon'
  | 'again'
  | 'pier'
  | 'switch'
  | 'second'
  | 'cove'
  | 'predict'
  | 'last'
  | 'middle'
  | 'first'
  | 'reverse'
>;

const album = { kind: 'custom', renderer: 'article/album', transition: 'cut' } as const;

export default {
  title: 'Can the couple put the boat photo first?',
  posterFrame: 141,
  audio: 'album-proofing-photo-swaps.mp3',
  narrationCredit: 'AI narration by Marin, OpenAI GPT-Realtime 2.1 Mini.',

  scenes: [
    {
      ...album,
      heading: 'Can Boat go first?',
      chapter: 'The album choices',
      data: { view: 'rules' },
      cues: [
        { frames: 74, text: 'Can the couple put the boat first?' },
        {
          frames: 98,
          action: 'options',
          text: 'In this sample album,\neach spread has two choices.',
        },
        { frames: 70, action: 'initial', text: 'Start with Pier, Boat, Moon.' },
        { frames: 57, action: 'single', text: 'Change one spread at a time.' },
        { frames: 83, action: 'filled', text: 'Keep every space filled, with no repeats.' },
      ],
    } satisfies AlbumScene,
    {
      ...album,
      heading: 'Which move works?',
      chapter: 'Try one change',
      data: { view: 'attempts' },
      cues: [
        { frames: 64, action: 'boat', text: 'Try the boat up front.' },
        { frames: 74, action: 'blocked', text: 'Blocked. That would repeat the boat.' },
        { frames: 41, action: 'moon', text: 'Move the moon first?' },
        { frames: 44, action: 'again', text: 'That repeats the moon.' },
        { frames: 87, action: 'pier', text: 'And moving the pier repeats the pier.' },
      ],
    } satisfies AlbumScene,
    {
      ...album,
      heading: 'Two finished proofs',
      chapter: 'Switch designs',
      data: { view: 'proofs' },
      cues: [
        { frames: 70, text: 'A designer can offer two finished proofs.' },
        {
          frames: 92,
          action: 'switch',
          text: 'For an instant preview,\nswitch all three together.',
        },
        { frames: 78, action: 'second', text: 'Boat, Moon, Pier.' },
      ],
    } satisfies AlbumScene,
    {
      ...album,
      heading: 'A different ending',
      chapter: 'Try a new ending',
      data: { view: 'ending' },
      cues: [
        { frames: 36, text: 'Back to the start.' },
        { frames: 82, action: 'cove', text: 'Now offer Cove\ninstead of Pier at the end.' },
        { frames: 85, action: 'predict', text: 'Where would you start?' },
        { frames: 59, action: 'last', text: 'Put Cove last.' },
        { frames: 66, action: 'middle', text: 'That frees the moon for the middle.' },
        { frames: 70, action: 'first', text: 'Now the boat can go first.' },
        { frames: 92, action: 'reverse', text: 'Try it as a client, then switch back.' },
      ],
    } satisfies AlbumScene,
  ],
} satisfies Explainer;
