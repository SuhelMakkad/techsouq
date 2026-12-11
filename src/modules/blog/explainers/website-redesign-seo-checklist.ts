import type { CustomScene, Explainer } from '../utils/explainer.ts';
import {
  intendedDestination,
  intendedStatus,
  sampleRedirectRows,
  validateRedirectRows,
} from '../utils/redirect-planner.ts';

// Start with the visitor's bookmark. Keep this order as the new pages fill in.
const routes = [1, 0, 2, 3, 4].map((index) => {
  const row = sampleRedirectRows[index];
  return {
    source: row.source,
    action: row.action,
    status: intendedStatus(row.action),
    destination: intendedDestination(row),
  };
});

const missing = sampleRedirectRows.map((row) =>
  row.action === 'move' ? { ...row, destination: '' } : row,
);
const [issue] = validateRedirectRows(missing);

export type RouteScene = CustomScene<
  { step: 'bookmark' | 'service' | 'strategy' | 'workshop'; routes: typeof routes },
  | 'hover'
  | 'click'
  | 'move'
  | 'keep'
  | 'audit'
  | 'checks'
  | 'review'
  | 'section'
  | 'workshop'
  | 'home'
  | 'reject'
  | 'remove'
>;

export type PlannerScene = CustomScene<
  { row: number; source: string; destination: string; error: string; count: number },
  'plan' | 'limits' | 'clear' | 'check' | 'error' | 'restore' | 'recheck'
>;

const map = {
  kind: 'custom',
  renderer: 'article/route-map',
  transition: 'cut',
} as const;

export default {
  title: 'Where should five old links land?',
  posterFrame: 139,
  audio: 'website-redesign-seo-checklist.mp3',
  narrationCredit:
    'AI narration generated with OpenAI’s Marin voice. Original illustrations by Techsouq. The studio and its URLs are fictional.',
  toolPrompt:
    'Clear the Move destination and press “Check my map”. Restore /website-design and check again.',
  scenes: [
    {
      ...map,
      chapter: 'An old bookmark',
      heading: 'Where should\nfive old links\nland?',
      data: { step: 'bookmark', routes },
      cues: [
        { frames: 54, text: 'Your redesign is live.' },
        {
          frames: 102,
          action: 'hover',
          text: 'Where does an old link to your\nweb design service take me?',
        },
        { frames: 50, action: 'click', text: 'I click my bookmark.' },
      ],
    } satisfies RouteScene,
    {
      ...map,
      chapter: 'Move or keep?',
      heading: 'The new site',
      data: { step: 'service', routes },
      cues: [
        {
          frames: 135,
          action: 'move',
          text: 'One permanent redirect takes me straight\nto the new website design page.',
        },
        {
          frames: 125,
          action: 'keep',
          text: 'The services page keeps its address.\nIt returns a 200.',
        },
      ],
    } satisfies RouteScene,
    {
      ...map,
      chapter: 'Two links, one page',
      heading: 'The new site',
      data: { step: 'strategy', routes },
      cues: [
        { frames: 64, action: 'audit', text: 'Now I try the website audit link.' },
        {
          frames: 88,
          action: 'checks',
          text: 'The new strategy page lists\nthe checks in an audit.',
        },
        {
          frames: 93,
          action: 'review',
          text: 'The conversion review link\nlands on that same page.',
        },
        {
          frames: 130,
          action: 'section',
          text: 'The merge works because a second section\ncovers where shoppers drop out.',
        },
      ],
    } satisfies RouteScene,
    {
      ...map,
      chapter: 'The old workshop',
      heading: 'The new site',
      data: { step: 'workshop', routes },
      cues: [
        { frames: 85, action: 'workshop', text: 'The old workshop has\nno useful replacement.' },
        { frames: 97, action: 'home', text: 'Would you send me to the homepage?' },
        { frames: 63, action: 'reject', text: 'I’d still be looking for the workshop.' },
        { frames: 80, action: 'remove', text: 'Return a real 404 instead.' },
      ],
    } satisfies RouteScene,
    {
      kind: 'custom',
      renderer: 'article/map-check',
      chapter: 'Try the planner',
      heading: 'Check your plan',
      data: {
        row: issue.rowIndex + 1,
        source: routes[0].source,
        destination: routes[0].destination,
        error: issue.message,
        count: sampleRedirectRows.length,
      },
      cues: [
        { frames: 90, text: 'Keep. Move. Merge. Remove.' },
        { frames: 46, action: 'plan', text: 'The planner checks your map.' },
        { frames: 96, action: 'limits', text: 'It can’t test live pages\nor guarantee rankings.' },
        { frames: 66, action: 'clear', text: 'Clear the Move row’s destination.' },
        { frames: 47, action: 'check', text: 'Press “Check my map”.' },
        { frames: 61, action: 'error', text: 'See the missing path error?' },
        { frames: 65, action: 'restore', text: 'Restore /website-design' },
        { frames: 76, action: 'recheck', text: 'and check again.' },
      ],
    } satisfies PlannerScene,
  ],
} satisfies Explainer;
