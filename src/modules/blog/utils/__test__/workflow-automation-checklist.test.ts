import assert from 'node:assert/strict';
import test from 'node:test';

import story from '../../explainers/workflow-automation-checklist.ts';
import { actionFrames, chapters, FPS } from '../explainer.ts';
import {
  bookings,
  deliveries,
  existingProject,
  findLink,
  ledger,
  repeats,
} from '../workflow-automation-checklist.ts';

test('the three repeats belong to already verified jobs and never add a booking', () => {
  const first = ledger([]);
  assert.equal(deliveries.length, 15);
  assert.equal(repeats.length, 3);
  assert.equal(bookings.length, 12);
  assert.deepEqual(
    first.map((row) => row.id),
    [...new Set(deliveries)],
  );
  const verified = first.filter((row) => row.project);
  assert.equal(verified.length, 10);
  assert.ok(repeats.every((id) => verified.some((row) => row.id === id)));
  assert.deepEqual(
    first.filter((row) => !row.project),
    [
      { id: 'B-111', project: null, state: 'held' },
      { id: 'B-112', project: null, state: 'unknown' },
    ],
  );
});

test('B-112 needs one unambiguous project for this booking and customer', () => {
  const unrelated = { ...existingProject, booking: 'B-109' };
  assert.equal(findLink([unrelated, existingProject]), 'P-812');
  for (const results of [
    [],
    [unrelated],
    [{ ...existingProject, customer: 'Someone else' }],
    [{ ...existingProject, id: '' }],
    [existingProject, { ...existingProject, id: 'P-999' }],
  ]) {
    assert.equal(findLink(results), null);
    assert.equal(ledger(results).find((row) => row.id === 'B-112')?.state, 'unknown');
  }
});

test('confirmation is counted once and only B-111 can create after all three checks', () => {
  const results = [existingProject];
  const checked = { corrected: true, eligible: true, noExistingWork: true };
  const confirmed = ledger(results);
  assert.equal(confirmed.filter((row) => row.project).length, 11);
  assert.deepEqual(
    confirmed.filter((row) => row.state === 'existing'),
    [{ id: 'B-112', project: 'P-812', state: 'existing' }],
  );
  for (const key of Object.keys(checked)) {
    assert.deepEqual(ledger(results, { ...checked, [key]: false }), confirmed);
  }
  const final = ledger(results, checked);
  assert.deepEqual(
    final.filter((row) => row.state === 'new'),
    [{ id: 'B-111', project: 'P-811', state: 'new' }],
  );
  assert.deepEqual(
    final.filter((row) => row.id !== 'B-111'),
    confirmed.filter((row) => row.id !== 'B-111'),
  );
  assert.equal(final.length, 12);
  assert.equal(new Set(final.map((row) => row.project).filter(Boolean)).size, 12);
  assert.deepEqual(
    final.map((row) => row.id),
    bookings,
  );
});

test('the timed-out request pauses before the search and the recovery follows the first review', () => {
  const [request, lookup, batch, recovery] = chapters(story);
  const [unknown] = actionFrames(request.scene, 'unknown');
  assert.ok(story.posterFrame > unknown && story.posterFrame < lookup.from);
  assert.ok(lookup.from - unknown > 3 * FPS);
  assert.ok(actionFrames(lookup.scene, 'match')[0] < actionFrames(lookup.scene, 'record')[0]);
  assert.ok(actionFrames(batch.scene, 'hold')[0] < actionFrames(batch.scene, 'unknown')[0]);
  assert.deepEqual(
    recovery.scene.cues.map((cue) => cue.action),
    ['confirm', 'correct', 'eligible', 'check', 'create', 'finish'],
  );

  const [finish] = actionFrames(recovery.scene, 'finish');
  assert.ok(recovery.duration - finish >= 3 * FPS, 'Hold the verified count before the worksheet.');
});
