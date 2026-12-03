import { compare } from '../lib/covers/compare.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Where did LEO go?',
  subtitle: 'Order #1207, SKU MUG-01.',
  note: 'Grouped by order and SKU. Both lists hold 3 mugs.',

  body: compare({
    arrow: true,
    panels: [
      {
        heading: 'Export file',
        lines: [{ text: 'AVA × 2' }, { text: 'LEO × 1' }],
      },
      {
        heading: 'Workshop queue',
        lines: [{ text: 'AVA × 3' }, { text: 'LEO × 0', quiet: true, flag: 'Missing' }],
      },
    ],
  }),
});
