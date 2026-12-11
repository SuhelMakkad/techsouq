import assert from 'node:assert/strict';
import test from 'node:test';

import story from '../../explainers/custom-software-vs-off-the-shelf-cost.ts';
import { calculateCosts, DEFAULT_COST_OPTIONS } from '../cost-calculator.ts';
import { actionFrames, captions } from '../explainer.ts';

test('the explainer compares both calculator defaults over the same 36 months', () => {
  const { months, saas, custom } = story.scenes[2].data;
  assert.equal(months, 36);
  for (const [index, shown] of [saas, custom].entries()) {
    const option = DEFAULT_COST_OPTIONS[index];
    const { name, hours, hourlyRate } = option;
    assert.deepEqual(shown, { name, hours, hourlyRate, ...calculateCosts(option, months) });
  }

  assert.equal(custom.cash - saas.cash, 47600);
  assert.equal(saas.combined - custom.combined, 2800);
  assert.match(captions(story), /\$2,800 less overall/);
});

test('changing only SaaS hours reverses the combined ranking and keeps both cash amounts', () => {
  const change = story.scenes[3];
  const { months, reduced, saas, custom } = change.data;
  assert.deepEqual(saas, story.scenes[2].data.saas);
  assert.deepEqual(custom, story.scenes[2].data.custom);
  assert.equal(saas.hours, 40);
  assert.equal(reduced.hours, 20);
  const updated = calculateCosts({ ...DEFAULT_COST_OPTIONS[0], hours: 20 }, months);
  assert.deepEqual(reduced, { ...saas, hours: 20, ...updated });
  assert.equal(reduced.capacity, 28800);
  assert.equal(reduced.combined, 58000);
  assert.equal(custom.combined, 84000);
  assert.equal(custom.combined - reduced.combined, 26000);
  assert.equal(reduced.cash, saas.cash);
  assert.equal(custom.cash - reduced.cash, 47600);

  assert.ok(actionFrames(change, 'reduce')[0] > 0);
  assert.match(story.toolPrompt, /“Staff hours \/ month” for the SaaS portal to 20/);
});
