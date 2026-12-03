import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Can your business recover?',
  subtitle: 'Agree two targets before choosing backups.',
  note: 'Agree the targets. Restore the data. Test a real workflow.',

  body: flow({
    steps: [
      { title: 'RPO', detail: 'How much work could be missing?' },
      { title: 'Outage', detail: 'Work stops', tone: 'saffron' },
      { title: 'RTO', detail: 'How long until work resumes?', tone: 'ink' },
    ],
  }),
});
