import assert from 'node:assert/strict';
import test from 'node:test';

import story, { type PassScene } from '../../explainers/appsheet-user-pass-budget.ts';
import { busyMonth, combinedPasses, separatePasses } from '../appsheet-user-pass-budget.ts';
import { actionFrames } from '../explainer.ts';

test('the busy month keeps 10 other passes and counts each shared account once in one app', () => {
  assert.deepEqual(busyMonth, { intake: 90, status: 40, other: 10, pool: 120 });
  assert.equal(separatePasses, 140);
  assert.deepEqual([0, 15, 20, 40].map(combinedPasses), [140, 125, 120, 100]);
  assert.equal(combinedPasses(19), busyMonth.pool + 1);
  assert.equal(combinedPasses(20), busyMonth.pool);
  for (const impossible of [-1, 15.5, 41, NaN]) {
    assert.throws(() => combinedPasses(impossible), RangeError);
  }
});

test('the prediction holds at 125 before five more matches bring the total to 120', () => {
  const comparisons: PassScene[] = story.scenes.filter(({ data }) => data.view === 'combined');
  assert.deepEqual(
    comparisons.map(({ data }) => data.view === 'combined' && [data.from, data.to]),
    [
      [0, 40],
      [40, 15],
      [15, 20],
    ],
  );
  assert.equal(comparisons[1].cues.at(-1)?.action, 'predict');
  assert.deepEqual(actionFrames(comparisons[2], 'move'), [0]);
});
