import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'When is a file ready?',
  subtitle: 'Three selected files. Three different outcomes.',
  note: 'Fictional project P41. The limit is 10 MB per file.',

  body: flow({
    arrows: false,
    steps: [
      { figure: '8 MB', title: 'Available', detail: 'artwork.pdf, received and checked' },
      {
        figure: '2 MB',
        title: 'Check delayed',
        detail: 'brief.pdf, held inaccessible',
        tone: 'saffron',
      },
      { figure: '12 MB', title: 'Too large', detail: 'logo.jpg, over the limit', tone: 'ink' },
    ],
    statement: '2 files received. 1 file available.',
  }),
});
