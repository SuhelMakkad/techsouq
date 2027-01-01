import type { Explainer } from '../utils/explainer.ts';

const renderer = 'article/van-lists';

export default {
  title: 'How spare dispatch calls change a $25 quote',
  posterFrame: 710,
  audio: 'dispatch-route-matrix-cost.mp3',
  narrationCredit: 'AI narration by Marin using OpenAI GPT-Realtime 2.1 Mini.',

  scenes: [
    {
      kind: 'custom',
      renderer,
      heading: 'Paired lists',
      data: { view: 'paired' },
      cues: [
        { frames: 143, text: 'Four vans. Four pickups.\nWe need eight travel times.' },
        {
          frames: 105,
          action: 'group',
          text: 'The first two vans share a list.\nSo do the last two.',
        },
        { frames: 103, action: 'total', text: 'Two calls to Google\nreturn exactly eight routes.' },
      ],
    },
    {
      kind: 'custom',
      renderer,
      transition: 'cut',
      heading: 'Mixed lists',
      data: { view: 'mixed' },
      cues: [
        { frames: 113, action: 'swap', text: 'Now swap two jobs.\nStill eight times to find.' },
        { frames: 111, action: 'guess', text: 'How many routes come back\nin these two calls?' },
        { frames: 77, action: 'expand', text: 'Six up here, and six down here.' },
        {
          frames: 100,
          action: 'total',
          text: 'Google counts all twelve,\neven the four we throw away.',
        },
        { frames: 82, action: 'split', text: 'One call per van gets us back to eight.' },
        { frames: 90, action: 'price', text: 'Here, that saves two cents\nper mixed refresh.' },
      ],
    },
    {
      kind: 'custom',
      renderer,
      heading: 'The monthly quote',
      data: { view: 'quote' },
      cues: [
        {
          frames: 125,
          text: 'At fifteen hundred mixed refreshes,\nthat looks like thirty dollars.',
        },
        { frames: 79, action: 'offer', text: 'Worth a twenty-five dollar upgrade?' },
        { frames: 78, action: 'spare', text: 'Wait. We have a thousand spare calls.' },
        {
          frames: 144,
          action: 'divide',
          text: 'At two extra calls per refresh,\nthat covers five hundred mixed refreshes.',
        },
        {
          frames: 108,
          action: 'keep',
          text: 'Only twenty dollars left to save.\nKeep the current plan.',
        },
      ],
    },
    {
      kind: 'custom',
      renderer,
      transition: 'cut',
      heading: 'A busier mix',
      data: { view: 'busier' },
      cues: [
        { frames: 77, action: 'more', text: 'Try two thousand mixed refreshes instead.' },
        {
          frames: 160,
          action: 'buy',
          text: 'After spare calls, we save thirty dollars.\nThe upgrade wins by five.',
        },
      ],
    },
  ],
} satisfies Explainer;
