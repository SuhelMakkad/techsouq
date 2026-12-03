import { cover } from '../lib/covers/frame.ts';
import { compare } from '../lib/covers/compare.ts';

export default cover({
  title: 'A load is not a save.',
  subtitle: 'Two runs of a local Google Forms iframe test.',
  note: 'The load counter reported one provisional lead in each case.',

  body: compare({
    panels: [
      {
        heading: 'Successful save',
        icon: 'check',
        lines: [{ text: '2 iframe loads' }, { text: '1 saved response' }],
      },
      {
        heading: 'Failed save',
        icon: 'cross',
        tone: 'ink',
        lines: [{ text: '2 iframe loads' }, { text: '0 saved responses' }],
      },
    ],
  }),
});
