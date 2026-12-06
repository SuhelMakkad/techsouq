import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Which time stays?',
  subtitle: 'Illustrative move from 10:00 to 14:00.',

  body: rows({
    rows: [
      {
        title: 'New invite only',
        result: '10:00 and 14:00',
        status: { text: 'Two entries', tone: 'saffron' },
      },
      {
        title: 'Update original',
        result: '14:00',
        status: { text: 'One entry', tone: 'ink' },
      },
    ],
  }),
});
