import { bars } from '../lib/covers/bars.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'One preview or three?',
  subtitle: 'Illustrative Google Maps costs for 20,000 visits a month.',
  note: 'Both free allowances available. Each preview layout gets 4,000 interactive opens.',

  body: bars({
    caption: 'Monthly map loads in USD',
    rows: [
      { title: 'Interactive first', total: '$70', segments: [{ value: 70 }] },
      {
        title: 'Three previews',
        total: '$100',
        segments: [{ value: 70 }, { value: 30, tone: 'saffron' }],
      },
      { title: 'One preview', total: '$20', segments: [{ value: 20 }] },
    ],
  }),
});
