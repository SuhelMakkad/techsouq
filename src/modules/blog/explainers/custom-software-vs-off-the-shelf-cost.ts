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
  posterFrame: 209,
  audio: 'custom-software-vs-off-the-shelf-cost.mp3',
  narrationCredit:
    'AI narration generated with OpenAI’s Marin voice. Original graphics by Techsouq.',
  toolPrompt:
    'Reset the calculator. Set “Staff hours / month” for the SaaS portal to 20. Which option now has the lower combined cost?',
  scenes: [
    {
      ...chart,
      heading: 'Custom vs. off-the-shelf',
      chapter: 'Less overall, more cash?',
      data: { ...example, step: 'question' },
      cues: [
        { frames: 126, text: 'Can custom software cost\n$2,800 less overall' },
        { frames: 115, action: 'premium', text: 'and still need $47,600 more cash?' },
      ],
    },
    {
      ...chart,
      heading: 'Cash for the same reports',
      chapter: 'Cash over 36 months',
      data: { ...example, step: 'cash' },
      cues: [
        { frames: 127, text: 'Imagine two portals for the same reports.\nCompare 36 months.' },
        { frames: 119, action: 'saas', text: 'Off the shelf, you spend\n$29,200 in cash.' },
        { frames: 84, action: 'custom', text: 'Custom takes $76,800.' },
        { frames: 103, action: 'compare', text: 'That’s an extra $47,600.' },
      ],
    },
    {
      ...chart,
      heading: 'Add the value of staff time',
      chapter: 'What staff time adds',
      data: { ...example, step: 'time' },
      cues: [
        { frames: 86, text: 'Now value staff time at $40 an hour.' },
        {
          frames: 84,
          action: 'saas-hours',
          text: 'The off-the-shelf portal takes\n40 hours a month.',
        },
        { frames: 54, action: 'custom-hours', text: 'Custom takes just 5.' },
        {
          frames: 151,
          action: 'saas',
          text: 'Including staff time, the off-the-shelf\ntotal is $86,800.',
        },
        { frames: 74, action: 'custom', text: 'Custom costs $84,000.' },
        { frames: 99, action: 'compare', text: 'So custom costs $2,800 less overall.' },
        {
          frames: 98,
          action: 'payroll',
          text: 'Freeing up time doesn’t\nautomatically cut payroll.',
        },
      ],
    },
    {
      ...chart,
      heading: 'What if it takes 20 hours?',
      chapter: 'Change one assumption',
      data: { ...example, step: 'change' },
      cues: [
        { frames: 123, text: 'What if the off-the-shelf work takes\njust 20 hours a month?' },
        { frames: 81, action: 'reduce', text: 'Its total drops to $58,000.' },
        { frames: 71, text: 'Custom stays at $84,000.' },
        { frames: 63, action: 'fixed', text: 'Both cash amounts stay the same.' },
      ],
    },
    {
      ...chart,
      heading: 'Choose “Reset example”',
      chapter: 'Try the calculator',
      data: { ...example, step: 'calculator' },
      cues: [
        { frames: 61, text: 'Try it. Reset the calculator.' },
        {
          frames: 98,
          action: 'input',
          text: 'Set “Staff hours / month” to 20\nfor the SaaS portal.',
        },
        { frames: 91, action: 'check', text: 'Which option has the lower combined cost?' },
      ],
    },
  ] satisfies [CostScene, ...CostScene[]],
} satisfies Explainer;
