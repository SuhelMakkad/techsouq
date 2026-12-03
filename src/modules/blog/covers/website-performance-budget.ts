import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Set limits before you build.',
  subtitle: 'Three separate checks for your website brief.',
  note: 'A byte limit is not a speed prediction.',

  body: rows({
    rows: [
      { icon: 'person', title: 'Real visits', detail: 'Measure user experience' },
      { icon: 'test', title: 'Repeatable tests', detail: 'Compare the same setup' },
      { icon: 'stack', title: 'Asset limits', detail: 'Cap what the page loads' },
    ],
  }),
});
