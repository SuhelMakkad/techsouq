import assert from 'node:assert/strict';
import test from 'node:test';

import story from '../../explainers/hubspot-company-merge-renewals.ts';
import { lookupRenewals } from '../renewal-lookup.ts';

const { rows } = story.scenes[0].data;

test('only Canal Lift matches until the primary ID is preserved', () => {
  const fresh = lookupRenewals(rows, 'new');
  const preserved = lookupRenewals(rows, 'primary');

  assert.equal(fresh.count, 1);
  assert.deepEqual(
    fresh.results.map((row) => row.company?.id),
    [undefined, undefined, '404'],
  );

  assert.equal(preserved.count, 2);
  assert.deepEqual(
    preserved.results.map((row) => row.company?.id),
    ['101', undefined, '404'],
  );
});

test('the verified map keeps both Harbor renewals separate and leaves Canal alone', () => {
  const { results, count } = lookupRenewals(rows, 'verified');

  assert.equal(count, 3);
  assert.deepEqual(
    results.map(({ renewal, company }) => [renewal, company?.customer, company?.id]),
    [
      ['R-17', 'Harbor Lift', '303'],
      ['R-22', 'Harbor Lift', '303'],
      ['R-31', 'Canal Lift', '404'],
    ],
  );
});

test('three successful lookups can still give R-22 to the wrong customer', () => {
  const { results, count } = lookupRenewals(rows, 'wrong');
  const { expected, other } = story.scenes[4].data;
  const wrong = results.filter((row) => row.company?.customer !== row.customer);

  assert.equal(count, 3);
  assert.deepEqual(
    wrong.map((row) => row.renewal),
    ['R-22'],
  );

  assert.equal(wrong[0].renewal, expected.renewal);
  assert.equal(wrong[0].lookup, other.approved);
  assert.equal(expected.approved, '303');
});
