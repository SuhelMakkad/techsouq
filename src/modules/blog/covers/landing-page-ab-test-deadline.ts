import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Does Monday include Sunday?',
  subtitle: 'Two Monday sales reports for a fictional two-week landing page test.',
  note: 'Expected visitors with seven days of follow-up on each page.',

  body: rows({
    rows: [
      {
        title: 'Through Saturday',
        result: '1,040 per page',
        status: { text: 'Incomplete', icon: 'cross' },
        tone: 'saffron',
      },
      {
        title: 'Through Sunday',
        result: '1,120 per page',
        status: { text: 'Complete', icon: 'check' },
        tone: 'ink',
      },
    ],
  }),
});
