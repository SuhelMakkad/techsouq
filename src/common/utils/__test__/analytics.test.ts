import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';

import { setupJourneyTracking } from '../analytics-journey.ts';
import {
  analyticsPageLocation,
  analyticsSignal,
  setupAnalytics,
  track,
  trackGuideSearch,
  trackInquiryStart,
  trackToolResult,
} from '../analytics.ts';

const origin = 'https://www.example.test';
const consentKey = 'techsouq.analytics-consent';
const id = 'G-TEST123';

class Control extends EventTarget {
  emit(type: string, fields = {}) {
    this.dispatchEvent(Object.assign(new Event(type), fields));
  }
}

class Field extends Control {
  value = '';
}

// Capture script insertion locally while running the real journey handlers.
function page(t: TestContext, path = '/') {
  const location = new URL(path, origin);
  const storage = new Map<string, string>();
  const scripts: { src: string }[] = [];

  const form = new Control();
  const video = Object.assign(new Control(), { currentTime: 0, duration: 100, paused: false });
  const elements = new Map<string, Control>([
    ['#inquiry-form', form],
    ['#video-guide video', video],
  ]);
  const document = Object.assign(new Control(), {
    visibilityState: 'visible',
    referrer: 'https://referrer.test/private?token=secret',
    createElement: () => ({}),
    head: { append: (script: { src: string }) => scripts.push(script) },
    querySelector: (selector: string) => elements.get(selector),
    getElementById: () => null,
  });

  const browser = Object.assign(new Control(), {
    location,
    setTimeout,
    dataLayer: undefined as IArguments[] | undefined,
  });
  const globals = {
    document,
    window: browser,
    location,
    HTMLInputElement: Field,
    HTMLTextAreaElement: Field,
    localStorage: {
      getItem: (key: string) => storage.get(key),
    },
  };

  const originals = new Map<string, PropertyDescriptor | undefined>();
  for (const [name, value] of Object.entries(globals)) {
    originals.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { configurable: true, value });
  }
  t.after(() => {
    browser.emit('pagehide');

    for (const [name, previous] of originals) {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else Reflect.deleteProperty(globalThis, name);
    }
  });

  const calls = () => Array.from(browser.dataLayer ?? [], (args) => Array.from(args));
  const events = () => calls().filter(([command]) => command === 'event');
  return {
    start: (measurementId = id) => setupAnalytics(measurementId, origin, setupJourneyTracking),
    names: () => events().map(([, name]) => name),
    calls,
    events,
    browser,
    storage,
    scripts,
    document,
    form,
    video,
  };
}

test('campaign labels survive without query text, names with spaces, phone numbers or fragments', () => {
  const url = new URL(
    '/blog/?utm_source=linkedin&utm_medium=paid-social&utm_campaign=winter_2026',
    origin,
  );
  url.searchParams.set('utm_content', 'Jane Doe');
  url.searchParams.set('utm_term', '202-555-0117');
  url.searchParams.set('utm_id', '2025550117');
  url.searchParams.set('email', 'private@example.test');
  url.hash = 'private';
  assert.equal(
    analyticsPageLocation(url),
    origin + '/blog/?utm_source=linkedin&utm_medium=paid-social&utm_campaign=winter_2026',
  );
  for (const value of [
    'private@example.test',
    'a'.repeat(81),
    '++123456',
    'john.doe',
    'name\ntext',
  ]) {
    const link = new URL('/', origin);
    link.searchParams.set('utm_source', value);
    assert.equal(analyticsPageLocation(link), origin + '/');
  }
});

test('a preview origin cannot activate the production tag', (t) => {
  const p = page(t, 'https://preview.example.test/');
  p.start();

  assert.equal(p.scripts.length, 0);
  assert.equal(track('phone_click'), false);
});

test('a missing or malformed measurement ID disables tracking', (t) => {
  const p = page(t);
  p.start('');
  p.start('invalid');

  assert.equal(p.scripts.length, 0);
  assert.equal(analyticsSignal(), undefined);
});

test('a previous opt-out still prevents tracking', (t) => {
  const p = page(t);
  p.storage.set(consentKey, 'denied');
  p.start();

  assert.equal(p.scripts.length, 0);
  assert.deepEqual(p.calls(), []);
  assert.equal(trackGuideSearch('all', 0), false);
});

test('analytics starts by default with advertising off and one sanitised page view', (t) => {
  const p = page(t, '/?q=secret&utm_source=linkedin');
  p.start();

  assert.equal(p.storage.size, 0);
  assert.equal(p.scripts.length, 1);
  assert.equal(p.scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=' + id);

  assert.deepEqual(p.calls()[0], [
    'consent',
    'default',
    {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    },
  ]);

  const config = p.calls().find(([command]) => command === 'config')?.[2];
  assert.equal(config.send_page_view, false);
  assert.equal(config.allow_google_signals, false);
  assert.equal(config.allow_ad_personalization_signals, false);

  assert.equal(config.page_referrer, 'https://referrer.test/');
  assert.equal(config.page_location, origin + '/?utm_source=linkedin');
  assert.equal(JSON.stringify(p.calls()).includes('secret'), false);

  assert.deepEqual(p.names(), ['page_view']);
});

test('a failing tag cannot interrupt form events', (t) => {
  const p = page(t);
  p.start();

  Object.assign(p.browser, {
    gtag() {
      throw new Error('Blocked');
    },
  });

  assert.equal(track('inquiry_submit_attempt'), false);
});

test('analytics waits for visibility and counts a service page once across tab switches', (t) => {
  const p = page(t, '/services/websites/');
  p.document.visibilityState = 'hidden';
  p.start();

  assert.equal(p.scripts.length, 0);
  assert.equal(analyticsSignal(), undefined);

  for (const state of ['visible', 'hidden', 'visible']) {
    p.document.visibilityState = state;
    p.document.emit('visibilitychange');
  }

  assert.equal(p.scripts.length, 1);
  assert.deepEqual(p.names(), ['page_view', 'service_view']);
  assert.deepEqual(p.events()[1][2], { destination: '/services/websites/' });
});

test('restored pages count one new view and reset milestones without reloading the tag', (t) => {
  const p = page(t, '/process/plan/');
  p.start();
  p.browser.emit('pageshow', { persisted: false });

  trackToolResult();
  trackToolResult();
  const original = analyticsSignal();

  p.browser.emit('pagehide', { persisted: true });
  assert.equal(original?.aborted, true);
  assert.equal(analyticsSignal(), undefined);

  p.browser.emit('pageshow', { persisted: true });
  trackToolResult();

  assert.equal(p.scripts.length, 1);
  assert.deepEqual(p.names(), [
    'page_view',
    'tool_start',
    'tool_result',
    'page_view',
    'tool_start',
    'tool_result',
  ]);
});

test('empty validation does not start an enquiry and entered values never enter the event payload', (t) => {
  const p = page(t);
  p.start();
  p.form.emit('invalid');
  p.form.emit('invalid');
  const field = new Field();
  function input(value: string) {
    field.value = value;
    p.form.dispatchEvent(Object.defineProperty(new Event('input'), 'target', { value: field }));
  }
  input('  ');
  assert.deepEqual(p.names(), ['page_view', 'inquiry_validation_error']);
  input('private@example.test');
  input('project details');
  trackInquiryStart();
  assert.deepEqual(p.names(), [
    'page_view',
    'inquiry_validation_error',
    'contact_view',
    'inquiry_start',
  ]);
  assert.ok(p.events().every(([, , params]) => Object.keys(params).length === 0));
});

test('only empty guide results generate the extra event and searches contain no query', (t) => {
  const p = page(t, '/blog/');
  p.start();
  trackGuideSearch('tools', 3);
  trackGuideSearch('all', 0);
  assert.deepEqual(p.events().slice(1), [
    ['event', 'guide_search', { guide_topic: 'tools', results_count: 3 }],
    ['event', 'guide_search', { guide_topic: 'all', results_count: 0 }],
    ['event', 'zero_search_results', { guide_topic: 'all' }],
  ]);
});

test('video progress excludes skips and overlapping replays', (t) => {
  const p = page(t, '/blog/example/');
  p.start();
  const playTo = (seconds: number) => {
    p.video.currentTime = seconds;
    p.video.emit('timeupdate');
  };
  const seek = (seconds: number) => {
    p.video.emit('seeking');
    playTo(seconds);
    p.video.emit('seeked');
  };

  seek(62);
  playTo(63);
  assert.deepEqual(p.names(), ['page_view', 'video_start']);
  seek(0);
  playTo(20);
  seek(5);
  playTo(20);
  assert.equal(p.events().length, 2);
  playTo(24);
  assert.deepEqual(p.events().at(-1), ['event', 'video_progress', { video_percent: 25 }]);

  playTo(99);
  assert.deepEqual(p.events().slice(3), [
    ['event', 'video_progress', { video_percent: 50 }],
    ['event', 'video_progress', { video_percent: 75 }],
  ]);
});
