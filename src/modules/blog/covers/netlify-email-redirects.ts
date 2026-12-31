import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Which rule ran?',
  subtitle: 'One newsletter link in a local Netlify package test.',
  note: 'Fictional studio. Check the hosted site before launch.',

  body: rows({
    rows: [
      { title: 'Email rule', result: '/classes/14' },
      { title: 'Rule deleted', result: '/classes/14', tone: 'ink' },
      { title: 'Rule marked', result: '/marked/14', tone: 'saffron' },
    ],
  }),
});
