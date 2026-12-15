import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Can both desks sell all six?',
  subtitle: 'Four buyers at one desk, two at the other.',
  note: 'Fictional workshop with fixed batches of offline tickets.',

  body: rows({
    rows: [
      {
        title: 'Three each',
        result: '6 places needed',
        status: { text: '5 sold now', tone: 'saffron' },
      },
      {
        title: 'Four each',
        result: '8 places needed',
        status: { text: '6 sold now', tone: 'ink' },
      },
    ],
  }),
});
