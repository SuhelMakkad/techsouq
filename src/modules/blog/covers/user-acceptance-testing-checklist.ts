import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Ready for real work?',
  subtitle: 'Turn business expectations into evidence.',

  body: flow({
    steps: [
      { title: 'Business rule' },
      { title: 'Test scenario' },
      { title: 'Observed result', tone: 'ink' },
      { title: 'Release decision' },
    ],
    drops: [{ at: 2, text: 'Failed or blocked? Fix and retest.', returns: true }],
  }),
});
