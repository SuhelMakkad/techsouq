import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Does it need a third board?',
  subtitle: 'A shrinks as B grows. Six rails take 3,800 mm including saw cuts.',
  note: 'Fictional job. Minimum counts for 2,000 mm boards.',

  body: rows({
    rows: [
      { title: 'B at 1,200 mm', result: 'Old grouping', status: { text: '2 boards' } },
      {
        title: 'B at 1,201–1,299 mm',
        result: 'Extra board',
        tone: 'ink',
        status: { text: '3 boards', tone: 'saffron' },
      },
      { title: 'B at 1,300 mm', result: 'New grouping', status: { text: '2 boards' } },
    ],
  }),
});
