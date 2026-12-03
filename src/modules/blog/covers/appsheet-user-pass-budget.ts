import { bars } from '../lib/covers/bars.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'How many User Passes?',
  subtitle: 'An illustrative busy month, counting 10 passes used by other apps.',

  body: bars({
    marker: { value: 120, text: '120-pass pool' },
    max: 150,
    legend: [
      { text: 'Within the pool', tone: 'brand' },
      { text: 'Over the pool', tone: 'saffron' },
    ],
    rows: [
      {
        title: 'Two apps',
        detail: 'Whatever the overlap',
        total: '140',
        segments: [{ value: 120 }, { value: 20, tone: 'saffron' }],
      },
      {
        title: 'One app',
        detail: '15 customers use both',
        total: '125',
        segments: [{ value: 120 }, { value: 5, tone: 'saffron' }],
      },
      {
        title: 'One app',
        detail: '40 customers use both',
        total: '100',
        segments: [{ value: 100 }],
      },
    ],
  }),
});
