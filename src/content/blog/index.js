/* Newest first. "?meta" (see vite.config.js) loads each post without its body, to keep the main bundle small. */
const all = import.meta.glob(["./*.js", "!./index.js"], { query: "?meta", import: "default", eager: true });
const ORDER = ["appear-in-chatgpt", "seo-vs-aeo-vs-geo", "website-seo-checklist", "ai-seo", "local-seo-strategies", "what-is-seo", "google-ads-vs-meta-ads", "website-design-trends", "digital-marketing-small-business"];
export const BLOG_POSTS = ORDER.map(s => all[`./${s}.js`]).filter(Boolean);
