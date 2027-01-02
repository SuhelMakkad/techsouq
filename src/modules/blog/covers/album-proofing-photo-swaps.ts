import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Which photo opens the album?',
  subtitle: 'All three spreads change.',
  note: 'Illustrative wedding album.',

  body: compare({
    panels: [
      {
        heading: 'Design A',
        lines: [{ text: 'Pier' }, { text: 'Boat' }, { text: 'Moon' }],
      },
      {
        heading: 'Design B',
        tone: 'ink',
        lines: [{ text: 'Boat' }, { text: 'Moon' }, { text: 'Pier' }],
      },
    ],
    arrow: true,
  }),
});
