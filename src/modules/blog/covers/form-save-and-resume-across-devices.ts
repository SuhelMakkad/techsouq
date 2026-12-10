import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Who can reopen the draft?',
  subtitle: 'Expected results with email verification.',
  note: 'The second recipient has access only to a different inbox.',

  body: compare({
    panels: [
      { heading: 'Applicant', lines: [{ text: 'Answers restored' }], tone: 'ink' },
      { heading: 'Second recipient', lines: [{ text: 'Draft stays closed' }] },
    ],
  }),
});
