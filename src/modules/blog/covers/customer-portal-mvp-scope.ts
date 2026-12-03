import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'A portal, scoped.',
  subtitle: 'One client task. A complete outcome.',
  note: 'First release: complete the loop, including access and recovery.',

  body: flow({
    steps: [
      { title: 'Publish', detail: 'One shared version' },
      { title: 'Review', detail: 'The right version' },
      { title: 'Decide', detail: 'Approve or change', tone: 'ink' },
      { title: 'Record', detail: 'Who, what and when' },
    ],
    back: { from: 2, to: 0, text: 'Changes? Publish a new version.' },
  }),
});
