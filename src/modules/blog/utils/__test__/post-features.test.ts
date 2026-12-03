import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

import { postFeatures, TOOL_ANCHOR, topicSlug, worksheetPath } from '../post-features.ts';

test('an imported blog component marks the article as having a tool', () => {
  const body = [
    "import CostCalculator from '@/modules/blog/components/cost-calculator.astro';",
    '',
    'A software subscription costs $700 a month.',
    '',
    '<CostCalculator />',
  ].join('\n');

  assert.deepEqual(postFeatures(body), { tool: true, worksheet: false });
});

test('a download link marks the article as having a worksheet', () => {
  const anchor = '<a href="/downloads/audit-trail-requirements.txt" download>Worksheet</a>';
  const markdown = 'Use the [worksheet](/downloads/software-recovery-drill.txt).';

  assert.deepEqual(postFeatures(anchor), { tool: false, worksheet: true });
  assert.deepEqual(postFeatures(markdown), { tool: false, worksheet: true });
});

test('worksheetPath returns the first worksheet an article links to', () => {
  const body = [
    'Start with the <a href="/downloads/audit-trail-requirements.txt" download>worksheet</a>.',
    'Then compare it with the [drill](/downloads/software-recovery-drill.txt).',
  ].join('\n');

  assert.equal(worksheetPath(body), '/downloads/audit-trail-requirements.txt');
  assert.equal(worksheetPath('Find the export in your downloads folder.'), undefined);
  assert.equal(worksheetPath(), undefined);
});

test('prose that only mentions tools or downloads has no features', () => {
  const body = [
    'Customers import a CSV, then find it in their downloads folder.',
    'Components from other modules do not count:',
    "import Chart from '@/components/chart.astro';",
  ].join('\n');

  assert.deepEqual(postFeatures(body), { tool: false, worksheet: false });
  assert.deepEqual(postFeatures(), { tool: false, worksheet: false });
});

test('topicSlug produces a stable URL value for each category', () => {
  assert.equal(topicSlug('Business systems'), 'business-systems');
  assert.equal(topicSlug('Websites & search'), 'websites-search');
  assert.equal(topicSlug('  Product planning! '), 'product-planning');
});

test('every tool an article embeds carries the shared anchor', () => {
  const content = new URL('../../../../content/blog/', import.meta.url);
  const components = new URL('../../components/', import.meta.url);
  const toolImport = /from\s+['"]@\/modules\/blog\/components\/([\w-]+\.astro)['"]/g;

  const tools = new Set(
    readdirSync(content).flatMap((file) =>
      [...readFileSync(new URL(file, content), 'utf8').matchAll(toolImport)].map(
        ([, name]) => name,
      ),
    ),
  );

  assert.ok(tools.size > 0);

  for (const tool of tools) {
    const source = readFileSync(new URL(tool, components), 'utf8');

    assert.ok(source.includes(`id="${TOOL_ANCHOR}"`), `${tool} is missing id="${TOOL_ANCHOR}"`);
  }
});
