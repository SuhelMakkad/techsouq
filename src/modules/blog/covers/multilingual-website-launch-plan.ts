import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Translate the whole\nenquiry journey.',

  body: flow({
    steps: [
      { icon: 'page', title: 'Service page' },
      { icon: 'form', title: 'Enquiry form' },
      { icon: 'check', title: 'Confirmation', tone: 'ink' },
    ],
    under: 'French at every step',
  }),
});
