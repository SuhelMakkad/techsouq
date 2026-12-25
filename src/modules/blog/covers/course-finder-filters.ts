import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'A May evening in Leeds?',
  subtitle: 'The same class in two illustrative timetables.',

  body: compare({
    panels: [
      {
        heading: 'Timetable A',
        lines: [{ text: 'Leeds, 8 May' }, { text: 'Morning', flag: 'No match' }],
      },
      {
        heading: 'Timetable B',
        icon: 'check',
        tone: 'ink',
        lines: [{ text: 'Leeds, 8 May' }, { text: 'Evening' }],
      },
    ],
  }),
});
