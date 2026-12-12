const CAMPAIGN_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_id',
  'utm_content',
  'utm_term',
];

type AnalyticsEvent =
  | 'page_view'
  | 'navigation_click'
  | 'service_view'
  | 'home_section_view'
  | 'contact_cta_click'
  | 'contact_view'
  | 'phone_click'
  | 'inquiry_start'
  | 'inquiry_validation_error'
  | 'inquiry_submit_attempt'
  | 'inquiry_request_dispatched'
  | 'inquiry_submit_error'
  | 'guide_filter'
  | 'guide_search'
  | 'zero_search_results'
  | 'guide_scroll'
  | 'guide_feature_click'
  | 'tool_start'
  | 'tool_result'
  | 'tool_export'
  | 'video_start'
  | 'video_progress'
  | 'video_complete'
  | 'file_download'
  | 'outbound_click';

type EventParameters = {
  placement?: string;
  destination?: string;
  section?: string;
  error_type?: 'network' | 'timeout';
  guide_topic?: string;
  results_count?: number;
  percent_scrolled?: number;
  video_percent?: number;
  export_method?: 'clipboard' | 'download';
  file_name?: string;
  link_domain?: string;
};

type AnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
};

let journey: AbortController | undefined;
const recorded = new Set<string>();

// Async work can outlive a page view when the browser restores a cached page.
export function analyticsSignal() {
  return journey?.signal;
}

export function analyticsPageLocation(url: URL) {
  const location = new URL(url.origin);
  location.pathname = url.pathname;

  for (const key of CAMPAIGN_KEYS) {
    const value = url.searchParams.get(key);
    // Accept short campaign slugs, excluding free text and phone-like digit sequences.
    if (!value || !/^[a-z0-9][a-z0-9_-]{0,79}$/i.test(value)) continue;
    if (/\d{7}/.test(value.replace(/[-_]/g, ''))) continue;
    location.searchParams.set(key, value);
  }

  return location.href;
}

function pageReferrer() {
  if (!document.referrer) return '';

  const referrer = new URL(document.referrer);
  if (!['https:', 'http:'].includes(referrer.protocol)) return '';

  return referrer.origin === window.location.origin
    ? `${referrer.origin}${referrer.pathname}`
    : `${referrer.origin}/`;
}

function sendToTag(...args: unknown[]) {
  const browser: AnalyticsWindow = window;
  try {
    if (!browser.gtag) return false;
    browser.gtag(...args);
    return true;
  } catch {
    // A failing tag must never interrupt an enquiry.
    return false;
  }
}

export function track(event: AnalyticsEvent, parameters: EventParameters = {}) {
  return !!journey && sendToTag('event', event, parameters);
}

export function trackOnce(
  event: AnalyticsEvent,
  parameters?: EventParameters,
  key = event as string,
) {
  if (!recorded.has(key) && track(event, parameters)) recorded.add(key);
}

export function trackToolResult() {
  trackOnce('tool_start');
  trackOnce('tool_result');
}

export function trackToolExport(method: 'clipboard' | 'download') {
  trackOnce('tool_start');
  track('tool_export', { export_method: method });
}

// Track one enquiry start per document, including when browser autofill skips input events.
export function trackInquiryStart() {
  trackOnce('contact_view');
  trackOnce('inquiry_start');
}

export function trackGuideSearch(topic: string, resultsCount: number) {
  if (!track('guide_search', { guide_topic: topic, results_count: resultsCount })) return false;
  if (resultsCount === 0) track('zero_search_results', { guide_topic: topic });
  return true;
}

function loadTag(id: string) {
  const browser: AnalyticsWindow = window;
  browser.dataLayer = browser.dataLayer || [];

  browser.gtag = function () {
    // gtag.js expects the Arguments object used by Google’s installation snippet.
    // eslint-disable-next-line prefer-rest-params
    browser.dataLayer?.push(arguments);
  };

  browser.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  browser.gtag('js', new Date());

  browser.gtag('config', id, {
    send_page_view: false,
    page_location: analyticsPageLocation(new URL(location.href)),
    page_referrer: pageReferrer(),
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';

  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

export function setupAnalytics(
  id: string,
  site: string,
  startJourney: (signal: AbortSignal) => void,
) {
  if (!/^G-[A-Z0-9]+$/.test(id) || !site || location.origin !== new URL(site).origin) return;

  // Honour opt-outs saved before analytics was enabled by default.
  try {
    if (localStorage.getItem('techsouq.analytics-consent') === 'denied') return;
  } catch {
    // Use the default when browser storage is unavailable.
  }

  let tagLoaded = false;

  function startView() {
    if (document.visibilityState === 'hidden' || journey) return;

    if (!tagLoaded) {
      loadTag(id);
      tagLoaded = true;
    }

    journey = new AbortController();
    recorded.clear();
    track('page_view');

    startJourney(journey.signal);
  }

  startView();
  document.addEventListener('visibilitychange', startView);

  window.addEventListener('pagehide', () => {
    journey?.abort();
    journey = undefined;
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) startView();
  });
}
