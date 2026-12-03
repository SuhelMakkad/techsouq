import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Preview before you save.',
  subtitle: 'Agree what a CSV import will change.',
  note: 'A preview does not save records.',

  body: flow({
    steps: [
      { title: 'Upload', detail: 'Read the file' },
      { title: 'Preview', detail: 'Check the changes', tone: 'ink' },
      { title: 'Confirm', detail: 'Authorize the save' },
    ],
    drops: [
      { at: 1, text: 'Fix rows, preview again', returns: true },
      { at: 2, text: 'Saved, with a row report', tone: 'glass' },
    ],
  }),
});
