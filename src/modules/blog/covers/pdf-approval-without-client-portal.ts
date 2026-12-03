import { cover } from '../lib/covers/frame.ts';
import { flow } from '../lib/covers/flow.ts';

export default cover({
  title: 'Which PDF can go out?',

  body: flow({
    steps: [
      { icon: 'check', title: 'V1 approved', detail: 'V1 queued' },
      { icon: 'pause', title: 'V2 pending', detail: 'Hold dispatch', tone: 'saffron' },
      { icon: 'send', title: 'V2 approved', detail: 'Send V2 only', tone: 'ink' },
    ],
  }),
});
