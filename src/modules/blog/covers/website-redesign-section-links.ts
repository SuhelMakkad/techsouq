import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Where did it land?',
  subtitle: 'The old Service area link in a local Chrome replay.',
  note: 'Fictional website.',

  body: rows({
    rows: [
      { title: 'Forced #pricing', result: 'Pricing' },
      { title: 'Sticky header', result: 'Heading hidden', tone: 'saffron' },
      { title: 'Both IDs and offset', result: 'Service area', tone: 'ink' },
    ],
  }),
});
