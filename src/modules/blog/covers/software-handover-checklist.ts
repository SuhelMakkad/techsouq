import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Prove the handover.',
  subtitle: 'Can your next developer ship a working change?',
  note: 'Accept after the agreed checks pass.',

  body: flow({
    steps: [
      { title: 'Control', detail: 'Business accounts' },
      { title: 'Build', detail: 'Next maintainer', tone: 'ink' },
      { title: 'Verify', detail: 'A working change' },
    ],
    back: { from: 2, to: 0, text: 'Gaps? Close them and repeat.' },
  }),
});
