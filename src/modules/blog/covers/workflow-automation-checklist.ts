import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'One job. One verified outcome.',
  subtitle: 'Repeated notifications should not create repeated work.',
  note: 'Verify the result before retrying.',

  body: flow({
    steps: [
      { title: 'Received', detail: 'Same business job' },
      { title: 'Check', detail: 'Existing work', tone: 'ink' },
      { title: 'Complete', detail: 'Verified result' },
    ],
    drops: [{ at: 1, text: 'Uncertain? Review first.' }],
  }),
});
