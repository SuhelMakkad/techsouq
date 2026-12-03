import { cover } from '../lib/covers/frame.ts';
import { flow } from '../lib/covers/flow.ts';

export default cover({
  title: 'Prove your data arrived.',
  subtitle: 'Three checks before you switch systems.',
  note: 'Equal totals can still hide missing records, wrong values and broken links.',

  body: flow({
    steps: [
      { title: 'Count', detail: 'Expected records' },
      { title: 'Match', detail: 'IDs, fields and links', tone: 'ink' },
      { title: 'Use', detail: 'A real workflow' },
    ],
    back: { from: 2, to: 0, text: 'A check fails? Hold, fix and recheck.' },
  }),
});
