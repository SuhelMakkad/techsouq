import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Did we keep both promises?',
  subtitle: 'First replies on time in two fictional runs.',

  body: compare({
    panels: [
      {
        heading: 'Run 1',
        lines: [{ text: 'Sent Monday · 2 of 2' }, { text: 'Due Monday · 2 of 2' }],
      },
      {
        heading: 'Run 2',
        tone: 'ink',
        lines: [{ text: 'Sent Monday · 2 of 2' }, { text: 'Due Monday · 1 of 2' }],
      },
    ],
  }),
});
