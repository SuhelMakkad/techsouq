import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Will the wheels show?',
  subtitle: 'A fictional 360 px banner needs 90 px of photo below the bike.',

  body: rows({
    rows: [
      { title: 'Square photo area', result: '60 px below' },
      { title: 'Bike fills width', result: '72 px below', tone: 'saffron' },
      { title: 'Headline below photo', result: 'Both wheels clear', tone: 'ink' },
    ],
  }),
});
