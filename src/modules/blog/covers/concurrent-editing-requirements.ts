import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Two edits. One record.',
  subtitle: 'Both people open v7. Only one saves it first.',
  note: 'Fictional draft quote Q17. No quote was sent.',

  body: flow({
    steps: [
      { title: 'Alex saves v8', detail: '15 × USD 50' },
      { title: 'Sam’s v7 save is blocked', detail: 'v8 is unchanged', tone: 'ink' },
      { title: 'Sam reviews, then saves v9', detail: '15 × USD 45' },
    ],
    statement: 'Reject the stale save. Preserve the person’s edits.',
  }),
});
