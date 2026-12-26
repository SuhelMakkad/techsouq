import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Shorten every link?',
  subtitle: 'In this example, Twilio schedules 5,000 texts a month and the app times 5,000.',
  note: 'Monthly savings before setup costs.',

  body: compare({
    panels: [
      {
        heading: 'All 10,000 links',
        lines: [{ text: '$43 saved' }, { text: 'After $75 in new fees', quiet: true }],
      },
      {
        heading: 'Twilio-scheduled only',
        tone: 'ink',
        lines: [{ text: '$59 saved' }, { text: 'No new fees', quiet: true }],
      },
    ],
  }),
});
