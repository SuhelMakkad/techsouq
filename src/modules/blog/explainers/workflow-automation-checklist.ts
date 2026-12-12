import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type RequestScene = CustomScene<
  { question: string },
  'ask' | 'trace' | 'send' | 'lost' | 'unknown'
>;
export type LookupScene = CustomScene<
  { owner: string; review: string },
  'found' | 'match' | 'record' | 'risk' | 'unclear' | 'assign'
>;
export type BatchScene = CustomScene<
  { review: string },
  'deliver' | 'repeat' | 'count' | 'first' | 'hold' | 'unknown'
>;
export type RecoveryScene = CustomScene<
  { complete: string },
  'confirm' | 'correct' | 'eligible' | 'check' | 'create' | 'finish'
>;

export default {
  title: 'Would pressing Retry create a second project?',
  posterFrame: 442,
  audio: 'workflow-automation-checklist.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Cedar voice. Original diagrams and fictional records by Techsouq.',
  sounds: [
    {
      file: 'workflow-automation-checklist-music.mp3',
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
      file: 'phone-buzz.mp3',
      from: 322,
      volume: 0.24,
      title: 'phone short buzz',
      creator: 'richwise',
      source: 'https://freesound.org/people/richwise/sounds/476836/',
      openverseId: 'c3af46e7-e083-4dcf-a373-4e645078a5c9',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'soft-button-click.mp3',
      from: 747,
      volume: 0.32,
      title: 'Soft UI Button Click',
      creator: 'Jummit',
      source: 'https://freesound.org/people/Jummit/sounds/528561/',
      openverseId: 'aa763a9d-65bd-4f53-b1ad-a38a4dc1e475',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'electronic-ping.mp3',
      from: 1733,
      volume: 0.039,
      title: 'soft electronic ping',
      creator: 'Metrolynn',
      source: 'https://freesound.org/people/Metrolynn/sounds/719210/',
      openverseId: 'b97aa2cc-d5c9-4e72-b3fa-8c54af06148a',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/lost-reply',
      chapter: 'The missing reply',
      heading: 'The request timed out',
      data: { question: 'Press Retry?' },
      cues: [
        { frames: 87, text: 'Your request to create a project\njust timed out.' },
        {
          frames: 98,
          action: 'ask',
          text: 'If you hit Retry, could you end up\nwith two projects?',
        },
        { frames: 63, action: 'trace', text: 'Let’s follow booking B-112.' },
        { frames: 54, action: 'send', text: 'The project system gets the request,' },
        { frames: 61, action: 'lost', text: 'but the reply never makes it back.' },
        {
          frames: 149,
          action: 'unknown',
          text: 'Your work ledger shows “Unknown”.\nWould you risk another try?',
        },
      ],
    } satisfies RequestScene,
    {
      kind: 'custom',
      renderer: 'article/project-search',
      chapter: 'Look up B-112',
      heading: 'Search by booking ID',
      data: { owner: 'Maya', review: '14:00' },
      cues: [
        { frames: 112, text: 'First, search the project system\nby booking reference.' },
        { frames: 85, action: 'found', text: 'Oh, it’s already there! Project P-812.' },
        { frames: 32, action: 'match', text: 'The customer matches.' },
        { frames: 35, action: 'record', text: 'Save that link.' },
        { frames: 62, action: 'risk', text: 'A retry here could create a duplicate.' },
        { frames: 57, action: 'unclear', text: 'If you can’t tell, keep it “Unknown”.' },
        {
          frames: 106,
          action: 'assign',
          text: 'Give someone the job of checking,\nand set a review time.',
        },
      ],
    } satisfies LookupScene,
    {
      kind: 'custom',
      renderer: 'article/batch',
      transition: 'cut',
      chapter: 'The first review',
      heading: 'The whole batch',
      data: { review: 'First review · 15 deliveries for 12 bookings' },
      cues: [
        { frames: 45, text: 'Now zoom out.' },
        { frames: 40, action: 'deliver', text: '15 notifications.' },
        { frames: 34, action: 'repeat', text: 'Three were repeats,' },
        { frames: 46, action: 'count', text: 'so that’s 12 bookings.' },
        { frames: 68, action: 'first', text: 'At first, we had 10 verified links.' },
        { frames: 67, action: 'hold', text: 'One booking had no customer reference.' },
        { frames: 88, action: 'unknown', text: 'And B-112 was still “Unknown”.' },
      ],
    } satisfies BatchScene,
    {
      kind: 'custom',
      renderer: 'article/recovery',
      transition: 'cut',
      chapter: 'Resolve both bookings',
      heading: 'Recovery',
      data: { complete: 'One project per booking' },
      cues: [
        { frames: 79, action: 'confirm', text: 'Confirming P-812 brings us to 11.' },
        { frames: 85, action: 'correct', text: 'For B-111, fix the customer reference.' },
        { frames: 44, action: 'eligible', text: 'Check it’s still eligible,' },
        { frames: 65, action: 'check', text: 'and make sure there’s no project yet.' },
        { frames: 61, action: 'create', text: 'Only this booking needs a new one.' },
        {
          frames: 131,
          action: 'finish',
          text: 'There we go. All 12 bookings have\none verified project each.',
        },
      ],
    } satisfies RecoveryScene,
    {
      kind: 'custom',
      renderer: 'article/worksheet',
      chapter: 'Your worksheet',
      heading: 'Automation worksheet',
      data: { field: 'Evidence of an already completed action' },
      cues: [
        { frames: 40, text: 'In the automation worksheet,' },
        {
          frames: 126,
          action: 'evidence',
          text: 'what evidence should your operator\nlook for before trying again?',
        },
      ],
    } satisfies CustomScene<{ field: string }, 'evidence'>,
  ],
} satisfies Explainer;
