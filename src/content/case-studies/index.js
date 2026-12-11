/* "?meta" (see vite.config.js) loads each study without its long text, to keep the main bundle small. */
const all = import.meta.glob(["./*.js", "!./index.js"], { query: "?meta", import: "default", eager: true });
const ORDER = ["mabel-immigration", "quiero-ser-italiano", "dilvin-australia", "sky-riders-transport", "urban-craft-renovation", "luna-de-miel", "nexo-auto-glass", "mandalin-collective-beauty"];
export const CASE_DETAILS = ORDER.map(s => all[`./${s}.js`]).filter(Boolean);
