import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Count enquiries that matter.',
  subtitle: 'Connect the form to the business outcome.',
  note: 'Illustrative counts, not a forecast.',

  body: flow({
    steps: [
      { figure: '25', title: 'Enquiries', detail: 'After exclusions' },
      { figure: '10', title: 'Qualified', detail: 'Meet agreed criteria' },
      { figure: '4', title: 'Won', detail: 'Outcome confirmed', tone: 'ink' },
    ],
    statement: 'One cohort. One review date.',
  }),
});
