import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Where are the 20 boxes?',
  subtitle: 'Each file lists the shelves in order from Left to Middle to Right.',
  note: 'Fictional stockroom with two transfers during the count.',

  body: rows({
    rows: [
      { title: 'Count sheets', result: '8, 5, 7', status: { text: 'Wrong shelf', icon: 'cross' } },
      {
        title: 'Replay both moves',
        result: '6, 9, 5',
        status: { text: 'Wrong shelf', icon: 'cross' },
      },
      {
        title: 'Check each shelf',
        result: '6, 7, 7',
        tone: 'ink',
        status: { text: 'Load', icon: 'check' },
      },
    ],
  }),
});
