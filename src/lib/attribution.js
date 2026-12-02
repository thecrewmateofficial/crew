/**
 * Where a visitor came from, kept so it can travel with their enquiry.
 *
 * First touch (landing page, referrer, UTM values) is stored once and never
 * overwritten by later page views; it expires after 90 days. The session part
 * (pages opened, when the visit started) lives in sessionStorage.
 *
 * Nothing here identifies a person and nothing is sent anywhere until the
 * visitor submits the enquiry form themselves.
 */
const FIRST = 'wz_first_touch';
const SESSION = 'wz_session';
const NINETY_DAYS = 90 * 24 * 3600 * 1000;

const read = (store, key) => {
  try { return JSON.parse(store.getItem(key) || 'null'); } catch { return null; }
};
const write = (store, key, value) => {
  try { store.setItem(key, JSON.stringify(value)); } catch { /* storage blocked: carry on without it */ }
};

/** Call on every route change. */
export function trackPageView(path) {
  if (typeof window === 'undefined') return;

  let first = read(window.localStorage, FIRST);
  if (!first || Date.now() - first.at > NINETY_DAYS) {
    const q = new URLSearchParams(window.location.search);
    let referrer = '';
    try {
      // our own pages are not a referrer
      if (document.referrer && new URL(document.referrer).host !== window.location.host) referrer = document.referrer;
    } catch { /* malformed referrer */ }
    first = {
      at: Date.now(),
      landingPage: window.location.pathname,
      referrer,
      utmSource: q.get('utm_source') || '',
      utmMedium: q.get('utm_medium') || '',
      utmCampaign: q.get('utm_campaign') || '',
      utmContent: q.get('utm_content') || '',
      utmTerm: q.get('utm_term') || '',
    };
    write(window.localStorage, FIRST, first);
  }

  const session = read(window.sessionStorage, SESSION) || { start: Date.now(), pages: [] };
  if (session.pages[session.pages.length - 1] !== path) session.pages.push(path);
  session.pages = session.pages.slice(-30);
  write(window.sessionStorage, SESSION, session);
}

export function getAttribution() {
  if (typeof window === 'undefined') return {};
  const first = read(window.localStorage, FIRST) || {};
  const { at, ...rest } = first; // eslint-disable-line no-unused-vars
  return rest;
}

/** "4 pages · 3m 20s", a rough signal of how interested the visitor is. */
export function getEngagement() {
  if (typeof window === 'undefined') return '';
  const session = read(window.sessionStorage, SESSION);
  if (!session) return '';
  const seconds = Math.max(0, Math.round((Date.now() - session.start) / 1000));
  const pages = new Set(session.pages).size;
  const time = seconds >= 60 ? `${Math.floor(seconds / 60)}m ${seconds % 60}s` : `${seconds}s`;
  return `${pages} ${pages === 1 ? 'page' : 'pages'} · ${time}`;
}
