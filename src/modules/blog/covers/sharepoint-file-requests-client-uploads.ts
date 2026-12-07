import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Can this file go to print?',
  subtitle: 'Fictional order P41.',

  body: flow({
    steps: [
      { title: 'File received' },
      { title: 'Copy confirmed', tone: 'ink' },
      { title: 'Release to print' },
    ],
  }),
});
