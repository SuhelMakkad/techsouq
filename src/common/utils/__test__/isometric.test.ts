import assert from 'node:assert/strict';
import test from 'node:test';

import { boxFaces, project, unproject } from '../isometric.ts';

test('project follows the 2:1 slope of the monogram', () => {
  assert.deepEqual(project(0, 0, 0, 80), { x: 0, y: 0 });
  assert.deepEqual(project(1, 0, 0, 80), { x: 40, y: 20 });
  assert.deepEqual(project(0, 1, 0, 80), { x: -40, y: 20 });
});

test('elevation moves a point straight up', () => {
  const ground = project(2, 3, 0, 80);
  const raised = project(2, 3, 1, 80);

  assert.equal(raised.x, ground.x);
  assert.equal(raised.y, ground.y - 40);
});

test('unproject reverses ground-level projection', () => {
  for (const [x, y] of [
    [0, 0],
    [3, 1],
    [2.5, 7.25],
    [-1, 4],
  ]) {
    const screen = project(x, y, 0, 64);
    const grid = unproject(screen.x, screen.y, 64);

    assert.ok(Math.abs(grid.x - x) < 1e-9, `x for ${x},${y}`);
    assert.ok(Math.abs(grid.y - y) < 1e-9, `y for ${x},${y}`);
  }
});

test('box faces meet along the front edge', () => {
  const { top, left, right } = boxFaces({ x: 1, y: 2, width: 2, depth: 1, height: 1.5 }, 40);

  assert.equal(top.length, 4);
  assert.deepEqual(left[1], top[2]);
  assert.deepEqual(right[0], top[2]);

  assert.deepEqual(left[2], right[3]);
  assert.deepEqual(left[2], project(3, 3, 0, 40));
});

test('a raised base lifts every face', () => {
  const grounded = boxFaces({ x: 0, y: 0, width: 1, depth: 1, height: 1 }, 40);
  const raised = boxFaces({ x: 0, y: 0, width: 1, depth: 1, height: 1, base: 2 }, 40);

  assert.equal(raised.top[0].y, grounded.top[0].y - 40);
  assert.equal(raised.left[3].y, grounded.left[3].y - 40);
});
