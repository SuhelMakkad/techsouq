import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Did booking get faster?',
  subtitle: 'Fictional mobile LCP at the 75th percentile.',

  body: compare({
    panels: [
      {
        heading: 'Faster',
        lines: [{ text: 'Origin' }, { text: '4.4 s to 2.2 s' }],
      },
      {
        heading: 'Slower',
        tone: 'saffron',
        lines: [{ text: 'Booking page' }, { text: '4.4 s to 4.8 s' }],
      },
    ],
  }),
});
