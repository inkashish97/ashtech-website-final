/* Blog posts and case studies load their full text only when opened (like the service pages).
   Lists use the light versions from blog/index.js and case-studies/index.js. */
import { useEffect, useState } from "react";

const files = {
  post: import.meta.glob(["./blog/*.js", "!./blog/index.js"], { import: "post" }),
  "case-study": import.meta.glob(["./case-studies/*.js", "!./case-studies/index.js"], { import: "study" }),
};
const dir = { post: "blog", "case-study": "case-studies" };
const cache = {};
const key = (page, slug) => `${page}/${slug}`;

export const getContent = (page, slug) => cache[key(page, slug)];
export async function loadContent(page, slug) {
  const k = key(page, slug);
  const load = files[page]?.[`./${dir[page]}/${slug}.js`];
  if (!cache[k] && load) cache[k] = await load();
  return cache[k];
}
/* Build-time prerender only: load everything up front. */
export const primeContent = () => Promise.all(Object.keys(files).flatMap(page =>
  Object.keys(files[page]).map(f => loadContent(page, f.split("/").pop().replace(".js", "")))));

/* The full content for a page, or null while it loads. */
export function useContent(page, slug, onLoad) {
  const [, tick] = useState(0);
  useEffect(() => {
    if (getContent(page, slug)) return;
    let live = true;
    loadContent(page, slug).then(() => { if (live) { tick(n => n + 1); onLoad && onLoad(); } });
    return () => { live = false; };
  }, [page, slug]);
  return getContent(page, slug) || null;
}
