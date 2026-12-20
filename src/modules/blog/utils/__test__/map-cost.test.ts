import assert from 'node:assert/strict';
import test from 'node:test';

import { compareMapCosts, mapFields } from '../map-cost.ts';

const example = {
  direct: '20000',
  images: '60000',
  later: '4000',
  otherDynamic: '0',
  otherStatic: '0',
};

const compare = (changes: Partial<typeof example> = {}) =>
  compareMapCosts({ ...example, ...changes });

test('three previews cost more even at zero opens, one preview and a button cost less', () => {
  assert.deepEqual(compare(), { immediate: 70000, previews: 100000, opened: 0, difference: 30000 });
  assert.deepEqual(compare({ later: '0' }), compare());

  assert.equal(compare({ images: '20000' }).difference, -50000);
  assert.equal(compare({ images: '0' }).difference, -70000);
  assert.equal(compare({ images: '20000', later: '20000' }).difference, 20000);
});

test('image break-even changes when opens exceed the remaining allowance', () => {
  assert.equal(compare({ images: '45000', later: '10000' }).difference, 0);
  assert.equal(compare({ images: '38000', later: '12000' }).difference, 0);

  assert.equal(compare({ images: '44999' }).difference, -2);
  assert.equal(compare({ images: '45001' }).difference, 2);
  assert.equal(compare({ direct: '10001', images: '10003' }).difference, -1);
});

test('other projects can reverse the ranking twice without changing visitor counts', () => {
  const otherDynamic = '10000';

  assert.deepEqual(compare({ otherDynamic }), {
    immediate: 140000,
    previews: 100000,
    opened: 28000,
    difference: -12000,
  });

  assert.equal(compare({ otherDynamic, images: '20000' }).difference, -92000);
  assert.equal(compare({ otherDynamic, otherStatic: '10000' }).difference, 8000);
  assert.equal(compare({ otherDynamic: '15000', otherStatic: '12000' }).difference, 8000);
});

test('the first tier applies independently to each layout and each service', () => {
  const same = compare({ direct: '0', images: '0', later: '0' });
  assert.deepEqual(same, { immediate: 0, previews: 0, opened: 0, difference: 0 });

  assert.equal(compare({ direct: '100000', later: '100000', images: '100000' }).difference, 180000);
  assert.equal(compare({ otherDynamic: '80001' }).field, 'direct');
  assert.equal(compare({ later: '90001', otherDynamic: '10000' }).field, 'later');

  assert.equal(compare({ otherStatic: '40001' }).field, 'images');
});

test('each count must be written as whole decimal digits, including explicit zeros', () => {
  for (const { key } of mapFields) {
    for (const raw of [
      '',
      '  ',
      '-1',
      '0.5',
      '1e4',
      '1,000',
      '100001',
      'NaN',
      'Infinity',
      '9'.repeat(400),
    ]) {
      assert.equal(compare({ [key]: raw }).field, key);
    }
  }
});
