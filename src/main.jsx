import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { routeFor } from "./router.js";
import { loadContent } from "./content/pages.js";
import { loadServiceContent } from "./content/services/loader.js";
import "@fontsource-variable/sora/wght.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "./styles/global.css";

const root = document.getElementById("root");
const app = <React.StrictMode><App /></React.StrictMode>;

(async () => {
  // Load the current service page's content first, so hydration matches the prerendered HTML.
  const route = routeFor(window.location.pathname, window.location.hash);
  if (route.page === "service") await loadServiceContent(route.param);
  else await loadContent(route.page, route.param);
  // Pages are prerendered at build time: attach to that HTML instead of rebuilding it.
  if (root.firstElementChild) ReactDOM.hydrateRoot(root, app);
  else ReactDOM.createRoot(root).render(app);
})();
