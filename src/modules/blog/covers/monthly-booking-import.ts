import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Which hours stay on hold?',
  subtitle: 'A fictional studio checks its monthly booking for March and April 2027.',

  body: rows({
    rows: [
      {
        title: '28 February alone',
        result: '28–31 March, 28–30 April',
        status: { text: '7 hours' },
      },
      {
        title: 'Add 30 November',
        result: '30–31 March, 30 April',
        status: { text: '3 hours' },
        tone: 'ink',
      },
      {
        title: 'Add 30 December',
        result: '30 March, 30 April',
        status: { text: '2 hours' },
      },
    ],
  }),
});
