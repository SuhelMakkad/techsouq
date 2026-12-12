import { track, trackOnce } from './analytics';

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

function observeHomeSections() {
  if (location.pathname !== '/' || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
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

  for (const section of HOME_SECTIONS) {
    const heading = document.getElementById(`${section}-title`);
    if (heading) observer.observe(heading);
  }

  // A visitor may opt in while a section is already visible.
  function refresh() {
    for (const section of HOME_SECTIONS) {
      const heading = document.getElementById(`${section}-title`);
      if (!heading) continue;

      observer.unobserve(heading);
      observer.observe(heading);
    }
  }

  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  document.querySelector('[data-analytics-panel]')?.addEventListener('click', refresh);
}

function trackGuideScroll() {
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
    { passive: true },
  );
}

function trackBlogMedia() {
  const video = document.querySelector<HTMLVideoElement>('#video-guide video');
  if (!video) return;

  video.addEventListener('playing', () => trackOnce('video_start'));

  video.addEventListener('timeupdate', () => {
    if (video.paused || video.seeking || !Number.isFinite(video.duration) || video.duration <= 0)
      return;

    trackOnce('video_start');

    let watched = 0;
    for (let index = 0; index < video.played.length; index += 1) {
      watched += video.played.end(index) - video.played.start(index);
    }

    for (const percent of [25, 50, 75]) {
      if (watched >= (video.duration * percent) / 100) {
        trackOnce('video_progress', { video_percent: percent }, `video-${percent}`);
      }
    }
  });

  video.addEventListener('ended', () => trackOnce('video_complete', { video_percent: 100 }));
}

export function setupJourneyTracking() {
  document.addEventListener('click', trackLink, { capture: true });
  document.addEventListener('auxclick', trackLink, { capture: true });

  const tool = document.getElementById('interactive-tool');

  for (const type of ['input', 'change', 'submit']) {
    tool?.addEventListener(type, () => trackOnce('tool_start'), { capture: true });
  }

  observeHomeSections();
  trackGuideScroll();
  trackBlogMedia();
}
