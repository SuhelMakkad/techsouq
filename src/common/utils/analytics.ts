const CONSENT_KEY = 'techsouq.analytics-consent';
const CAMPAIGN_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_id',
  'utm_content',
  'utm_term',
];

type Consent = 'granted' | 'denied';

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

const denied = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
};

const granted = { ...denied, analytics_storage: 'granted' };
let journey: AbortController | undefined;
const recorded = new Set<string>();

// Async work can outlive the consent under which it started.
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
    // A failing tag must never interrupt an enquiry or prevent cookie cleanup.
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

function readConsent(): Consent | undefined {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    if (value === 'granted' || value === 'denied') return value;
  } catch {
    // The controls still apply to the active page when storage is unavailable.
  }
}

function removeAnalyticsCookies(id: string) {
  const expires = 'Max-Age=0; Path=/; SameSite=Lax; Secure';
  const topDomain = location.hostname.replace(/^www\./, '');

  for (const name of ['_ga', `_ga_${id.slice(2)}`]) {
    document.cookie = `${name}=; ${expires}`;
    document.cookie = `${name}=; ${expires}; Domain=${topDomain}`;
  }
}

function loadTag(id: string) {
  const browser: AnalyticsWindow = window;
  browser.dataLayer = browser.dataLayer || [];

  browser.gtag = function () {
    // gtag.js expects the Arguments object used by Google’s installation snippet.
    // eslint-disable-next-line prefer-rest-params
    browser.dataLayer?.push(arguments);
  };

  browser.gtag('consent', 'default', denied);
  browser.gtag('consent', 'update', granted);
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

export function setupAnalytics(root: HTMLElement, startJourney: (signal: AbortSignal) => void) {
  const { analyticsId: id, analyticsOrigin: origin } = root.dataset;
  const panel = root.querySelector<HTMLElement>('[data-analytics-panel]');
  const settings = root.querySelector<HTMLButtonElement>('[data-analytics-settings]');

  if (!id || !panel || !settings || !origin || location.origin !== origin) return;

  const browser: AnalyticsWindow = window;
  const disableKey = `ga-disable-${id}`;
  let consent = readConsent();
  let tagLoaded = false;
  let pageViewPending = true;

  const applyConsent = () => {
    if (consent !== 'granted') {
      Object.assign(browser, { [disableKey]: true });
      if (journey) {
        journey.abort();
        journey = undefined;
        sendToTag('consent', 'update', denied);
      }
      if (tagLoaded || consent === 'denied') removeAnalyticsCookies(id);
      return;
    }

    // A grant in another tab must not create views for background pages.
    if (document.visibilityState === 'hidden' || (journey && !pageViewPending)) return;

    if (!journey) {
      Object.assign(browser, { [disableKey]: false });
      if (tagLoaded) {
        if (!sendToTag('consent', 'update', granted)) return;
      } else {
        loadTag(id);
        tagLoaded = true;
      }
    }

    journey?.abort();
    journey = new AbortController();
    if (pageViewPending) {
      recorded.clear();
      track('page_view');
      pageViewPending = false;
    }
    startJourney(journey.signal);
  };

  applyConsent();
  settings.hidden = false;

  const showPanel = (show: boolean) => {
    panel.hidden = !show;
    settings.setAttribute('aria-expanded', String(show));
  };

  showPanel(!consent);

  settings.addEventListener('click', () => {
    showPanel(panel.hidden !== false);
    if (!panel.hidden) panel.focus();
  });

  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !consent) return;

    showPanel(false);
    settings.focus();
  });

  for (const button of panel.querySelectorAll<HTMLButtonElement>('[data-analytics-choice]')) {
    button.addEventListener('click', () => {
      consent = button.dataset.analyticsChoice === 'granted' ? 'granted' : 'denied';

      try {
        localStorage.setItem(CONSENT_KEY, consent);
      } catch {
        // Consent still applies to this document.
      }

      const { top, bottom } = settings.getBoundingClientRect();
      const returnFocus =
        document.activeElement === button && bottom > 0 && top < window.innerHeight;
      applyConsent();
      showPanel(false);

      if (returnFocus) {
        settings.focus({ preventScroll: true });
      }
    });
  }

  const syncConsent = () => {
    consent = readConsent();
    applyConsent();
    showPanel(!consent);
  };

  document.addEventListener('visibilitychange', () => {
    if (consent === 'granted') applyConsent();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === CONSENT_KEY || event.key === null) syncConsent();
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;

    pageViewPending = true;
    syncConsent();
  });
}
