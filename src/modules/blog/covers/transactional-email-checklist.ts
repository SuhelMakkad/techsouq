import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'What does “sent” prove?',
  subtitle: 'Each delivery signal confirms one handoff.',
  note: 'Inbox placement and customer action need separate evidence.',

  body: flow({
    steps: [
      { title: 'App recorded', detail: 'Message intent' },
      { title: 'Provider accepted', detail: 'Send request', tone: 'ink' },
      { title: 'Recipient server accepted', detail: 'Server handoff' },
    ],
    drops: [{ at: 1, text: 'Delay or failure? An owner follows up.' }],
  }),
});
