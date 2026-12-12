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
  page_location?: string;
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

const browser: AnalyticsWindow = window;
const denied = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
};

let tagLoaded = false;
let collecting = false;
let pageLocation: string;
const recorded = new Set<string>();

export function analyticsPageLocation(url: URL) {
  const location = new URL(url.origin);
  location.pathname = url.pathname;

  for (const key of CAMPAIGN_KEYS) {
    const value = url.searchParams.get(key);
    if (value && /^[a-z0-9][a-z0-9 ._+-]{0,79}$/i.test(value)) {
      location.searchParams.set(key, value);
    }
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

export function track(event: AnalyticsEvent, parameters: EventParameters = {}) {
  if (!collecting) return false;

  browser.gtag?.('event', event, parameters);
  return true;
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

function applyConsent(id: string, consent: Consent | undefined) {
  const wasCollecting = collecting;
  collecting = consent === 'granted';
  Object.assign(browser, { [`ga-disable-${id}`]: !collecting });

  if (!collecting) {
    if (wasCollecting || consent === 'denied') removeAnalyticsCookies(id);
    return;
  }

  if (tagLoaded) return;

  tagLoaded = true;
  browser.dataLayer = browser.dataLayer || [];

  browser.gtag = function () {
    // gtag.js expects the Arguments object used by Google’s installation snippet.
    // eslint-disable-next-line prefer-rest-params
    browser.dataLayer?.push(arguments);
  };

  browser.gtag('consent', 'default', denied);
  browser.gtag('consent', 'update', { ...denied, analytics_storage: 'granted' });
  browser.gtag('js', new Date());

  browser.gtag('config', id, {
    send_page_view: false,
    page_location: pageLocation,
    page_referrer: pageReferrer(),
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  track('page_view');

  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';

  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

export function setupAnalytics(root: HTMLElement) {
  const { analyticsId: id, analyticsOrigin: origin } = root.dataset;
  const panel = root.querySelector<HTMLElement>('[data-analytics-panel]');
  const settings = root.querySelector<HTMLButtonElement>('[data-analytics-settings]');

  if (!id || !panel || !settings || !origin || location.origin !== origin) return false;

  pageLocation = analyticsPageLocation(new URL(location.href));
  let consent = readConsent();

  applyConsent(id, consent);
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
      applyConsent(id, consent);
      showPanel(false);

      if (returnFocus) {
        settings.focus({ preventScroll: true });
      }
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== CONSENT_KEY && event.key !== null) return;

    consent = readConsent();
    applyConsent(id, consent);
    showPanel(!consent);
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;

    consent = readConsent();
    const alreadyLoaded = tagLoaded;
    applyConsent(id, consent);
    showPanel(!consent);

    if (alreadyLoaded && collecting) {
      recorded.clear();
      track('page_view');
    }
  });

  return true;
}
