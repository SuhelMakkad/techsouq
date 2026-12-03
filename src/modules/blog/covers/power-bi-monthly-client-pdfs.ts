import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Does the list still fit?',
  subtitle: '540 clients. One row for each client and inbox.',
  note: 'Fictional maintenance company.',

  body: flow({
    steps: [
      { figure: '960', title: 'Starting list', detail: '420 clients with two inboxes' },
      { figure: '1,000', title: 'At the limit', detail: '40 backup contacts added' },
      {
        figure: '1,020',
        title: '20 rows over',
        detail: '20 more contacts added',
        tone: 'saffron',
      },
    ],
    statement: 'One subscription sends to at most 1,000 rows.',
  }),
});
