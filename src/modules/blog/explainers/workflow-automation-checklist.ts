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
  posterFrame: 405,
  audio: 'workflow-automation-checklist.mp3',
  narrationCredit:
    'Narration generated with the Kokoro af_heart voice. Original diagrams and fictional records by Techsouq.',
  scenes: [
    {
      kind: 'custom',
      renderer: 'article/lost-reply',
      chapter: 'The missing reply',
      heading: 'The request timed out',
      data: { question: 'Press Retry?' },
      cues: [
        { frames: 61, text: 'The create request timed out.' },
        { frames: 99, action: 'ask', text: 'Would pressing Retry\ncreate a second project?' },
        { frames: 57, action: 'trace', text: 'Follow booking B-112.' },
        { frames: 66, action: 'send', text: 'The project system gets the request,' },
        { frames: 57, action: 'lost', text: 'but the reply never arrives.' },
        {
          frames: 108,
          action: 'unknown',
          text: 'The ledger says Unknown.\nWould you risk a retry?',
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
        { frames: 94, text: 'First, search the project system\nby booking reference.' },
        { frames: 71, action: 'found', text: 'There’s already a project, P-812.' },
        { frames: 39, action: 'match', text: 'The customer matches.' },
        { frames: 33, action: 'record', text: 'Record the link.' },
        { frames: 76, action: 'risk', text: 'Here, a retry could create a duplicate.' },
        { frames: 80, action: 'unclear', text: 'If the evidence were unclear,\nkeep it Unknown.' },
        { frames: 75, action: 'assign', text: 'Name an owner and set a review time.' },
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
        { frames: 49, text: 'Now look at the whole batch.' },
        { frames: 48, action: 'deliver', text: '15 notifications.' },
        { frames: 38, action: 'repeat', text: 'Three were repeats,' },
        { frames: 39, action: 'count', text: 'leaving 12 bookings.' },
        { frames: 66, action: 'first', text: 'At first, 10 links were verified.' },
        { frames: 70, action: 'hold', text: 'One booking lacked a customer reference.' },
        { frames: 59, action: 'unknown', text: 'And B-112 was Unknown.' },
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
        { frames: 88, action: 'confirm', text: 'Confirming P-812 brings us to 11.' },
        { frames: 90, action: 'correct', text: 'For B-111, correct the customer reference.' },
        { frames: 48, action: 'eligible', text: 'Check that it’s still eligible,' },
        { frames: 59, action: 'check', text: 'and that no project exists.' },
        { frames: 70, action: 'create', text: 'Only this booking needs a new project.' },
        {
          frames: 116,
          action: 'finish',
          text: 'Now all 12 bookings have\none verified project each.',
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
        { frames: 48, text: 'In the automation worksheet,' },
        {
          frames: 128,
          action: 'evidence',
          text: 'name the evidence your operator\nshould look for before retrying.',
        },
      ],
    } satisfies CustomScene<{ field: string }, 'evidence'>,
  ],
} satisfies Explainer;
