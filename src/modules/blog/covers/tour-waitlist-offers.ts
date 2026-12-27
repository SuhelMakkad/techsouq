import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Who gets the seats?',
  subtitle: 'On this tour, family A needs three seats. Couples B and C need two each.',
  note: 'Illustrative waitlist. Offer the most seats, then break ties in joining order.',

  body: rows({
    rows: [
      { title: '2 seats', result: 'Couple B' },
      { title: '3 seats', result: 'Family A', tone: 'ink' },
      { title: '4 seats', result: 'Couples B and C' },
    ],
  }),
});
