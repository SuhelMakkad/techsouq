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
  posterFrame: 138,
  audio: 'website-redesign-seo-checklist.mp3',
  narrationCredit:
    'AI narration generated with OpenAI GPT-Realtime 2.1 Mini using the Cedar voice. Original illustrations by Techsouq. The studio and its URLs are fictional.',
  toolPrompt:
    'Clear the Move destination and press “Check my map”. Restore /website-design and check again.',
  sounds: [
    {
      file: 'website-redesign-seo-checklist-music.mp3',
      from: 0,
      volume: 0.93,
      title: 'rhodes progression.wav',
      creator: 'scruzmusic',
      source: 'https://freesound.org/people/scruzmusic/sounds/502937/',
      openverseId: 'e5291e19-a329-4f85-9844-fe00023be65b',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'ui-button.mp3',
      from: 157,
      volume: 0.19,
      title: 'UI Button Click',
      creator: 'benzix2',
      source: 'https://freesound.org/people/benzix2/sounds/467951/',
      openverseId: 'd3ab488b-dee1-4c40-89ab-67837664b616',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      file: 'soft-button-click.mp3',
      from: 1423,
      volume: 0.35,
      title: 'Soft UI Button Click',
      creator: 'Jummit',
      source: 'https://freesound.org/people/Jummit/sounds/528561/',
      openverseId: 'aa763a9d-65bd-4f53-b1ad-a38a4dc1e475',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      ...map,
      chapter: 'An old bookmark',
      heading: 'Where should\nfive old links\nland?',
      data: { step: 'bookmark', routes },
      cues: [
        { frames: 62, text: 'Your redesign’s live.' },
        {
          frames: 84,
          action: 'hover',
          text: 'I’ve still got my old bookmark\nfor your web design service.',
        },
        { frames: 56, action: 'click', text: 'Let’s see where it takes me.' },
      ],
    } satisfies RouteScene,
    {
      ...map,
      chapter: 'Move or keep?',
      heading: 'The new site',
      data: { step: 'service', routes },
      cues: [
        {
          frames: 109,
          action: 'move',
          text: 'One permanent redirect, and I’m right\non the new website design page.',
        },
        {
          frames: 115,
          action: 'keep',
          text: 'Services hasn’t moved.\nSame address, a 200 response.',
        },
      ],
    } satisfies RouteScene,
    {
      ...map,
      chapter: 'Two links, one page',
      heading: 'The new site',
      data: { step: 'strategy', routes },
      cues: [
        { frames: 59, action: 'audit', text: 'What about my website audit link?' },
        {
          frames: 101,
          action: 'checks',
          text: 'The new strategy page lists\nthe checks in an audit.',
        },
        { frames: 58, action: 'review', text: 'Conversion review lands here too.' },
        {
          frames: 120,
          action: 'section',
          text: 'That works! There’s a whole section\non where shoppers drop out.',
        },
      ],
    } satisfies RouteScene,
    {
      ...map,
      chapter: 'The old workshop',
      heading: 'The new site',
      data: { step: 'workshop', routes },
      cues: [
        {
          frames: 126,
          action: 'workshop',
          text: 'Now, the old workshop is gone.\nThere’s no useful replacement.',
        },
        { frames: 98, action: 'home', text: 'Would you send me to the homepage?' },
        { frames: 62, action: 'reject', text: 'I’d still be looking for that workshop.' },
        { frames: 74, action: 'remove', text: 'Better to return a real 404.' },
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
        { frames: 84, text: 'Keep, move, merge, remove.' },
        { frames: 46, action: 'plan', text: 'Check your map in the planner.' },
        { frames: 82, action: 'limits', text: 'It can’t test live pages\nor guarantee rankings.' },
        { frames: 71, action: 'clear', text: 'Try clearing the destination\nin the Move row.' },
        { frames: 41, action: 'check', text: 'Press “Check my map”.' },
        { frames: 67, action: 'error', text: 'See the missing path error?' },
        { frames: 66, action: 'restore', text: 'Put /website-design back,' },
        { frames: 76, action: 'recheck', text: 'and check again.' },
      ],
    } satisfies PlannerScene,
  ],
} satisfies Explainer;
