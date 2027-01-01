import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Eight routes needed.',
  subtitle: 'Two calls per refresh in a fictional dispatch system.',

  body: rows({
    rows: [
      { title: 'Paired lists', result: '8 returned' },
      { title: 'Mixed lists', result: '12 returned', tone: 'saffron' },
    ],
  }),
});
