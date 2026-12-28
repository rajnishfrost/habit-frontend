// Analytics for lackoff.com/admin: which pages people open, where they came
// from, and which app they go to. The same file is copied into every Lackoff app.
//
//   startTracking({ app, getToken })  once, at start-up
//   trackEvent(type, extra)           'app_open' or 'action' ({ name })
//   visitInfo()                       sent with sign-up / log-in requests

// Events go to the Lackoff API (lackoff.com/admin reads them), not this app's own API.
const API =
  import.meta.env.VITE_LACKOFF_API_URL || (import.meta.env.DEV ? 'http://localhost:4000/api' : 'https://api.lackoff.com/api');
const VISITOR_KEY = 'lk_visitor';
const SESSION_KEY = 'lk_session';
const FIRST_TOUCH_KEY = 'lk_first_touch';

let config = { app: 'lackoff', getToken: () => '' };
let lastPath = '';

const randomId = () =>
  (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`);

const stored = (storage, key) => {
  try {
    let v = storage.getItem(key);
    if (!v) {
      v = randomId();
      storage.setItem(key, v);
    }
    return v;
  } catch {
    return '';
  }
};

// Where this browser first arrived from: kept so a sign-up days later still
// knows its source (Google, a shared link, a campaign...).
const firstTouch = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(FIRST_TOUCH_KEY) || 'null');
    if (saved) return saved;
  } catch {
    /* saved value unreadable: take a new one */
  }
  const q = new URLSearchParams(window.location.search);
  const touch = {
    referrer: document.referrer || '',
    utm: { source: q.get('utm_source') || '', medium: q.get('utm_medium') || '', campaign: q.get('utm_campaign') || '' },
    landingPath: window.location.pathname,
  };
  try {
    localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(touch));
  } catch {
    /* private mode: send it without saving */
  }
  return touch;
};

// This visit's referrer and campaign (for the event), not the first one.
const currentTouch = () => {
  const q = new URLSearchParams(window.location.search);
  return {
    referrer: document.referrer || '',
    utm: { source: q.get('utm_source') || '', medium: q.get('utm_medium') || '', campaign: q.get('utm_campaign') || '' },
  };
};

export const visitInfo = () => ({
  visitorId: stored(localStorage, VISITOR_KEY),
  sessionId: stored(sessionStorage, SESSION_KEY),
  ...firstTouch(),
});

const send = (body) => {
  const payload = JSON.stringify({
    ...body,
    app: config.app,
    visitorId: stored(localStorage, VISITOR_KEY),
    sessionId: stored(sessionStorage, SESSION_KEY),
    token: config.getToken() || undefined,
  });
  try {
    // text/plain needs no pre-flight, and keepalive lets it finish while the page closes.
    fetch(`${API}/track`, { method: 'POST', body: payload, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(
      () => {}
    );
  } catch {
    /* analytics must never break the app */
  }
};

export const trackEvent = (type, extra = {}) => send({ type, path: window.location.pathname, ...extra });

const pageView = () => {
  const path = window.location.pathname;
  if (path === lastPath) return;
  // The first page keeps its referrer and campaign; later pages are in-app moves.
  const touch = lastPath ? { referrer: '', utm: {} } : currentTouch();
  lastPath = path;
  send({ type: 'page_view', path, title: document.title, ...touch });
};

export function startTracking({ app, getToken }) {
  config = { app, getToken: getToken || (() => '') };
  firstTouch();
  // Works with any router: watch history changes.
  for (const method of ['pushState', 'replaceState']) {
    const original = history[method];
    history[method] = function (...args) {
      const result = original.apply(this, args);
      setTimeout(pageView, 0);
      return result;
    };
  }
  window.addEventListener('popstate', () => setTimeout(pageView, 0));
  // A moment later, so an app that saves the session token on start-up has done so.
  setTimeout(pageView, 300);
}
