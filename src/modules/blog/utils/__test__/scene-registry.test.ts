import assert from 'node:assert/strict';
import test from 'node:test';

import booking from '../../explainers/online-booking-availability-requirements.ts';
import {
  actionFrames,
  captions,
  validateStory,
  type CustomScene,
  type Explainer,
} from '../explainer.ts';
import { sceneRegistry, validateRenderer } from '../scene-registry.ts';

const scene = {
  kind: 'custom',
  renderer: 'article/stock-count',
  heading: 'Stock remaining',
  data: { units: 8 },
  cues: [
    { frames: 60, action: 'sale', text: 'One item sells.' },
    { frames: 90, action: 'sale', text: 'Then another.' },
  ],
} satisfies CustomScene<{ units: number }, 'sale'>;

const story: Explainer = { title: 'Stock', posterFrame: 30, scenes: [scene] };

test('shared and article renderers with identical names resolve independently', () => {
  const resolve = sceneRegistry([
    ['./stock-count.tsx', 'shared'],
    ['./store-a/stock-count.tsx', 'store a'],
    ['./store-b/stock-count.tsx', 'store b'],
    ['./dial.tsx', 'dial'],
  ]);
  assert.equal(resolve('store-a', scene), 'store a');
  assert.equal(resolve('store-b', scene), 'store b');
  assert.equal(resolve('store-a', { ...scene, renderer: 'shared/stock-count' }), 'shared');
  assert.equal(resolve('store-a', booking.scenes[0]), 'dial');
  assert.throws(() => resolve('store-c', scene), /missing renderer .*store-c\/stock-count\.tsx/);
});

test('a renderer reference cannot select a different article folder or arbitrary file', () => {
  const resolve = sceneRegistry([]);
  for (const renderer of [
    'article/',
    'article/../dial',
    'article/store-b/item',
    'shared/File.tsx',
    'shared/a--b',
  ] as const) {
    assert.throws(() => resolve('store-a', { ...scene, renderer }), /invalid renderer/);
  }
  assert.throws(() => resolve('../store-b', scene), /Invalid article slug/);
});

test('custom data and repeated actions travel through the standard timing and caption pipeline', () => {
  validateStory(story);
  assert.deepEqual(actionFrames(scene, 'sale'), [0, 60]);
  assert.match(captions(story), /00:00:02\.000 --> 00:00:05\.000\nThen another\./);
  assert.throws(
    () => validateStory({ ...story, scenes: [{ ...scene, data: null }] } as unknown as Explainer),
    /data object/,
  );
});

test('renderer preflight rejects a wrong kind and runs scene-specific checks', () => {
  const Component = () => null;
  assert.throws(() => validateRenderer(scene, undefined), /expected a custom renderer/);
  assert.throws(
    () => validateRenderer(scene, { kind: 'dial', Component }),
    /expected a custom renderer/,
  );
  assert.throws(
    () => validateRenderer(scene, { kind: 'custom', Component: undefined }),
    /expected a custom renderer/,
  );
  assert.throws(
    () =>
      validateRenderer(scene, {
        kind: 'custom',
        Component,
        validate(input) {
          assert.equal(input, scene);
          throw new Error('Stock exceeds the shelf size.');
        },
      }),
    /exceeds the shelf size/,
  );
});
