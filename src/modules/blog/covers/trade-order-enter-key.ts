import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'What did Enter send?',
  subtitle: 'Local desktop test with an extra Place order button.',
  note: 'Enter in Cases with page scripts off. We waited 800 ms.',

  body: rows({
    rows: [
      { title: 'Hidden', result: 'Order 12 cases', tone: 'saffron' },
      { title: 'Hidden and disabled', result: 'Nothing' },
      { title: 'Copy removed', result: 'Update to 12 cases', tone: 'ink' },
    ],
  }),
});
