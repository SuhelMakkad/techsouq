import assert from 'node:assert/strict';
import test from 'node:test';

import { fontFaceRules, fontWeight } from '../licensed-fonts.ts';

test('fontWeight reads the weight from a file name', () => {
  assert.equal(fontWeight('Roobert-Regular.woff2'), '400');
  assert.equal(fontWeight('Roobert-Medium.woff2'), '500');
  assert.equal(fontWeight('Roobert-SemiBold.woff2'), '600');

  assert.equal(fontWeight('Roobert-Bold.woff2'), '700');
  assert.equal(fontWeight('RoobertVF-Variable.woff2'), '300 800');
  assert.equal(fontWeight('notes.woff2'), undefined);
});

test('no files means no rules and nothing to preload', () => {
  assert.deepEqual(fontFaceRules('Roobert', {}), { css: '', preload: undefined });
});

test('static weights become one rule each and the medium weight is preloaded', () => {
  const faces = fontFaceRules('Roobert', {
    '/src/assets/fonts/roobert/Roobert-SemiBold.woff2': '/_astro/semibold.woff2',
    '/src/assets/fonts/roobert/Roobert-Medium.woff2': '/_astro/medium.woff2',
    '/src/assets/fonts/roobert/Roobert-MediumItalic.woff2': '/_astro/medium-italic.woff2',
  });

  assert.equal(faces.preload, '/_astro/medium.woff2');
  assert.equal(faces.css.match(/@font-face/g)?.length, 2);
  assert.ok(!faces.css.includes('italic.woff2'));

  assert.ok(faces.css.includes("font-family:'Roobert';font-style:normal;font-weight:500"));
});

test('a variable file is preferred for preloading', () => {
  const faces = fontFaceRules('Roobert', {
    '/src/assets/fonts/roobert/Roobert-Medium.woff2': '/_astro/medium.woff2',
    '/src/assets/fonts/roobert/RoobertVF.woff2': '/_astro/variable.woff2',
  });

  assert.equal(faces.preload, '/_astro/variable.woff2');
  assert.ok(faces.css.includes('font-weight:300 800'));
});
