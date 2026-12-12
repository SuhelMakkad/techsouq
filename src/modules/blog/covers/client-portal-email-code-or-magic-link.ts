import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Code or link?',
  subtitle: 'A client reads email on a phone and works on a laptop.',
  note: 'Fictional client portal.',

  body: compare({
    panels: [
      { heading: 'Email code', lines: [{ text: 'Enter on laptop' }], tone: 'ink' },
      { heading: 'Magic link', lines: [{ text: 'Test the route' }], tone: 'saffron' },
    ],
  }),
});
