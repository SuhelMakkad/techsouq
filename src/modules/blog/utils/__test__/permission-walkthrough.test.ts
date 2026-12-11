import assert from 'node:assert/strict';
import test from 'node:test';

import story from '../../explainers/user-permissions-matrix.ts';
import { actionFrames, sceneFrames } from '../explainer.ts';
import { checkExamplePermission, DEFAULT_PERMISSION_EXAMPLE } from '../permission-explorer.ts';
import { jobFrame, type JobScene } from '../permission-walkthrough.ts';

const [preview, open, closed, unassigned, returnVisit] = story.scenes;

function lastFrame(scene: JobScene) {
  return jobFrame(scene, sceneFrames(scene) - 1);
}

test('the card matches the worked jobs and never exposes a denied work note', () => {
  const cases = [
    [preview, 'J103', true, false],
    [open, 'J101', true, true],
    [closed, 'J103', true, false],
    [unassigned, 'J102', false, false],
    [returnVisit, 'J101', false, false],
  ] as const;
  for (const [scene, id, read, edit] of cases) {
    assert.equal(scene.data.job, id);
    const end = lastFrame(scene);
    assert.deepEqual([end.read, end.edit, end.billing, end.exportJobs], [read, edit, false, false]);
    for (let frame = 0; frame < sceneFrames(scene); frame++) {
      const state = jobFrame(scene, frame);
      assert.equal(Boolean(state.details), state.read === true);
      assert.notEqual(state.billing, true);
      assert.notEqual(state.exportJobs, true);
      if (state.assignment === 'unassigned') {
        assert.notEqual(state.read, true);
        assert.notEqual(state.edit, true);
      }
    }
  }
});

test('predictions hold back only the pending results before revealing the answer', () => {
  const [denyEdit] = actionFrames(closed, 'deny-edit');
  const before = jobFrame(closed, denyEdit - 1);
  assert.equal(before.step, 'predict-edit');
  assert.equal(before.edit, undefined);
  assert.equal(before.read, true);
  assert.equal(jobFrame(closed, denyEdit).edit, false);
  const [denyRead] = actionFrames(unassigned, 'deny-read');
  assert.equal(jobFrame(unassigned, denyRead - 1).read, undefined);
  assert.equal(jobFrame(unassigned, denyRead).read, false);
});

test('J101 retains the edited note until the assignment is removed from the open job', () => {
  const [write] = actionFrames(open, 'write');
  assert.equal(jobFrame(open, write - 1).details?.note, 'Check valve');
  assert.equal(lastFrame(open).details?.note, 'Valve tested');
  assert.deepEqual(jobFrame(returnVisit, 0).details, lastFrame(open).details);
  const [recheck] = actionFrames(returnVisit, 'recheck');
  const removed = jobFrame(returnVisit, recheck - 1);
  assert.equal(removed.assignment, 'unassigned');
  assert.equal(removed.jobStatus, 'open');
  assert.equal(removed.details, undefined);
  const next = jobFrame(returnVisit, recheck);
  assert.deepEqual([next.read, next.edit], [false, false]);
});

test('the linked experiment changes status, then action, keeping the same active assignment', () => {
  const edit = { ...DEFAULT_PERMISSION_EXAMPLE, action: 'edit-notes' };
  const close = { ...edit, jobStatus: 'closed' };
  const read = { ...close, action: 'view-work' };
  assert.deepEqual(
    [edit, close, read].map((input) => checkExamplePermission(input).allowed),
    [true, false, true],
  );
  assert.match(story.toolPrompt, /Edit work notes.*Close.*View work details/);
});
