import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Nav, Footer, Floaters } from "./components/layout.jsx";
import { HomePage } from "./pages/Home.jsx";
import { ServicesIndexPage } from "./pages/ServicesIndex.jsx";
import { ServicePage } from "./pages/Service.jsx";
import { AboutPage } from "./pages/About.jsx";
import { PortfolioPage } from "./pages/Portfolio.jsx";
import { CaseStudiesPage } from "./pages/CaseStudies.jsx";
import { CaseStudyPage } from "./pages/CaseStudy.jsx";
import { IndustriesPage } from "./pages/Industries.jsx";
import { BlogPage } from "./pages/Blog.jsx";
import { BlogPostPage } from "./pages/BlogPost.jsx";
import { FaqPage } from "./pages/Faq.jsx";
import { ContactPage } from "./pages/Contact.jsx";
import { LegalPage } from "./pages/Legal.jsx";
import { CookieBanner } from "./components/consent.jsx";
import { HolidayBanner, ProposalPopup, Snow } from "./components/holiday.jsx";

import { pathFor, routeFor, lk } from "./router.js";
import { getSeo, routeExists, NOT_FOUND_SEO } from "./seo/meta.js";
import { useSeo } from "./seo/useSeo.js";

function NotFoundPage({ nav }) {
  return (
    <section className="section" style={{ minHeight: "60vh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div className="wrap">
        <p className="mono" style={{ color: "var(--accent)", letterSpacing: ".12em" }}>404</p>
        <h1 style={{ margin: "10px 0 14px" }}>This page doesn't exist</h1>
        <p style={{ color: "var(--muted)", maxWidth: 520, margin: "0 auto 26px" }}>The link may be old or mistyped. Try one of these instead:</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a className="btn btn-primary" {...lk(nav, "home")}>Home</a>
          <a className="btn btn-ghost" {...lk(nav, "services")}>Services</a>
          <a className="btn btn-ghost" {...lk(nav, "blog")}>Blog</a>
          <a className="btn btn-ghost" {...lk(nav, "contact")}>Contact</a>
        </div>
      </div>
    </section>
  );
}

function resolve(route) {
  return route.page !== "404" && routeExists(route) ? route : { page: "404", param: null };
}

export default function App({ initialRoute }) {
  const [theme, setTheme] = useState("light");
  const [route, setRoute] = useState(() => resolve(initialRoute || routeFor(window.location.pathname, window.location.hash)));

  useEffect(() => {
    // Move old hash links (/#contact) to their real URL.
    if (window.location.hash && route.page !== "home" && route.page !== "404" && window.location.pathname === "/")
      window.history.replaceState(null, "", pathFor(route.page, route.param));
    const onPop = () => setRoute(resolve(routeFor(window.location.pathname, window.location.hash)));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const nav = useCallback((page, param = null) => {
    const path = pathFor(page, param);
    if (window.location.pathname !== path) window.history.pushState(null, "", path);
    setRoute(resolve({ page, param }));
    window.scrollTo({ top: 0 });
  }, []);

  const { page, param } = route;
  // Bumped when a lazily loaded service page finishes loading, so its FAQ schema is added to <head>.
  const [contentTick, setContentTick] = useState(0);
  const bumpContent = useCallback(() => setContentTick(t => t + 1), []);
  const seo = useMemo(() => (page === "404" ? NOT_FOUND_SEO : getSeo(route)), [page, param, contentTick]);
  useSeo(seo);

  return (
    <div className="ne-root" data-theme={theme}>
      <HolidayBanner nav={nav} />
      <Nav nav={nav} page={page} theme={theme} setTheme={setTheme} />
      <main id="main">
        {page === "home" && <HomePage nav={nav} />}
        {page === "services" && <ServicesIndexPage nav={nav} />}
        {page === "service" && <ServicePage slug={param} nav={nav} onContent={bumpContent} />}
        {page === "about" && <AboutPage nav={nav} />}
        {page === "portfolio" && <PortfolioPage nav={nav} />}
        {page === "case-studies" && <CaseStudiesPage nav={nav} />}
        {page === "industries" && <IndustriesPage nav={nav} />}
        {page === "blog" && <BlogPage nav={nav} />}
        {page === "post" && <BlogPostPage slug={param} nav={nav} onContent={bumpContent} />}
        {page === "case-study" && <CaseStudyPage slug={param} nav={nav} onContent={bumpContent} />}
        {page === "faq" && <FaqPage nav={nav} />}
        {page === "contact" && <ContactPage nav={nav} />}
        {["privacy-policy", "terms", "cookie-policy"].includes(page) && <LegalPage slug={page} nav={nav} />}
        {page === "404" && <NotFoundPage nav={nav} />}
      </main>
      <Footer nav={nav} />
      <Floaters nav={nav} />
      <CookieBanner nav={nav} />
      <ProposalPopup nav={nav} page={page} />
      <Snow />
    </div>
  );
}
