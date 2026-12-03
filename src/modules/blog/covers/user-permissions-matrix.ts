import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Who can do what?',
  subtitle: 'Example: an active technician on an assigned job.',
  note: 'Each decision checks the person, the record, the fields and the action.',

  body: rows({
    rows: [
      { title: 'Read work details', status: { text: 'Allowed', icon: 'check' } },
      { title: 'Read billing fields', status: { text: 'Denied', icon: 'cross' }, tone: 'glass' },
      { title: 'Export jobs', status: { text: 'Denied', icon: 'cross' }, tone: 'glass' },
    ],
  }),
});
