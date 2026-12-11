import assert from 'node:assert/strict';
import test from 'node:test';

import story from '../../explainers/stripe-payment-link-project-deposits.ts';
import { matchDeposit } from '../project-deposit.ts';

const [shared, twice, replay] = story.scenes;
const {
  jobs,
  payments: [paid],
} = replay.data;

test('one or two successful shared-link payments leave both jobs on hold', () => {
  assert.equal(shared.data.payments.length, 1);
  assert.equal(twice.data.payments.length, 2);
  assert.equal(new Set(twice.data.payments.map(({ id }) => id)).size, 2);
  for (const { data } of [shared, twice]) {
    for (const payment of data.payments) {
      assert.ok(payment.succeeded);
      assert.equal(matchDeposit(data.jobs, payment), undefined);
    }
  }
});

test('the saved invoice releases only J-105, even with a second unassigned payment', () => {
  const {
    payments: [extra],
  } = shared.data;
  assert.equal(paid.invoice, 'INV-105');
  assert.equal(jobs[1].id, 'J-105');
  assert.deepEqual(matchDeposit(jobs, paid), { job: jobs[1], canStart: true });
  assert.equal(matchDeposit(jobs, extra), undefined);
  assert.equal(matchDeposit([jobs[0]], extra), undefined);
});

test('even a matching payment cannot start an inactive job', () => {
  const inactive = { ...jobs[1], active: false };
  assert.deepEqual(matchDeposit([jobs[0], inactive], paid), { job: inactive, canStart: false });
});

test('the individual payment must succeed and match one saved invoice and its terms', () => {
  for (const change of [
    { succeeded: false },
    { amount: 499 },
    { currency: 'CAD' },
    { customer: 'Another customer' },
    { invoice: 'INV-999' },
  ]) {
    assert.equal(matchDeposit(jobs, { ...paid, ...change }), undefined);
  }
  assert.equal(matchDeposit([{ ...jobs[0], invoice: paid.invoice }, jobs[1]], paid), undefined);
  assert.equal(matchDeposit(jobs, { ...paid, id: 'J-104' })?.job.id, 'J-105');
});
