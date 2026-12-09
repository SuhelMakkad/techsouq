import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Can one warehouse ship it?',
  subtitle: 'Fictional order for three gift kits.',

  body: compare({
    panels: [
      { heading: 'Both warehouses', lines: [{ text: '4 kits pooled' }] },
      { heading: 'One warehouse', lines: [{ text: '2 kits max' }], tone: 'ink' },
    ],
  }),
});
