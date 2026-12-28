import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Can we cancel just one?',
  subtitle: 'A fictional bike shop schedules the whole homepage.',

  body: rows({
    rows: [
      { title: 'Cancel the sale', result: 'Edit 2 workshop pages', tone: 'saffron' },
      { title: 'Cancel the demo', result: 'No sales edits', tone: 'ink' },
    ],
    statement: 'The Saturday demo falls inside the weekend sale.',
  }),
});
