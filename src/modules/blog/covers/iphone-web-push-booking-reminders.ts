import { bars } from '../lib/covers/bars.ts';
import { cover } from '../lib/covers/frame.ts';

// Each bar is the customers targeted via web push in one batch.
export default cover({
  title: 'Can push meet the target?',
  subtitle: 'Fictional batches of 100 iPhone customers. 50 must confirm.',

  body: bars({
    marker: { value: 50, text: 'Target: 50' },
    legend: [
      { text: 'Confirmed in time', tone: 'brand' },
      { text: 'No confirmation', tone: 'soft' },
    ],
    rows: [
      {
        title: 'Too few targeted',
        detail: '48 targeted',
        segments: [
          { value: 40, label: '40 confirmed' },
          { value: 8, tone: 'soft' },
        ],
      },
      {
        title: 'Too few confirmed',
        detail: '60 targeted',
        segments: [
          { value: 47, label: '47 confirmed' },
          { value: 13, tone: 'soft' },
        ],
      },
      {
        title: 'Target met',
        detail: '60 targeted',
        segments: [
          { value: 52, label: '52 confirmed' },
          { value: 8, tone: 'soft' },
        ],
      },
    ],
  }),
});
