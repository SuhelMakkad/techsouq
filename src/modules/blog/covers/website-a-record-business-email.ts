import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Will email survive the move?',
  subtitle: 'Same MX and SPF records. Only the website address changes.',
  note: 'Fictional records for example.com, tested on a local DNS server.',

  body: compare({
    arrow: true,
    panels: [
      {
        heading: 'Before the edit',
        icon: 'check',
        lines: [{ text: 'Mail to mail server' }, { text: 'SPF pass' }],
      },
      {
        heading: 'Website A changed',
        icon: 'cross',
        tone: 'ink',
        lines: [{ text: 'Mail to web server' }, { text: 'SPF fail' }],
      },
    ],
  }),
});
