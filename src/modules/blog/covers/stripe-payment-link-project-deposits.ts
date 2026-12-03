import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Which job was paid?',
  subtitle: 'Same customer. Two jobs. One USD 500 deposit.',

  body: rows({
    rows: [
      {
        title: 'Shared link',
        detail: 'USD 500 paid',
        result: 'J-104 or J-105',
        status: { text: 'Hold both', tone: 'saffron' },
      },
      {
        title: 'Invoice per job',
        detail: 'USD 500 paid, INV-105',
        result: 'J-105',
        status: { text: 'Start', tone: 'ink' },
      },
    ],
  }),
});
