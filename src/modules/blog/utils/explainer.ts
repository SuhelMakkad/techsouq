export const FPS = 30;

export interface Cue<Action extends string = string> {
  text: string;
  frames: number;
  /** Trigger the matching animation on the first frame of this spoken line. */
  action?: Action;
}

export type RendererName = `shared/${string}` | `article/${string}`;

interface Chapter<Action extends string> {
  /** Pick a different presentation while keeping this scene's data and cue checks. */
  renderer?: RendererName;
  transition?: 'rise' | 'cut' | { iris: [cx: number, cy: number, radius: number] };
  heading: string;
  chapter?: string;
  cues: [Cue<Action>, ...Cue<Action>[]];
}

export interface DialScene extends Chapter<'add'> {
  kind: 'dial';
  capacity: number;
  unit: string;
  parts: [name: string, value: number][];
}

export interface ScheduleScene extends Chapter<'activity' | 'buffer' | 'busy' | 'result'> {
  kind: 'schedule';
  window: [number, number];
  start: number;
  previousStart?: number;
  activity: [name: string, minutes: number];
  buffer: [name: string, minutes: number];
  busy: [name: string, start: number, end: number];
  lanes: [string, string];
}

export interface DecisionScene extends Chapter<'answer' | 'confirm'> {
  kind: 'decision';
  prompt: string;
  note: string;
  item: string;
  detail: string;
  optionsLabel: [candidates: string, result: string];
  choices: { value: string; available: boolean }[];
  condition: [label: string, value: string];
  confirm: [label: string, value: string];
}

type SceneValue = string | number | boolean | null | SceneValue[] | { [key: string]: SceneValue };

/** A new visual can have its own data and cue vocabulary. Only plain data travels to Astro. */
export interface CustomScene<
  Data extends Record<string, SceneValue> = Record<string, SceneValue>,
  Action extends string = string,
> extends Chapter<Action> {
  kind: 'custom';
  renderer: RendererName;
  data: Data;
}

export type Scene = DialScene | ScheduleScene | DecisionScene | CustomScene;

export interface Explainer {
  title: string;
  posterFrame: number;
  /** Reserve space for native controls below a diagram on narrow screens. */
  reserveControls?: boolean;
  audio?: string;
  narrationCredit?: string;
  toolPrompt?: string;
  sounds?: {
    file: string;
    from: number;
    volume: number;
    title: string;
    creator: string;
    source: string;
    openverseId?: string;
    license: string;
    licenseUrl: string;
  }[];
  scenes: [Scene, ...Scene[]];
}

export function sceneFrames(scene: Scene): number {
  return scene.cues.reduce((total, cue) => total + cue.frames, 0);
}

export function totalFrames(story: Explainer): number {
  return story.scenes.reduce((total, scene) => total + sceneFrames(scene), 0);
}

export function chapters(story: Explainer) {
  let from = 0;
  return story.scenes.map((scene) => {
    const chapter = { scene, from, duration: sceneFrames(scene) };
    from += chapter.duration;
    return chapter;
  });
}

export function actionFrames<S extends Scene>(
  scene: S,
  action: NonNullable<S['cues'][number]['action']>,
) {
  let frame = 0;
  const starts: number[] = [];
  for (const cue of scene.cues) {
    if (cue.action === action) starts.push(frame);
    frame += cue.frames;
  }
  return starts;
}

export function videoTime(seconds: number): string {
  const rounded = Math.round(seconds);
  return `${Math.floor(rounded / 60)}:${String(rounded % 60).padStart(2, '0')}`;
}

function timestamp(frame: number): string {
  return new Date(Math.round((frame * 1000) / FPS)).toISOString().slice(11, 23);
}

export function captions(story: Explainer): string {
  let frame = 0;
  const blocks = story.scenes.flatMap((scene) =>
    scene.cues.map((cue) => {
      if (!cue.text.trim() || !Number.isSafeInteger(cue.frames) || cue.frames < 1) {
        throw new Error('Each caption needs text and a positive whole number of frames.');
      }
      const lines = cue.text.split('\n');
      if (
        lines.length > 2 ||
        lines.some((line) => !line.trim() || line.length > 42 || line.includes('\r'))
      ) {
        throw new Error(`Use one or two caption lines of up to 42 characters each: ${cue.text}`);
      }

      const start = frame;
      frame += cue.frames;
      const text = cue.text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');

      return `${timestamp(start)} --> ${timestamp(frame)}\n${text}`;
    }),
  );

  return ['WEBVTT', ...blocks].join('\n\n') + '\n';
}

export function validateStory(story: Explainer) {
  if (
    !Number.isSafeInteger(story.posterFrame) ||
    story.posterFrame < 0 ||
    story.posterFrame >= totalFrames(story)
  ) {
    throw new Error('Choose a poster frame within the film.');
  }
  for (const [index, scene] of story.scenes.entries()) {
    const fail = (message: string) => {
      throw new Error(`${scene.heading}: ${message}`);
    };

    if (scene.kind === 'custom') {
      if (
        !scene.renderer ||
        !scene.data ||
        Array.isArray(scene.data) ||
        typeof scene.data !== 'object'
      ) {
        fail('A custom scene needs a renderer and a data object.');
      }
      // Custom renderers can animate the same action on several cues.
      continue;
    }
    if (scene.kind !== 'dial') {
      const actions = scene.cues.map(({ action }) => action).filter(Boolean);
      if (new Set(actions).size !== actions.length) fail('Use each action only once.');
    }
    if (scene.kind === 'dial') {
      const sum = scene.parts.reduce((total, [, value]) => total + value, 0);
      if (
        !scene.parts.length ||
        scene.parts.length > 3 ||
        scene.parts.some(([, value]) => value <= 0) ||
        sum > scene.capacity
      ) {
        fail('Check the dial values and capacity.');
      }
      if (actionFrames(scene, 'add').length !== scene.parts.length - 1) {
        fail('Mark each additional part with an add cue.');
      }
    } else if (scene.kind === 'schedule') {
      const [min, max] = scene.window;
      const [, busyStart, busyEnd] = scene.busy;
      const release = scene.start + scene.activity[1] + scene.buffer[1];
      if (
        scene.start < min ||
        release > max ||
        scene.activity[1] <= 0 ||
        scene.buffer[1] <= 0 ||
        busyStart < min ||
        busyEnd > max ||
        busyStart >= busyEnd
      ) {
        fail('Keep the visit, cleanup and busy block inside the time window.');
      }
      const previous = story.scenes[index - 1];
      if (
        scene.previousStart !== undefined &&
        (previous?.kind !== 'schedule' ||
          previous.start !== scene.previousStart ||
          (['window', 'activity', 'buffer', 'busy', 'lanes'] as const).some((key) =>
            previous[key].some((value, i) => value !== scene[key][i]),
          ))
      ) {
        fail('A moving visit must continue the preceding schedule with only its start changed.');
      }
      const [buffer] = actionFrames(scene, 'buffer');
      const [result] = actionFrames(scene, 'result');
      const [activity = 0] = actionFrames(scene, 'activity');
      const [busy = 0] = actionFrames(scene, 'busy');
      if (!(buffer > activity && result > buffer && result > busy)) {
        fail('Reveal the activity, buffer and busy block before the result.');
      }
    } else if (scene.kind === 'decision') {
      const [answer] = actionFrames(scene, 'answer');
      const [confirm] = actionFrames(scene, 'confirm');
      if (
        scene.choices.length > 3 ||
        !(confirm > answer) ||
        !scene.choices.some(({ available }) => available)
      ) {
        fail('Show an available choice, then confirm it after the answer.');
      }
    } else {
      fail('Unknown scene kind. Use a custom scene for a new visual.');
    }
  }
}
