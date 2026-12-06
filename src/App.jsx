import React, { useState, useEffect, useCallback } from "react";
import { TrendingUp } from "lucide-react";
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

export default function App() {
  const [theme, setTheme] = useState("light");
  const [route, setRoute] = useState(() => {
    // Lets other pages (e.g. the SEO Audit Tool) link to /#contact, /#services, ...
    const h = window.location.hash.slice(1);
    return ["services", "about", "portfolio", "case-studies", "industries", "blog", "faq", "contact"].includes(h) ? { page: h, param: null } : { page: "home", param: null };
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 1400); return () => clearTimeout(t); }, []);

  const nav = useCallback((page, param = null) => {
    setRoute({ page, param });
    window.scrollTo({ top: 0 });
  }, []);

  const { page, param } = route;
  return (
    <div className="ne-root" data-theme={theme}>
      {loading && (
        <div className="loading-screen">
          <div style={{ textAlign: "center" }}>
            <div className="load-mark" style={{ margin: "0 auto 16px" }}><TrendingUp size={28} /></div>
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 20 }}>ASHTECH<span style={{ color: "var(--accent)" }}> Technologies</span></div>
          </div>
        </div>
      )}
      <Nav nav={nav} page={page} theme={theme} setTheme={setTheme} />
      <main>
        {page === "home" && <HomePage nav={nav} />}
        {page === "services" && <ServicesIndexPage nav={nav} />}
        {page === "service" && <ServicePage slug={param} nav={nav} />}
        {page === "about" && <AboutPage nav={nav} />}
        {page === "portfolio" && <PortfolioPage nav={nav} />}
        {page === "case-studies" && <CaseStudiesPage nav={nav} />}
        {page === "industries" && <IndustriesPage nav={nav} />}
        {page === "blog" && <BlogPage nav={nav} />}
        {page === "post" && <BlogPostPage slug={param} nav={nav} />}
        {page === "case-study" && <CaseStudyPage slug={param} nav={nav} />}
        {page === "faq" && <FaqPage nav={nav} />}
        {page === "contact" && <ContactPage nav={nav} />}
      </main>
      <Footer nav={nav} />
      <Floaters nav={nav} />
    </div>
  );
}
