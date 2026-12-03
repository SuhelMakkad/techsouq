import { bars } from '../lib/covers/bars.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Build or buy?',
  subtitle: 'Compare the whole cost.',
  note: 'Fictional example in USD. Staff capacity is not cash savings.',

  body: bars({
    caption: '36-month cost',
    legend: [
      { text: 'Cash', tone: 'brand' },
      { text: 'Staff capacity', tone: 'soft' },
    ],
    rows: [
      {
        title: 'Off-the-shelf',
        total: '$86,800',
        segments: [
          { value: 29.2, label: '$29.2k' },
          { value: 57.6, label: '$57.6k', tone: 'soft' },
        ],
      },
      {
        title: 'Custom',
        total: '$84,000',
        segments: [
          { value: 76.8, label: '$76.8k' },
          { value: 7.2, label: '$7.2k', tone: 'soft' },
        ],
      },
    ],
  }),
});
