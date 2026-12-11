import assert from 'node:assert/strict';
import test from 'node:test';

import story, { type InboxScene } from '../../explainers/customer-file-upload-requirements.ts';
import { actionFrames, FPS } from '../explainer.ts';
import { fileAccess, projectFiles } from '../project-inbox.ts';

test('only the artwork opens in the P41 worksheet example', () => {
  assert.deepEqual(
    projectFiles.map(({ name, bytes, result }) => [name, fileAccess(bytes, result)]),
    [
      ['artwork.pdf', 'available'],
      ['brief.pdf', 'held'],
      ['logo.jpg', 'rejected'],
    ],
  );
  assert.equal(projectFiles[1].reference, 'F2');
  assert.equal(fileAccess(projectFiles[1].bytes, 'passed'), 'available');
});

test('10 MB is inclusive, but size and transfer completion alone never release a file', () => {
  assert.equal(fileAccess(0, 'passed'), 'rejected');
  assert.equal(fileAccess(10_000_001, 'passed'), 'rejected');
  assert.equal(fileAccess(10_000_000, 'unchecked'), 'locked');
  assert.equal(fileAccess(10_000_000, 'checking'), 'locked');
  assert.equal(fileAccess(10_000_000, 'timeout'), 'held');
  assert.equal(fileAccess(10_000_000, 'passed'), 'available');
});

test('only the PDFs transfer, the brief stays held and viewers get a prediction pause', () => {
  const [, artwork, brief, logo, compare] = story.scenes;
  for (const scene of [artwork, brief]) {
    const [upload] = actionFrames(scene, 'upload');
    const [received] = actionFrames(scene, 'received');
    const [result] = actionFrames(scene, 'result');
    assert.ok(upload < received && received < result);
  }
  assert.ok(actionFrames(artwork, 'open')[0] > actionFrames(artwork, 'result')[0]);
  assert.deepEqual(actionFrames<InboxScene>(brief, 'open'), []);
  assert.deepEqual(actionFrames<InboxScene>(logo, 'upload'), []);
  assert.ok(actionFrames(compare, 'answer')[0] >= 3 * FPS);
  assert.equal('toolPrompt' in story, false);
});
