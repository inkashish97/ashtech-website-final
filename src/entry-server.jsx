/* Build-time renderer: turns each route into static HTML (see scripts/prerender.mjs). */
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
export { getSeo, allRoutes, sitemapXml, robotsTxt, llmsTxt, headHtml, NOT_FOUND_SEO, routeExists } from "./seo/meta.js";
export { pathFor, routeFor } from "./router.js";

export function render(route) {
  return renderToString(<React.StrictMode><App initialRoute={route} /></React.StrictMode>);
}
