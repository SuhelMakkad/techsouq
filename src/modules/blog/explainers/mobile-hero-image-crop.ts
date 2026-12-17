import type { CustomScene, Explainer } from '../utils/explainer.ts';

export type Clearance = CustomScene<
  { view: 'square' | 'zoom' | 'separate' },
  'lift' | 'gap' | 'overlay' | 'wide' | 'lost' | 'below' | 'brief'
>;

const banner = {
  kind: 'custom',
  renderer: 'article/clearance',
  transition: 'cut',
} as const;

export default {
  title: 'Can another crop keep the wheels clear of the headline?',
  posterFrame: 142,
  audio: 'mobile-hero-image-crop.mp3',
  narrationCredit:
    'Narration generated with OpenAI GPT-Realtime 2.1 Mini using the AI voice Marin. The bike shop is fictional.',

  scenes: [
    {
      ...banner,
      heading: 'Can a new crop\nshow both wheels?',
      chapter: 'The square banner',
      data: { view: 'square' },

      cues: [
        { frames: 109, text: 'Would you pay for another crop\nof this bike photo?' },
        { frames: 101, text: 'On a phone, the headline covers\nthe bottom of each wheel.' },
        { frames: 44, action: 'lift', text: 'Lift it away.' },
        { frames: 115, text: 'In this example, the bike\nis 300 pixels wide.' },
        { frames: 86, action: 'gap', text: 'That leaves 60 pixels of road below it.' },
        { frames: 61, action: 'overlay', text: 'The headline needs 90.' },
        { frames: 89, text: 'It hides the bottom 30 pixels\nof each wheel.' },
      ],
    } satisfies Clearance,
    {
      ...banner,
      heading: 'What if we\nzoom in?',
      chapter: 'A taller photo',
      data: { view: 'zoom' },

      cues: [
        { frames: 102, text: 'What if we make the photo taller?' },
        { frames: 90, action: 'wide', text: 'At the full banner width of 360 pixels,' },
        { frames: 78, text: 'we get just 72 pixels of road.' },
        { frames: 42, text: 'To get 90,' },
        { frames: 119, action: 'lost', text: 'the bike would have to be\n450 pixels wide.' },
        { frames: 82, text: 'Now we’ve cut off both ends.' },
      ],
    } satisfies Clearance,
    {
      ...banner,
      heading: 'Keep the photo.',
      chapter: 'Where to put the headline',
      data: { view: 'separate' },

      cues: [
        { frames: 22, text: 'Keep the photo.' },
        { frames: 86, action: 'below', text: 'Put the headline below it.' },
        { frames: 79, action: 'brief', text: 'If all 90 pixels have to stay\non the photo,' },
        { frames: 65, text: 'ask for a different shot.' },
        { frames: 49, text: 'At 300 pixels wide,' },
        { frames: 121, text: 'the bike needs at least 90 pixels\nof road underneath.' },
      ],
    } satisfies Clearance,
  ],
} satisfies Explainer;
