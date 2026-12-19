import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Who can sign first?',
  subtitle: 'Fictional shop. Lee is away. Two different people must approve.',

  body: compare({
    panels: [
      {
        heading: 'Sam first',
        icon: 'cross',
        lines: [{ text: 'Shop · Sam' }, { text: 'Finance · Nobody left' }],
      },
      {
        heading: 'Jo first',
        icon: 'check',
        tone: 'ink',
        lines: [{ text: 'Shop · Jo' }, { text: 'Finance · Sam' }],
      },
    ],
  }),
});
