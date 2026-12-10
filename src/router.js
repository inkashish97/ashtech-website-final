/* Real, crawlable URLs for every page. The app keeps its nav(page, param) API;
   this module maps between those routes and URL paths. */

export const SITE_URL = "https://qulift.com";

const STATIC = {
  home: "/", services: "/services/", about: "/about/", portfolio: "/portfolio/",
  "case-studies": "/case-studies/", industries: "/industries/", blog: "/blog/",
  faq: "/faq/", contact: "/contact/",
  "privacy-policy": "/privacy-policy/", terms: "/terms/", "cookie-policy": "/cookie-policy/",
};

export function pathFor(page, param = null) {
  if (page === "service") return `/services/${param}/`;
  if (page === "post") return `/blog/${param}/`;
  if (page === "case-study") return `/case-studies/${param}/`;
  return STATIC[page] || "/";
}

/* Path -> route. Unknown paths give { page: "404" }. Old hash links (/#contact) still work. */
export function routeFor(pathname = "/", hash = "") {
  const h = (hash || "").replace(/^#/, "");
  if ((pathname === "/" || pathname === "") && STATIC[h] && h !== "home") return { page: h, param: null };
  const p = ("/" + pathname.replace(/^\/+|\/+$/g, "") + "/").replace(/^\/\/$/, "/");
  if (p === "/") return { page: "home", param: null };
  const parts = p.split("/").filter(Boolean);
  if (parts.length === 1) {
    const page = Object.keys(STATIC).find(k => STATIC[k] === p);
    return page ? { page, param: null } : { page: "404", param: null };
  }
  if (parts.length === 2) {
    const [a, slug] = parts;
    if (a === "services") return { page: "service", param: slug };
    if (a === "blog") return { page: "post", param: slug };
    if (a === "case-studies") return { page: "case-study", param: slug };
  }
  return { page: "404", param: null };
}

/* Spread onto an <a>: real href for crawlers and new tabs, in-app navigation on a plain click. */
export function lk(nav, page, param = null) {
  return {
    href: pathFor(page, param),
    onClick: (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      nav(page, param);
    },
  };
}
