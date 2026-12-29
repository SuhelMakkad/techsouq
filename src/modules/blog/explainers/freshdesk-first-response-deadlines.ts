import type { CustomScene, Explainer } from '../utils/explainer.ts';

type View = 'question' | 'first' | 'swap' | 'report';
type Action = 'sent' | 'score' | 'monday' | 'tuesday' | 'a' | 'b' | 'c' | 'late' | 'due' | 'list';

export type ReplyScene = CustomScene<{ view: View }, Action>;

const base = { kind: 'custom', renderer: 'article/reply-slips', transition: 'cut' } as const;

export default {
  title: 'Which first replies were due on Monday?',
  posterFrame: 228,
  audio: 'freshdesk-first-response-deadlines.mp3',
  narrationCredit: 'AI narration by Marin with OpenAI GPT-Realtime 2.1 Mini.',

  scenes: [
    {
      ...base,
      heading: 'Did we meet both deadlines?',
      chapter: 'Monday’s first replies',
      data: { view: 'question' },
      cues: [
        { frames: 106, text: 'Did we meet both of Monday’s\nfirst reply deadlines?' },
        {
          frames: 92,
          action: 'sent',
          text: 'In this example, two first replies\nwent out on Monday.',
        },
        { frames: 43, action: 'score', text: 'Both were on time.' },
      ],
    },
    {
      ...base,
      heading: 'Who got each reply?',
      chapter: 'The three tickets',
      data: { view: 'first' },
      cues: [
        { frames: 45, text: 'Look at the tickets.' },
        { frames: 49, action: 'monday', text: 'A and B are due Monday.' },
        { frames: 50, action: 'tuesday', text: 'C is due Tuesday.' },
        { frames: 76, action: 'a', text: 'A gets a reply at nine on Monday morning.' },
        { frames: 81, action: 'b', text: 'B gets one at three that afternoon.' },
        { frames: 108, action: 'c', text: 'C waits until noon on Tuesday,\ntwo hours late.' },
        { frames: 89, action: 'due', text: 'So we met both Monday deadlines.' },
      ],
    },
    {
      ...base,
      heading: 'Swap the replies to B and C.',
      chapter: 'The swap',
      data: { view: 'swap' },
      cues: [
        { frames: 68, text: 'Now swap the replies to B and C.' },
        { frames: 126, text: 'Did we still meet both Monday deadlines?' },
        { frames: 93, action: 'sent', text: 'Both replies sent on Monday\nare still on time.' },
        { frames: 89, action: 'late', text: 'But B was due on Monday\nand waited until Tuesday.' },
        { frames: 98, action: 'due', text: 'We met just one of Monday’s two deadlines.' },
      ],
    },
    {
      ...base,
      heading: 'Monday’s deadline report',
      chapter: 'Check the ticket list',
      data: { view: 'report' },
      cues: [
        { frames: 57, text: 'Open Monday’s deadline report.' },
        { frames: 110, action: 'list', text: 'Both times, you should see A and B.' },
      ],
    },
  ] satisfies [ReplyScene, ...ReplyScene[]],
} satisfies Explainer;
