import assert from 'node:assert/strict';
import test from 'node:test';

import story from '../../explainers/concurrent-editing-requirements.ts';
import { actionFrames, chapters, FPS } from '../explainer.ts';
import { draftTotal, q17, trySave } from '../quote-review.ts';

test('Q17 rejects the old form, preserves the price, and saves only after review', () => {
  const { opened, first, blocked, reviewed, confirmed, attempts } = q17;
  assert.deepEqual(opened, { version: 7, units: 12, price: 50 });
  assert.equal(draftTotal(opened), 600);
  assert.deepEqual(first.saved, { version: 8, units: 15, price: 50 });
  assert.deepEqual(
    attempts.map((attempt) => attempt.accepted),
    [true, false, true],
  );
  assert.equal(blocked.saved, first.saved);
  assert.equal(draftTotal(blocked.saved), 750);
  assert.deepEqual(blocked.pending, { version: 7, units: 12, price: 45 });
  assert.deepEqual(reviewed, { version: 8, units: 15, price: 45 });
  assert.deepEqual(confirmed.saved, { version: 9, units: 15, price: 45 });
  assert.equal(draftTotal(confirmed.saved), 675);
});

test('the hypothetical whole-form overwrite compares draft totals, outside the three saves', () => {
  assert.deepEqual(q17.mistake, { units: 12, price: 45 });
  assert.equal(draftTotal(q17.mistake), 540);
  assert.equal(q17.difference, 135);
});

test('an intervening save also blocks the reviewed form', () => {
  const newer = trySave(q17.first.saved, { ...q17.first.saved, units: 17 }).saved;
  const retry = trySave(newer, q17.reviewed);
  assert.deepEqual(retry, { accepted: false, saved: newer, pending: q17.reviewed });
});

test('the prediction holds before the hypothetical, and confirmation precedes v9', () => {
  const [, , prediction, risk, review] = chapters(story);
  assert.ok(risk.from - prediction.from - actionFrames(prediction.scene, 'predict')[0] >= 4 * FPS);
  const order = ['block', 'unchanged', 'review', 'keep', 'confirm', 'last-save'];
  assert.deepEqual(review.scene.cues.map((cue) => cue.action).filter(Boolean), order);

  const [saved] = actionFrames(review.scene, 'last-save');
  assert.ok(review.duration - saved >= 3 * FPS, 'Hold the reviewed total before comparing drafts.');
});
