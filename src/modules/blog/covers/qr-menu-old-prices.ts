import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Can we fix the menu?',
  subtitle: 'Local café example in Chrome and Firefox.',
  note: 'The old lunch page now points to today’s menu.',

  body: rows({
    rows: [
      {
        title: 'Only redirect reused',
        result: 'Lunch page requested',
        status: { text: '$8 to $9', tone: 'white' },
        tone: 'ink',
      },
      {
        title: 'Both reused',
        result: 'No menu request',
        status: { text: 'Still $8', tone: 'white' },
        tone: 'saffron',
      },
    ],
  }),
});
