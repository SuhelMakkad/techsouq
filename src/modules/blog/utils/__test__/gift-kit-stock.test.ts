import assert from 'node:assert/strict';
import test from 'node:test';

import { kitCount, kitStock, order, pooled } from '../gift-kit-stock.ts';

test('the pooled estimate is four, but neither eligible warehouse can fill three', () => {
  const { east, west } = kitStock(1, 'before');
  assert.deepEqual(east, { cups: 5, sleeves: 3 });
  assert.deepEqual(west, { cups: 4, sleeves: 2 });
  assert.deepEqual(pooled, { cups: 9, sleeves: 5 });
  assert.equal(kitCount(pooled), 4);
  assert.deepEqual([kitCount(east), kitCount(west)], [2, 2]);
  assert.deepEqual([order.cups - east.cups, order.sleeves - east.sleeves], [1, 0]);
  assert.equal(kitCount({ cups: 6, sleeves: 2 }), 2);
  assert.equal(kitCount({ cups: -1, sleeves: 2 }), 0);
});

test('one protected kit permits a transfer, but only receipt increases East capacity', () => {
  const transit = kitStock(1, 'incoming');
  assert.ok(transit.allowed);
  assert.equal(transit.incoming, 1);
  assert.deepEqual(transit.protectedStock, { cups: 2, sleeves: 1 });
  assert.deepEqual([kitCount(transit.east), kitCount(transit.west)], [2, 1]);

  const received = kitStock(1, 'received');
  assert.deepEqual(received.east, { cups: 6, sleeves: 3 });
  assert.deepEqual(received.west, { cups: 3, sleeves: 2 });
  assert.equal(received.incoming, 0);
  assert.deepEqual([kitCount(received.east), kitCount(received.west)], [3, 1]);
});

test('protecting two kits leaves no spare cup, even if a transfer is attempted', () => {
  const blocked = kitStock(2, 'before');
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.spareCups, 0);
  assert.deepEqual(blocked.protectedStock, blocked.west);
  assert.deepEqual(kitStock(2, 'incoming'), blocked);
  assert.deepEqual(kitStock(2, 'received'), blocked);
});

test('both scenarios conserve all parts throughout the transfer', () => {
  for (const keep of [1, 2] as const) {
    for (const stage of ['before', 'incoming', 'received'] as const) {
      const { east, west, incoming } = kitStock(keep, stage);
      assert.equal(east.cups + west.cups + incoming, 9);
      assert.equal(east.sleeves + west.sleeves, 5);
    }
  }
});
