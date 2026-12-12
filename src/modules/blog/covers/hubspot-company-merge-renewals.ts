import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Where did renewals go?',
  subtitle: 'A fictional HubSpot company merge with a new ID.',

  body: compare({
    arrow: true,
    panels: [
      {
        heading: 'Stored IDs',
        icon: 'cross',
        lines: [{ text: '1 of 3 renewals' }, { text: 'matched' }],
      },
      {
        heading: 'Verified ID map',
        icon: 'check',
        tone: 'ink',
        lines: [{ text: '3 of 3 renewals' }, { text: 'matched' }],
      },
    ],
  }),
});
