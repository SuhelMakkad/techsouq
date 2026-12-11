import assert from 'node:assert/strict';
import test from 'node:test';

import story from '../../explainers/website-redesign-seo-checklist.ts';
import { actionFrames, FPS } from '../explainer.ts';
import { sampleRedirectRows, validateRedirectRows } from '../redirect-planner.ts';

test('the five bookmarks stay in place and lead to the worked example’s responses', () => {
  const bookmarks = story.scenes[0].data.routes;
  assert.deepEqual(
    bookmarks.map(({ source, action, status, destination }) => [
      source,
      action,
      status,
      destination,
    ]),
    [
      ['/web-design', 'move', 301, '/website-design'],
      ['/services', 'keep', 200, '/services'],
      ['/website-audits', 'merge', 301, '/website-strategy'],
      ['/conversion-review', 'merge', 301, '/website-strategy'],
      ['/events/2024-workshop', 'remove', 404, ''],
    ],
  );
  for (const { data } of story.scenes) {
    if ('routes' in data) assert.deepEqual(data.routes, bookmarks);
  }
  const workshop = story.scenes[3];
  const [question] = actionFrames(workshop, 'home');
  const [answer] = actionFrames(workshop, 'reject');
  assert.ok(answer - question >= 3 * FPS);
});

test('clearing only the Move destination flags URL 2, and restoring it clears the issue', () => {
  const { row, source, destination, error, count } = story.scenes[4].data;
  const plan = structuredClone(sampleRedirectRows);
  assert.equal(plan.length, count);
  assert.deepEqual(validateRedirectRows(plan), []);
  assert.equal(row, 2);
  const move = plan[row - 1];
  assert.equal(move.action, 'move');
  assert.equal(move.source, source);
  assert.equal(destination, '/website-design');
  assert.ok(story.toolPrompt.includes(destination));

  move.destination = '';
  assert.deepEqual(validateRedirectRows(plan), [
    {
      rowIndex: 1,
      field: 'destination',
      severity: 'error',
      message: 'Enter a path, such as /services.',
    },
  ]);
  assert.equal(error, validateRedirectRows(plan)[0].message);

  move.destination = destination;
  assert.deepEqual(plan, sampleRedirectRows);
  assert.deepEqual(validateRedirectRows(plan), []);
});
