import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import test from 'node:test';

import { checkSceneFiles } from '../../../../../tools/explainers/scene-files.ts';
import booking from '../../explainers/online-booking-availability-requirements.ts';
import {
  BOOKING_SLOT_EXAMPLE,
  calculateBookingSlots,
  formatBookingTime,
} from '../booking-slot-planner.ts';
import {
  actionFrames,
  captions,
  chapters,
  FPS,
  totalFrames,
  validateStory,
  videoTime,
  type Explainer,
} from '../explainer.ts';

test('every article storyboard has source audio, playback files and up-to-date captions', async () => {
  const stories = new URL('../../explainers/', import.meta.url);
  const root = new URL('../../../../../', import.meta.url);

  for (const name of readdirSync(stories).filter((file) => file.endsWith('.ts'))) {
    const slug = name.slice(0, -3);
    const { default: story }: { default: Explainer } = await import(new URL(name, stories).href);
    const output = new URL(`public/videos/blog/${slug}/`, root);

    validateStory(story);
    checkSceneFiles(slug, story);
    const articleExists = ['md', 'mdx'].some((ext) =>
      existsSync(new URL(`src/content/blog/${slug}.${ext}`, root)),
    );
    assert.ok(articleExists, `No article matches ${slug}`);

    assert.ok(
      story.audio && story.narrationCredit?.trim(),
      `Missing narration or credit for ${slug}`,
    );

    const audio = new URL('tools/explainers/public/', root);
    const frames = totalFrames(story);
    assert.ok(statSync(new URL(story.audio, audio)).size > 0);

    for (const sound of story.sounds ?? []) {
      const track = `${slug} / ${sound.file}`;
      assert.ok(statSync(new URL(sound.file, audio)).size > 0, track);

      assert.ok(Number.isInteger(sound.from) && sound.from >= 0 && sound.from < frames, track);
      assert.ok(sound.volume > 0 && sound.volume <= 1, track);

      assert.ok(sound.title.trim() && sound.creator.trim() && sound.license.trim(), track);
      assert.match(
        sound.openverseId ?? '',
        /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i,
        track,
      );
      assert.ok(
        [sound.source, sound.licenseUrl].every((url) => new URL(url).protocol === 'https:'),
        track,
      );
    }

    for (const file of ['explainer.mp4', 'poster.jpg']) {
      assert.ok(statSync(new URL(file, output)).size > 0, `Render ${file} for ${slug}`);
    }
    assert.equal(readFileSync(new URL('captions.vtt', output), 'utf8'), captions(story));
  }
});

test('the booking video and planner agree on each start and the cleanup experiment', () => {
  const visits = booking.scenes.filter((scene) => scene.kind === 'schedule');
  const decision = booking.scenes.find((scene) => scene.kind === 'decision');
  assert.ok(decision);
  const slots = calculateBookingSlots(BOOKING_SLOT_EXAMPLE);

  assert.deepEqual(
    decision.choices,
    visits.map(({ start }) => ({
      value: formatBookingTime(start),
      available: slots.some((slot) => slot.start === start),
    })),
  );

  const conflicts = visits.map(({ start, activity, buffer, busy }) => {
    const release = start + activity[1] + buffer[1];
    return Math.max(0, Math.min(release, busy[2]) - Math.max(start, busy[1]));
  });
  assert.deepEqual(conflicts, [0, 15, 5]);
  const withoutCleanup = calculateBookingSlots({ ...BOOKING_SLOT_EXAMPLE, cleanup: '0' });
  assert.deepEqual(
    withoutCleanup
      .filter(({ start }) => !slots.some((slot) => slot.start === start))
      .map(({ start }) => formatBookingTime(start)),
    ['10:30', '11:45'],
  );
});

test('scene cuts, chapter jumps and animation cues stay on the caption timeline', () => {
  const cuts = chapters(booking);
  assert.deepEqual(
    cuts.map(({ from }) => from),
    [0, 260, 509, 808, 1182],
  );
  const last = cuts.at(-1)!;
  assert.equal(last.from + last.duration, totalFrames(booking));
  assert.equal(videoTime(totalFrames(booking) / FPS), '0:52');
  assert.equal(videoTime(59.9), '1:00');
  const [buffer] = actionFrames(cuts[3].scene, 'buffer');
  assert.equal((cuts[3].from + buffer) / FPS, 34 + 29 / 30);
  assert.match(
    captions(booking),
    /00:00:34\.967 --> 00:00:37\.433\nWait\. Cleanup takes us to 11:20\./,
  );
});

test('captions preserve deliberate breaks, escape markup and reject unreadable cues', () => {
  const story: Explainer = structuredClone(booking);
  const cue = story.scenes[0].cues[0];
  cue.text = 'A & B\n<test> -->';
  assert.ok(captions(story).includes('A &amp; B\n&lt;test&gt; --&gt;'));
  for (const text of [' ', 'a\n\nb', 'a\nb\nc', 'x'.repeat(43)]) {
    cue.text = text;
    assert.throws(() => captions(story), /caption/);
  }
  cue.text = 'Test';
  cue.frames = 1.5;
  assert.throws(() => captions(story), /frames/);
});

test('preflight rejects invalid poster, shifted axes, missing reveals and impossible timing', () => {
  const story = structuredClone(booking);
  assert.throws(() => validateStory({ ...story, posterFrame: totalFrames(story) }), /poster/);
  story.scenes[2].window = [540, 650];
  assert.throws(() => validateStory(story), /preceding schedule/);
  story.scenes[2].window = [540, 620];
  story.scenes[3].cues.reverse();
  assert.throws(() => validateStory(story), /before the result/);
  story.scenes[3].cues.reverse();
  story.scenes[0].cues.pop();
  assert.throws(() => validateStory(story), /add cue/);
});
