import { bars } from '../lib/covers/bars.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Budget the Zapier replay.',
  subtitle: 'A fictional batch of 60 Classic Zap runs.',

  body: bars({
    marker: { value: 100, text: '100-task budget' },
    rows: [
      {
        title: 'Retry last action',
        total: '60 tasks',
        segments: [{ value: 60 }],
      },
      {
        title: 'Replay entire run',
        total: '180 tasks',
        segments: [{ value: 100 }, { value: 80, tone: 'saffron' }],
      },
    ],
  }),
});
