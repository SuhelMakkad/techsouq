import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Reconstruct a decision.',
  subtitle: 'Keep the history behind the current status.',
  note: 'Agree the evidence before you build.',

  body: flow({
    steps: [
      { title: 'Requested', detail: 'The record begins' },
      { title: 'Approved', detail: 'The reason stays' },
      { title: 'Reopened', detail: 'Earlier steps remain', tone: 'ink' },
    ],
    under: 'Who · What · When · Outcome',
  }),
});
