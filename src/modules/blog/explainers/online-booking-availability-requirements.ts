import type { Explainer, ScheduleScene } from '../utils/explainer.ts';

const bay = {
  kind: 'schedule',
  window: [540, 620],
  activity: ['Fitting', 40],
  buffer: ['Cleanup', 10],
  busy: ['Reserved', 590, 620],
  lanes: ['This visit', 'Work bay'],
} satisfies Partial<ScheduleScene>;

export default {
  title: 'Why a 40-minute bike fitting needs 50 minutes',
  posterFrame: 205,
  toolPrompt: 'Set cleanup to 0 minutes in the planner. Does 10:30 become available?',
  audio: 'online-booking-availability-requirements.mp3',
  narrationCredit: 'Narration generated with the Kokoro af_heart voice.',
  sounds: [
    {
      file: 'bicycle-bell.mp3',
      from: 0,
      volume: 0.19,
      title: 'Bicycle Bell C6.wav',
      creator: 'gis_sweden',
      source: 'https://freesound.org/people/gis_sweden/sounds/536554/',
      openverseId: 'c6e5438a-e933-46c8-9b4c-09d09d9dd851',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  scenes: [
    {
      kind: 'dial',
      chapter: 'Fitting and cleanup',
      heading: 'Why block\n50 minutes?',
      capacity: 60,
      unit: 'min',
      parts: [
        ['Bike fitting', 40],
        ['Cleanup', 10],
      ],
      cues: [
        { frames: 66, text: '[Bicycle bell]\nA bike fitting takes 40 minutes.' },
        { frames: 73, text: 'So why block 50 minutes\non the calendar?' },
        {
          frames: 96,
          action: 'add',
          text: 'The mechanic needs 10 more minutes\nto clean the bay.',
        },
      ],
    },
    {
      ...bay,
      start: 540,
      transition: { iris: [940, 318, 1040] },
      chapter: '09:00 · Exact handoff',
      heading: 'Start at 09:00',
      cues: [
        { frames: 94, text: 'Start at 09:00, and the rider\nleaves at 09:40.' },
        { frames: 55, action: 'buffer', text: 'Cleanup ends at 09:50.' },
        {
          frames: 110,
          action: 'result',
          text: 'The next booking starts right then,\nso there’s no overlap.',
        },
      ],
    },
    {
      ...bay,
      previousStart: 540,
      transition: 'cut',
      start: 555,
      chapter: '09:15 · Busy work bay',
      heading: 'Start at 09:15',
      cues: [
        { frames: 64, text: 'Move the start to 09:15.' },
        { frames: 75, action: 'busy', text: 'The next booking still starts at 09:50.' },
        { frames: 76, action: 'buffer', text: 'Now cleanup runs until 10:05.' },
        { frames: 67, action: 'result', text: 'That’s a 15-minute overlap.' },
      ],
    },
    {
      ...bay,
      start: 630,
      chapter: '10:30 · Staff break',
      window: [630, 690],
      lanes: ['This visit', 'Mechanic'],
      busy: ['Break', 675, 690],
      heading: 'Start at 10:30',
      cues: [
        { frames: 50, text: 'What about 10:30?' },
        { frames: 62, action: 'activity', text: 'The fitting ends at 11:10.' },
        { frames: 84, action: 'busy', text: 'The mechanic’s break starts at 11:15.' },
        { frames: 62, text: 'Is that enough time?' },
        { frames: 73, action: 'buffer', text: 'Cleanup runs until 11:20.' },
        { frames: 68, action: 'result', text: 'That’s 5 minutes into the break.' },
      ],
    },
    {
      kind: 'decision',
      renderer: 'article/booking-ticket',
      chapter: 'Which start works?',
      prompt: 'Which start\nworks?',
      heading: 'Offer 09:00',
      note: 'Reserve the mechanic and\nthe bay for all 50 minutes.',
      item: 'Bike fitting',
      detail: '40 min + 10 min cleanup',
      optionsLabel: ['Three possible starts', 'Available start'],
      choices: [
        { value: '09:00', available: true },
        { value: '09:15', available: false },
        { value: '10:30', available: false },
      ],
      condition: ['Required for 50 minutes', 'Mechanic and work bay'],
      confirm: ['Before confirming', 'Recheck both calendars'],
      cues: [
        { frames: 90, text: 'Which of these three starts\ncan you offer?' },
        { frames: 45, action: 'answer', text: 'Only 09:00.' },
        { frames: 112, text: 'Reserve both the mechanic and the bay\nfor all 50 minutes.' },
        {
          frames: 118,
          action: 'confirm',
          text: 'Check both calendars again\nwhen the rider confirms.',
        },
      ],
    },
  ],
} satisfies Explainer;
