/* Service page content is split per page: each service's text loads only when that page is opened.
   The build-time prerender primes every entry (see entry-server.jsx), so crawlers still get full HTML,
   and main.jsx loads the current page's entry before hydrating. */
const lazy = import.meta.glob(["./*.js", "!./index.js", "!./loader.js"], { import: "content" });
const cache = {};

export const hasServiceContent = (slug) => `./${slug}.js` in lazy;
export const getServiceContent = (slug) => cache[slug];
export function primeServiceContent(map) { Object.assign(cache, map); }
export async function loadServiceContent(slug) {
  if (cache[slug]) return cache[slug];
  const load = lazy[`./${slug}.js`];
  if (!load) return null;
  cache[slug] = await load();
  return cache[slug];
}
