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
  hidden = true;
  dataset: Record<string, string> = {};
  setAttribute() {}
  getBoundingClientRect() {
    return { top: 0, bottom: 0 };
  }
  emit(type: string, fields = {}) {
    this.dispatchEvent(Object.assign(new Event(type), fields));
  }
}

class Field extends Control {
  value = '';
}

// Use the real consent and journey handlers. Script insertion is captured locally.
function page(t: TestContext, path = '/', saved?: string) {
  const location = new URL(path, origin);
  const storage = new Map<string, string>();
  if (saved) storage.set(consentKey, saved);
  const scripts: { src: string }[] = [];
  const cookies: string[] = [];
  const settings = new Control();
  const allow = new Control();
  allow.dataset.analyticsChoice = 'granted';
  const decline = new Control();
  decline.dataset.analyticsChoice = 'denied';
  const panel = Object.assign(new Control(), { querySelectorAll: () => [allow, decline] });
  const root = {
    dataset: { analyticsId: id, analyticsOrigin: origin },
    querySelector: (selector: string) => (selector === '[data-analytics-panel]' ? panel : settings),
  };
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
  Object.defineProperty(document, 'cookie', { set: (value: string) => cookies.push(value) });
  const browser = Object.assign(new Control(), {
    location,
    setTimeout,
    dataLayer: undefined as IArguments[] | undefined,
    [`ga-disable-${id}`]: false,
  });
  const globals = {
    document,
    window: browser,
    location,
    HTMLInputElement: Field,
    HTMLTextAreaElement: Field,
    localStorage: {
      getItem: (key: string) => storage.get(key),
      setItem: (key: string, value: string) => storage.set(key, value),
    },
  };

  const originals = new Map<string, PropertyDescriptor | undefined>();
  for (const [name, value] of Object.entries(globals)) {
    originals.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { configurable: true, value });
  }
  t.after(() => {
    if (analyticsSignal()) decline.emit('click');
    for (const [name, previous] of originals) {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else Reflect.deleteProperty(globalThis, name);
    }
  });

  const calls = () => Array.from(browser.dataLayer ?? [], (args) => Array.from(args));
  const events = () => calls().filter(([command]) => command === 'event');
  return {
    start: () => setupAnalytics(root as unknown as HTMLElement, setupJourneyTracking),
    grant: () => allow.emit('click'),
    decline: () => decline.emit('click'),
    names: () => events().map(([, name]) => name),
    calls,
    events,
    browser,
    storage,
    cookies,
    scripts,
    document,
    panel,
    settings,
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

test('a preview origin cannot activate the production tag, even with a saved grant', (t) => {
  const p = page(t, 'https://preview.example.test/', 'granted');
  p.start();
  assert.equal(p.settings.hidden, true);
  assert.equal(p.scripts.length, 0);
  assert.equal(track('phone_click'), false);
});

test('grant, revoke and re-grant update Google consent without replaying the page or loading a second script', (t) => {
  const p = page(t, '/?q=secret&utm_source=linkedin');
  p.start();
  assert.equal(p.panel.hidden, false);
  p.decline();
  assert.equal(p.scripts.length, 0);
  assert.deepEqual(p.calls(), []);
  assert.equal(trackGuideSearch('all', 0), false);
  p.grant();
  const signal = analyticsSignal();
  assert.ok(signal);
  assert.equal(p.scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=' + id);
  const config = p.calls().find(([command]) => command === 'config')?.[2];
  assert.equal(config.send_page_view, false);
  assert.equal(config.page_referrer, 'https://referrer.test/');
  assert.equal(config.page_location, origin + '/?utm_source=linkedin');
  assert.equal(JSON.stringify(p.calls()).includes('secret'), false);
  p.cookies.length = 0;
  p.decline();
  assert.equal(signal.aborted, true);
  assert.equal(p.browser[`ga-disable-${id}`], true);
  assert.equal(p.cookies.length, 4);
  assert.ok(p.cookies.some((cookie) => cookie.startsWith('_ga_TEST123=; Max-Age=0')));
  assert.equal(track('phone_click'), false);
  p.grant();
  p.grant();
  assert.equal(p.browser[`ga-disable-${id}`], false);
  assert.deepEqual(
    p
      .calls()
      .filter(([op]) => op === 'consent')
      .map(([, type, state]) => [type, state.analytics_storage]),
    [
      ['default', 'denied'],
      ['update', 'granted'],
      ['update', 'denied'],
      ['update', 'granted'],
    ],
  );
  assert.equal(p.scripts.length, 1);
  assert.deepEqual(p.names(), ['page_view']);
});

test('a failing tag cannot interrupt form events or prevent opt-out and cookie cleanup', (t) => {
  const p = page(t, '/', 'granted');
  p.start();
  Object.assign(p.browser, {
    gtag() {
      throw new Error('Blocked');
    },
  });

  assert.equal(track('inquiry_submit_attempt'), false);
  p.decline();
  assert.equal(analyticsSignal(), undefined);
  assert.equal(p.storage.get(consentKey), 'denied');
  assert.equal(p.browser[`ga-disable-${id}`], true);
  assert.equal(p.cookies.length, 4);
  assert.equal(p.panel.hidden, true);
});

test('a cross-tab grant waits for visibility and clearing storage stops tracking immediately', (t) => {
  const p = page(t, '/services/websites/');
  p.start();
  p.document.visibilityState = 'hidden';
  p.storage.set(consentKey, 'granted');
  p.browser.emit('storage', { key: consentKey });
  assert.equal(p.scripts.length, 0);
  p.document.visibilityState = 'visible';
  p.document.emit('visibilitychange');
  assert.deepEqual(p.names(), ['page_view', 'service_view']);
  assert.deepEqual(p.events()[1][2], { destination: '/services/websites/' });
  p.storage.clear();
  p.browser.emit('storage', { key: null });
  assert.equal(analyticsSignal(), undefined);
  assert.equal(p.panel.hidden, false);
  assert.equal(p.calls().at(-1)?.[2].analytics_storage, 'denied');
});

test('restored pages count one new view, reset milestones and re-read consent', (t) => {
  const p = page(t, '/process/plan/', 'granted');
  p.start();
  p.browser.emit('pageshow', { persisted: false });
  trackToolResult();
  trackToolResult();
  const original = analyticsSignal();
  p.browser.emit('pageshow', { persisted: true });
  assert.equal(original?.aborted, true);
  trackToolResult();
  assert.deepEqual(p.names(), [
    'page_view',
    'tool_start',
    'tool_result',
    'page_view',
    'tool_start',
    'tool_result',
  ]);
  p.storage.set(consentKey, 'denied');
  p.browser.emit('pageshow', { persisted: true });
  assert.equal(p.names().length, 6);
  assert.equal(analyticsSignal(), undefined);
});

test('empty validation does not start an enquiry and entered values never enter the event payload', (t) => {
  const p = page(t, '/', 'granted');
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
  const p = page(t, '/blog/', 'granted');
  p.start();
  trackGuideSearch('tools', 3);
  trackGuideSearch('all', 0);
  assert.deepEqual(p.events().slice(1), [
    ['event', 'guide_search', { guide_topic: 'tools', results_count: 3 }],
    ['event', 'guide_search', { guide_topic: 'all', results_count: 0 }],
    ['event', 'zero_search_results', { guide_topic: 'all' }],
  ]);
});

test('video progress excludes playback before consent, skips and overlapping replays', (t) => {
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

  playTo(62);
  p.grant();
  playTo(63);
  assert.deepEqual(p.names(), ['page_view', 'video_start']);
  seek(0);
  playTo(20);
  seek(5);
  playTo(20);
  assert.equal(p.events().length, 2);
  playTo(24);
  assert.deepEqual(p.events().at(-1), ['event', 'video_progress', { video_percent: 25 }]);
  p.decline();
  playTo(95);
  p.grant();
  playTo(96);
  assert.equal(p.events().length, 3);
});
