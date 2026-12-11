/* Build-time renderer: turns each route into static HTML (see scripts/prerender.mjs). */
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { SERVICE_CONTENT } from "./content/services/index.js";
import { primeServiceContent } from "./content/services/loader.js";

// The prerender renders synchronously, so every service page's content is loaded up front here.
primeServiceContent(SERVICE_CONTENT);
export { primeContent } from "./content/pages.js";
export { getSeo, allRoutes, sitemapXml, robotsTxt, llmsTxt, headHtml, NOT_FOUND_SEO, routeExists } from "./seo/meta.js";
export { pathFor, routeFor } from "./router.js";

export function render(route) {
  return renderToString(<React.StrictMode><App initialRoute={route} /></React.StrictMode>);
}
