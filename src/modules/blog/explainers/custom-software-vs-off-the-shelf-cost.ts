import { calculateCosts, DEFAULT_COST_OPTIONS, type CostOption } from '../utils/cost-calculator.ts';
import type { CustomScene, Explainer } from '../utils/explainer.ts';

const months = 36;
const [saas, custom] = DEFAULT_COST_OPTIONS;

function portal(option: CostOption) {
  const { name, hours, hourlyRate } = option;
  return { name, hours, hourlyRate, ...calculateCosts(option, months) };
}

const example = {
  months,
  saas: portal(saas),
  custom: portal(custom),
  reduced: portal({ ...saas, hours: 20 }),
};

type Step = 'question' | 'cash' | 'time' | 'change' | 'calculator';
type Action =
  | 'premium'
  | 'saas'
  | 'custom'
  | 'compare'
  | 'saas-hours'
  | 'custom-hours'
  | 'payroll'
  | 'reduce'
  | 'fixed'
  | 'input'
  | 'check';

export type CostScene = CustomScene<typeof example & { step: Step }, Action>;

const chart = {
  kind: 'custom',
  renderer: 'article/cost-bars',
  transition: 'cut',
} as const;

export default {
  title: 'How staff hours change the cost of building vs. buying',
  posterFrame: 241,
  audio: 'custom-software-vs-off-the-shelf-cost.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Marin voice. Original graphics by Techsouq.',
  toolPrompt:
    'Reset the calculator. Set “Staff hours / month” for the SaaS portal to 20. Which option now has the lower combined cost?',
  sounds: [
    {
      file: 'custom-software-vs-off-the-shelf-cost-music.mp3',
      from: 0,
      volume: 0.81,
      title: 'Chill Lofi Epiano Loop 80 BPM.wav',
      creator: 'holizna',
      source: 'https://freesound.org/people/holizna/sounds/629170/',
      openverseId: 'dc318916-e4a2-4902-a481-6140e7b4ea23',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'hollow-pop.mp3',
      from: 1259,
      volume: 0.069,
      title: 'UI Series: Hollow pop',
      creator: 'brandondelehoy',
      source: 'https://freesound.org/people/brandondelehoy/sounds/333428/',
      openverseId: '2485943f-8c26-4537-a7c1-048f21a8ef86',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'ui-button.mp3',
      from: 1927,
      volume: 0.15,
      title: 'UI Button Click',
      creator: 'benzix2',
      source: 'https://freesound.org/people/benzix2/sounds/467951/',
      openverseId: 'd3ab488b-dee1-4c40-89ab-67837664b616',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      ...chart,
      heading: 'Custom vs. off-the-shelf',
      chapter: 'Less overall, more cash?',
      data: { ...example, step: 'question' },
      cues: [
        { frames: 147, text: 'How can custom software cost\n$2,800 less overall,' },
        { frames: 148, action: 'premium', text: 'yet take $47,600 more in cash?' },
      ],
    },
    {
      ...chart,
      heading: 'Cash for the same reports',
      chapter: 'Cash over 36 months',
      data: { ...example, step: 'cash' },
      cues: [
        {
          frames: 134,
          text: 'Picture two portals for the same reports.\nLet’s give them 36 months.',
        },
        { frames: 104, action: 'saas', text: 'Off the shelf, you’ll spend $29,200.' },
        { frames: 100, action: 'custom', text: 'Build your own? $76,800.' },
        { frames: 124, action: 'compare', text: 'That’s $47,600 more in cash.' },
      ],
    },
    {
      ...chart,
      heading: 'Add the value of staff time',
      chapter: 'What staff time adds',
      data: { ...example, step: 'time' },
      cues: [
        { frames: 116, text: 'What’s an hour of staff time worth?\nLet’s say $40 an hour.' },
        {
          frames: 101,
          action: 'saas-hours',
          text: 'The off-the-shelf portal takes\n40 hours a month.',
        },
        { frames: 64, action: 'custom-hours', text: 'The custom one? Just five.' },
        {
          frames: 128,
          action: 'saas',
          text: 'Count those hours, and off the shelf\ncomes to $86,800.',
        },
        { frames: 79, action: 'custom', text: 'Custom comes to $84,000.' },
        {
          frames: 139,
          action: 'compare',
          text: 'There’s the twist.\nCustom’s $2,800 less overall.',
        },
        {
          frames: 111,
          action: 'payroll',
          text: 'Of course, freeing up time doesn’t\nautomatically cut payroll.',
        },
      ],
    },
    {
      ...chart,
      heading: 'What if it takes 20 hours?',
      chapter: 'Change one assumption',
      data: { ...example, step: 'change' },
      cues: [
        { frames: 139, text: 'What if the off-the-shelf work\nonly takes 20 hours a month?' },
        { frames: 85, action: 'reduce', text: 'That total drops to $58,000.' },
        { frames: 72, text: 'Custom stays at $84,000.' },
        { frames: 64, action: 'fixed', text: 'And neither cash figure moved.' },
      ],
    },
    {
      ...chart,
      heading: 'Choose “Reset example”',
      chapter: 'Try the calculator',
      data: { ...example, step: 'calculator' },
      cues: [
        { frames: 68, text: 'Try it. Reset the calculator.' },
        {
          frames: 101,
          action: 'input',
          text: 'For the SaaS portal, change staff hours\nper month to 20.',
        },
        { frames: 107, action: 'check', text: 'Which option costs less overall now?' },
      ],
    },
  ] satisfies [CostScene, ...CostScene[]],
} satisfies Explainer;
