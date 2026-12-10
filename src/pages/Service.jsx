import React, { useEffect, useState } from "react";
import { ALL_SERVICES, SERVICE_CATEGORIES, serviceContent } from "../data/services.js";
import { getServiceContent, hasServiceContent, loadServiceContent } from "../content/services/loader.js";
import { ServiceLayout } from "../components/layouts.jsx";

export function ServicePage({ slug, nav, onContent }) {
  const s = ALL_SERVICES.find(x => x.slug === slug) || ALL_SERVICES[0];
  const [c, setC] = useState(() => getServiceContent(s.slug) || (hasServiceContent(s.slug) ? null : serviceContent(s)));
  useEffect(() => {
    let live = true;
    const ready = getServiceContent(s.slug);
    if (ready) { setC(ready); return; }
    if (!hasServiceContent(s.slug)) { setC(serviceContent(s)); return; }
    setC(null);
    loadServiceContent(s.slug).then(x => { if (live) { setC(x || serviceContent(s)); onContent && onContent(); } });
    return () => { live = false; };
  }, [s.slug]);
  const cat = SERVICE_CATEGORIES.find(x => x.id === s.catId);
  // Link every sibling service in the category (not just three), so no service page is left with a single inbound link.
  const related = cat.items.filter(x => x.slug !== s.slug);
  if (!c) {
    return (
      <section className="page-hero" aria-busy="true">
        <div className="hero-bg" />
        <div className="wrap" style={{ position: "relative", minHeight: "60vh" }}>
          <h1 className="h1">{s.name}</h1>
          <p className="lead">{s.blurb}</p>
        </div>
      </section>
    );
  }
  return <ServiceLayout s={s} c={c} cat={cat} related={related} nav={nav} />;
}
