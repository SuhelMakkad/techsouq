import assert from 'node:assert/strict';
import test from 'node:test';

import story from '../../explainers/business-data-migration-checklist.ts';
import { actionFrames } from '../explainer.ts';
import { countCorrectLinks, reconcileCustomers } from '../migration-rehearsal.ts';

const [opening, counts, trace, hold, worksheet] = story.scenes;

test('only the approved test rows and additional absorbed rows leave the snapshot', () => {
  const { snapshot, excluded, absorbed, expected, imported, projects, importedProjects } =
    counts.data;
  assert.deepEqual(opening.data, counts.data);
  assert.deepEqual([snapshot, excluded, absorbed], [1240, 12, 18]);
  assert.equal(reconcileCustomers(snapshot, excluded, 0), 1228);
  assert.deepEqual([expected, imported, projects, importedProjects], [1210, 1210, 86, 86]);
});

test('a valid customer ID can fail the project ownership check', () => {
  const { source, expected, observed, project, correct, projects } = trace.data;
  assert.deepEqual([project, source, expected, observed], ['P-041', 'C-140', 'T-882', 'T-019']);
  assert.equal(projects, counts.data.importedProjects);
  assert.equal(correct, 85);
  assert.equal(countCorrectLinks(0, expected, observed), 0);
  assert.equal(countCorrectLinks(0, expected, expected), 1);
});

test('the proposal and worksheet retain the original rehearsal while the retest is pending', () => {
  assert.deepEqual(hold.data, trace.data);
  assert.equal(hold.heading, 'Hold the switch');
  const [propose] = actionFrames(hold, 'propose');
  const [retest] = actionFrames(hold, 'retest');
  assert.ok(propose < retest);
  assert.equal(worksheet.data.project, trace.data.project);
  assert.equal(worksheet.data.expected, 'T-882');
  assert.equal(worksheet.data.observed, 'T-019');
  assert.ok(!('toolPrompt' in story));
});
