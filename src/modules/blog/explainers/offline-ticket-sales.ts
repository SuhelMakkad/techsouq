import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type TicketScene = CustomScene<
  { stage: 'split' | 'sales' | 'reverse' | 'together' },
  | 'offline'
  | 'allocate'
  | 'arrive'
  | 'south'
  | 'unused'
  | 'wait'
  | 'short'
  | 'extra'
  | 'total'
  | 'result'
  | 'queue'
  | 'issue'
>;

const desks = {
  kind: 'custom',
  renderer: 'article/ticket-desks',
  transition: 'cut',
} as const;

export default {
  title: 'Can two offline desks guarantee all six ticket sales?',
  posterFrame: 194,
  audio: 'offline-ticket-sales.mp3',
  narrationCredit:
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Marin. The workshop is fictional.',

  scenes: [
    {
      ...desks,
      heading: 'Can we sell all six?',
      chapter: 'Two offline desks',
      data: { stage: 'split' },

      cues: [
        { frames: 90, text: 'Imagine six places left in a workshop.' },
        { frames: 69, action: 'offline', text: 'Two desks can’t talk to each other.' },
        { frames: 77, text: 'Can they guarantee all six sales?' },
        { frames: 99, action: 'allocate', text: 'Give North three tickets and South three.' },
        { frames: 74, action: 'arrive', text: 'Four people come to North,\nand two to South.' },
        { frames: 76, text: 'Who has to wait?' },
      ],
    } satisfies TicketScene,
    {
      ...desks,
      heading: 'Who has to wait?',
      chapter: 'The fourth buyer',
      data: { stage: 'sales' },

      cues: [
        { frames: 44, text: 'North sells three.' },
        { frames: 40, action: 'south', text: 'South sells two.' },
        { frames: 68, action: 'unused', text: 'One ticket sits unused at South.' },
        { frames: 79, action: 'wait', text: 'The fourth person at North has to wait.' },
      ],
    } satisfies TicketScene,
    {
      ...desks,
      heading: 'Swap the queues.',
      chapter: 'What if South is busier?',
      data: { stage: 'reverse' },

      cues: [
        { frames: 37, text: 'Now swap the queues.' },
        { frames: 89, action: 'short', text: 'It’s South that needs a fourth ticket.' },
        { frames: 83, text: 'To cover either queue with fixed batches,' },
        { frames: 62, action: 'extra', text: 'each desk needs four tickets.' },
        { frames: 55, action: 'total', text: 'That takes eight places.' },
        { frames: 102, action: 'result', text: 'Six tickets sell, and two go unused.' },
      ],
    } satisfies TicketScene,
    {
      ...desks,
      heading: 'Only six places?',
      chapter: 'One seller',
      data: { stage: 'together' },

      cues: [
        { frames: 59, text: 'Only six places available?' },
        { frames: 56, action: 'queue', text: 'If everyone can join one queue,' },
        { frames: 75, action: 'issue', text: 'give one seller all six tickets.' },
        { frames: 81, action: 'result', text: 'Everyone gets a place.' },
      ],
    } satisfies TicketScene,
  ],
} satisfies Explainer;
