import { useEffect, useState } from 'react';

// Tiny path router for the two screens (/ and /settings): no full page reloads.
const EVENT = 'app:navigate';

export function navigate(path, { replace = false } = {}) {
  if (path === window.location.pathname) return;
  window.history[replace ? 'replaceState' : 'pushState']({ inApp: true }, '', path);
  window.dispatchEvent(new Event(EVENT));
  window.scrollTo(0, 0);
}

/** Go back inside the app if we came from it, else go to `fallback`. */
export function goBack(fallback = '/') {
  if (window.history.state?.inApp) window.history.back();
  else navigate(fallback, { replace: true });
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    window.addEventListener(EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(EVENT, update);
    };
  }, []);
  return path;
}
