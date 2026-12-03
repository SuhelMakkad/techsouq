import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Agree the accessibility brief.',
  subtitle: 'Scope the work. Test the journeys. Record the fixes.',
  note: 'An agreed process, with evidence at each step.',

  body: flow({
    steps: [
      { title: 'Scope', detail: 'Pages and journeys' },
      { title: 'Test', detail: 'Checks and evidence', tone: 'ink' },
      { title: 'Fix and retest', detail: 'Owners and dates' },
    ],
    back: { from: 2, to: 1, text: 'Issues remain? Repeat.' },
  }),
});
