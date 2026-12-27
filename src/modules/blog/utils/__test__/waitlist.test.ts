import assert from 'node:assert/strict';
import test from 'node:test';

import { planWaitlist, waitlistFields } from '../waitlist.ts';

test('the tour example changes its whole-party choice twice', () => {
  const [groups, totals] = waitlistFields;
  const result = planWaitlist({ groups: groups.value, totals: totals.value });

  assert.deepEqual(result.cases, [
    { total: 2, groups: ['B'], used: 2 },
    { total: 3, groups: ['A'], used: 3 },
    { total: 4, groups: ['B', 'C'], used: 4 },
  ]);
  assert.deepEqual(result.common, []);
  assert.match(result.verdict!, /Wait for review/);
});

test('a pair that cancels together rules out three and makes an early offer possible', () => {
  const result = planWaitlist({ groups: '3, 2, 2', totals: '2, 4' });
  assert.deepEqual(result.common, ['B']);

  assert.match(result.report!, /now to B\./);
  assert.match(result.report!, /4 available · B \+ C · 4 offered/);
  assert.doesNotMatch(result.report!, /3 available/);
});

test('break ties at the first differing party, even when a later group would fit on its own', () => {
  const result = planWaitlist({ groups: '1, 2, 3, 2', totals: '3,5' });

  assert.deepEqual(result.cases, [
    { total: 3, groups: ['A', 'B'], used: 3 },
    { total: 5, groups: ['A', 'B', 'D'], used: 5 },
  ]);
  assert.deepEqual(result.common, ['A', 'B']);
});

test('offer only the common subset, including when the final plan must leave a seat empty', () => {
  const result = planWaitlist({ groups: '4,3,2', totals: '5,6,8' });

  assert.deepEqual(result.cases, [
    { total: 5, groups: ['B', 'C'], used: 5 },
    { total: 6, groups: ['A', 'C'], used: 6 },
    { total: 8, groups: ['A', 'B'], used: 7 },
  ]);
  assert.deepEqual(result.common, []);
  assert.deepEqual(planWaitlist({ groups: '4,3,2', totals: '5,6' }).common, ['C']);
});

test('zero seats and parties larger than the opening never produce a partial offer', () => {
  const result = planWaitlist({ groups: '99', totals: '0,98,99' });

  assert.deepEqual(result.cases, [
    { total: 0, groups: [], used: 0 },
    { total: 98, groups: [], used: 0 },
    { total: 99, groups: ['A'], used: 99 },
  ]);
  assert.deepEqual(result.common, []);
});

test('accept eight separate parties and ten distinct totals', () => {
  const result = planWaitlist({ groups: '1,1,1,1,1,1,1,1', totals: '8,9,10,11,12,13,14,15,16,99' });

  assert.deepEqual(result.common, [...'ABCDEFGH']);
  assert.equal(result.cases?.length, 10);
});

test('reject missing, malformed, repeated, decreasing and out-of-range inputs', () => {
  for (const value of [
    '',
    ' ',
    '1,',
    ',2',
    '1,,3',
    '-1',
    '2.5',
    '1e1',
    '100',
    'Infinity',
    'NaN',
    '<b>',
  ]) {
    assert.equal(planWaitlist({ groups: value, totals: '2' }).field, 'groups');
    assert.equal(planWaitlist({ groups: '2', totals: value }).field, 'totals');
  }

  for (const groups of ['0', '1,0', '1,1,1,1,1,1,1,1,1']) {
    assert.equal(planWaitlist({ groups, totals: '2' }).field, 'groups');
  }

  for (const totals of ['2,2', '3,2', '1,2,3,4,5,6,7,8,9,10,11']) {
    assert.equal(planWaitlist({ groups: '1', totals }).field, 'totals');
  }
});
