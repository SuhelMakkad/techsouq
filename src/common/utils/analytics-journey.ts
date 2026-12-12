import { track, trackInquiryStart, trackOnce } from './analytics.ts';

const HOME_SECTIONS = new Set(['services', 'approach', 'contact']);
const GUIDE_FEATURES = new Set(['interactive-tool', 'video-guide']);

function trackLink(event: MouseEvent) {
  if (!(event.target instanceof Element) || event.button > 1) return;

  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link) return;

  const placement =
    link.dataset.analyticsPlacement ??
    (link.closest('footer') ? 'footer' : link.closest('main') ? 'content' : 'header');

  const { protocol, origin, pathname, hostname, hash } = new URL(link.href, location.href);

  if (protocol === 'tel:') {
    track('phone_click', { placement });
    return;
  }

  if (protocol !== 'http:' && protocol !== 'https:') return;

  if (origin !== location.origin) {
    track('outbound_click', { placement, link_domain: hostname });
    return;
  }

  const section = hash.slice(1);

  if (pathname === '/' && section === 'contact') {
    track('contact_cta_click', { placement });
  } else if (pathname.startsWith('/downloads/') || link.hasAttribute('download')) {
    track('file_download', { placement, file_name: pathname.split('/').at(-1) });
  } else if (pathname === location.pathname && GUIDE_FEATURES.has(section)) {
    track('guide_feature_click', { destination: section, placement });
  } else if (pathname !== location.pathname || (pathname === '/' && HOME_SECTIONS.has(section))) {
    track('navigation_click', {
      placement,
      destination: pathname === '/' && HOME_SECTIONS.has(section) ? `/#${section}` : pathname,
    });
  }
}

function observeHomeSections(signal: AbortSignal) {
  if (location.pathname !== '/' || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (signal.aborted) return;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || document.visibilityState === 'hidden') continue;

        const section = target.closest('section')?.id;

        if (section === 'contact') {
          trackOnce('contact_view');
        } else if (section) {
          trackOnce('home_section_view', { section }, section);
        }
      }
    },
    { rootMargin: '-15% 0px -15% 0px' },
  );

  function refresh() {
    observer.disconnect();
    if (document.visibilityState === 'hidden') return;

    for (const section of HOME_SECTIONS) {
      const heading = document.getElementById(`${section}-title`);
      if (heading) observer.observe(heading);
    }
  }

  refresh();
  document.addEventListener('visibilitychange', refresh, { signal });
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
}

function trackInquiryForm(signal: AbortSignal) {
  const form = document.querySelector<HTMLFormElement>('#inquiry-form');
  if (!form) return;

  form.addEventListener(
    'input',
    ({ target }) => {
      if (
        (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) &&
        target.value.trim()
      ) {
        trackInquiryStart();
      }
    },
    { signal },
  );

  // Native validation can report several invalid fields for one submission.
  let validationPending = false;
  form.addEventListener(
    'invalid',
    () => {
      if (validationPending) return;
      validationPending = true;
      track('inquiry_validation_error');
      window.setTimeout(() => {
        validationPending = false;
      });
    },
    { capture: true, signal },
  );
}

function trackGuideScroll(signal: AbortSignal) {
  const article = document.querySelector('.article-body');
  if (!article) return;

  window.addEventListener(
    'scroll',
    () => {
      const { top, height } = article.getBoundingClientRect();
      const depth = (100 * (window.innerHeight - top)) / height;

      for (const percent of [25, 50, 75, 90]) {
        if (depth >= percent)
          trackOnce('guide_scroll', { percent_scrolled: percent }, `scroll-${percent}`);
      }
    },
    { passive: true, signal },
  );
}

function trackBlogMedia(signal: AbortSignal) {
  const video = document.querySelector<HTMLVideoElement>('#video-guide video');
  if (!video) return;

  // video.played includes playback from before consent. Start a new range on
  // each seek and merge overlaps so replays never count the same seconds twice.
  const ranges: { start: number; end: number }[] = [];
  let position: number | undefined = video.currentTime;
  const resetPosition = () => {
    position = video.currentTime;
  };

  video.addEventListener(
    'playing',
    () => {
      resetPosition();
      trackOnce('video_start');
    },
    { signal },
  );
  video.addEventListener(
    'seeking',
    () => {
      position = undefined;
    },
    { signal },
  );
  video.addEventListener('seeked', resetPosition, { signal });

  video.addEventListener(
    'timeupdate',
    () => {
      if (video.seeking || position === undefined || video.paused) return;

      const start = position;
      position = video.currentTime;
      if (position <= start || !Number.isFinite(video.duration) || video.duration <= 0) return;
      trackOnce('video_start');

      const range = { start, end: position };
      for (let i = ranges.length - 1; i >= 0; i--) {
        const previous = ranges[i];
        if (previous.end < range.start || previous.start > range.end) continue;
        range.start = Math.min(range.start, previous.start);
        range.end = Math.max(range.end, previous.end);
        ranges.splice(i, 1);
      }
      ranges.push(range);
      const watched = ranges.reduce((total, { start, end }) => total + (end - start), 0);

      for (const percent of [25, 50, 75]) {
        if (watched >= (video.duration * percent) / 100) {
          trackOnce('video_progress', { video_percent: percent }, `video-${percent}`);
        }
      }
    },
    { signal },
  );

  video.addEventListener('ended', () => trackOnce('video_complete', { video_percent: 100 }), {
    signal,
  });
}

export function setupJourneyTracking(signal: AbortSignal) {
  if (/^\/services\/[a-z0-9-]+\/$/.test(location.pathname)) {
    trackOnce('service_view', { destination: location.pathname });
  }

  document.addEventListener('click', trackLink, { capture: true, signal });
  document.addEventListener('auxclick', trackLink, { capture: true, signal });

  const tool = document.getElementById('interactive-tool');

  for (const type of ['input', 'change', 'submit']) {
    tool?.addEventListener(type, () => trackOnce('tool_start'), { capture: true, signal });
  }

  observeHomeSections(signal);
  trackInquiryForm(signal);
  trackGuideScroll(signal);
  trackBlogMedia(signal);
}
