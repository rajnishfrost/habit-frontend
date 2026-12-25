// Rewrites live links to the current environment's links.
// VITE_URL_MAP (set in .env.development / .env.mac) is a comma-separated list of
//   live=local pairs, e.g. https://storage.lackoff.com=http://localhost:3002
// In production VITE_URL_MAP is empty, so every link is returned unchanged.
const URL_MAP = (import.meta.env.VITE_URL_MAP || '')
  .split(',')
  .map((pair) => pair.trim())
  .filter((pair) => pair.includes('='))
  .map((pair) => {
    const i = pair.indexOf('=');
    const strip = (u) => u.trim().replace(/\/+$/, '');
    return [strip(pair.slice(0, i)), strip(pair.slice(i + 1))];
  });

export function envUrl(url) {
  if (typeof url !== 'string') return url;
  for (const [live, local] of URL_MAP) {
    const rest = url.slice(live.length);
    if (url.startsWith(live) && (rest === '' || /^[/?#]/.test(rest))) {
      return local + rest;
    }
  }
  return url;
}
