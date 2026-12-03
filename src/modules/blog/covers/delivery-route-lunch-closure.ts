import { bars } from '../lib/covers/bars.ts';
import { cover } from '../lib/covers/frame.ts';

// The track counts minutes from 11:30.
export default cover({
  title: 'Check the finish, not the start.',
  subtitle: 'A 25-minute handoff. The desk closes 12:00–13:00.',
  note: 'Illustrative receiving hours, local time.',

  body: bars({
    ticks: [
      { value: 0, text: '11:30' },
      { value: 30, text: '12:00' },
      { value: 90, text: '13:00' },
      { value: 150, text: '14:00' },
    ],
    legend: [
      { text: 'Desk open', tone: 'soft' },
      { text: 'Handoff', tone: 'brand' },
      { text: 'After closing', tone: 'saffron' },
    ],
    rows: [
      {
        title: 'Desk',
        segments: [
          { value: 30, tone: 'soft' },
          { value: 60, tone: 'gap' },
          { value: 60, tone: 'soft' },
        ],
      },
      {
        title: '11:50 start',
        detail: 'Ends 12:15',
        segments: [{ value: 20, tone: 'gap' }, { value: 10 }, { value: 15, tone: 'saffron' }],
      },
      {
        title: '13:00 start',
        detail: 'Ends 13:25',
        segments: [{ value: 90, tone: 'gap' }, { value: 25 }],
      },
    ],
  }),
});
