import type { CustomScene, Explainer } from '../utils/explainer.ts';

type Cue = 'visits' | 'free' | 'rate' | 'cost' | 'count' | 'opens' | 'included' | 'combine';

export type LocatorScene = CustomScene<{ layout: 'direct' | 'three' | 'shared' }, Cue>;

const locator = {
  kind: 'custom',
  renderer: 'article/map-previews',
  transition: 'cut',
} as const;

export default {
  title: 'What do the map previews cost before anyone taps?',
  posterFrame: 85,
  audio: 'store-locator-map-cost.mp3',
  narrationCredit:
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Marin. The retailer is fictional.',
  toolPrompt: 'Change static image requests from 60,000 to 20,000 and recalculate.',

  scenes: [
    {
      ...locator,
      data: { layout: 'direct' },
      chapter: 'The interactive map',
      heading: 'Three previews or one map?',

      cues: [
        { frames: 117, text: 'Could three small maps cost more\nthan one interactive map,' },
        { frames: 71, text: 'even if nobody taps?' },
        {
          frames: 97,
          action: 'visits',
          text: 'Take twenty thousand visits a month\nat Google’s global rates.',
        },
        { frames: 68, action: 'free', text: 'Both map allowances are unused.' },
        { frames: 70, action: 'count', text: 'Show one interactive map per visit.' },
        { frames: 53, action: 'included', text: 'Ten thousand loads are free.' },
        { frames: 50, action: 'rate', text: 'At seven dollars per thousand,' },
        { frames: 96, action: 'cost', text: 'the rest cost seventy dollars.' },
      ],
    } satisfies LocatorScene,
    {
      ...locator,
      data: { layout: 'three' },
      chapter: 'A preview per shop',
      heading: 'Three previews per visit',

      cues: [
        { frames: 69, text: 'Now give each shop its own preview.' },
        {
          frames: 93,
          action: 'count',
          text: 'Three images per visit\nmake sixty thousand requests.',
        },
        { frames: 63, action: 'free', text: 'Take off ten thousand free images.' },
        { frames: 47, action: 'rate', text: 'At two dollars per thousand,' },
        { frames: 106, action: 'cost', text: 'that’s a hundred dollars\nbefore anyone taps.' },
        {
          frames: 88,
          action: 'opens',
          text: 'Suppose four thousand visits\nopen the interactive map',
        },
        { frames: 56, text: 'with either preview design.' },
        { frames: 43, action: 'included', text: 'Those opens are free.' },
      ],
    } satisfies LocatorScene,
    {
      ...locator,
      data: { layout: 'shared' },
      chapter: 'One shared preview',
      heading: 'One preview for all three?',

      cues: [
        { frames: 130, text: 'What if all three pins\nfit on one preview?' },
        { frames: 65, action: 'combine', text: 'Change the image count\nto twenty thousand.' },
        {
          frames: 135,
          action: 'cost',
          text: 'The locator’s map loads now cost\ntwenty dollars that month.',
        },
      ],
    } satisfies LocatorScene,
  ],
} satisfies Explainer;
