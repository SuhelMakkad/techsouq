import { bars } from '../lib/covers/bars.ts';
import { cover } from '../lib/covers/frame.ts';

// The track counts minutes from 09:00.
export default cover({
  title: 'When does a booking fit?',
  subtitle: 'A 40-minute appointment plus 10 minutes of cleanup.',

  body: bars({
    ticks: [
      { value: 0, text: '09:00' },
      { value: 50, text: '09:50' },
      { value: 80, text: '10:20' },
    ],
    legend: [
      { text: 'Appointment', tone: 'brand' },
      { text: 'Cleanup', tone: 'soft' },
      { text: 'Room conflict', tone: 'saffron' },
    ],
    rows: [
      {
        title: 'Room',
        segments: [
          { value: 50, tone: 'gap' },
          { value: 30, label: 'Reserved', tone: 'ink' },
        ],
      },
      {
        title: '09:00 fits',
        segments: [{ value: 40 }, { value: 10, tone: 'soft' }],
      },
      {
        title: '09:15 overlaps',
        segments: [{ value: 15, tone: 'gap' }, { value: 35 }, { value: 15, tone: 'saffron' }],
      },
    ],
  }),
});
