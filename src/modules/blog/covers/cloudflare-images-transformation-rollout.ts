import { bars } from '../lib/covers/bars.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Budget the rollout.',
  subtitle: 'Cloudflare Images in one fictional month.',

  body: bars({
    caption: 'Unique transformations',
    marker: { value: 5000, text: '5,000 limit' },
    rows: [
      {
        title: 'Existing sizes',
        total: '4,000',
        segments: [{ value: 4000 }],
      },
      {
        title: '400-photo pilot',
        total: '4,800',
        segments: [{ value: 4800 }],
      },
      {
        title: 'Full rollout',
        total: '6,400',
        segments: [{ value: 5000 }, { value: 1400, tone: 'saffron' }],
      },
    ],
  }),
});
