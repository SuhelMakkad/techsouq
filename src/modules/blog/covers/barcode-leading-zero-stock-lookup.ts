import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Which item did we receive?',
  subtitle: 'A simulated delivery of one soap and one dish.',

  body: compare({
    panels: [
      {
        heading: 'Exact digits',
        icon: 'cross',
        lines: [{ text: '0 soap' }, { text: '2 dishes' }],
      },
      {
        heading: 'Format and digits',
        icon: 'check',
        tone: 'ink',
        lines: [{ text: '1 soap' }, { text: '1 dish' }],
      },
    ],
  }),
});
