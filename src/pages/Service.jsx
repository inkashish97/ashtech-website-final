import React, { useEffect, useState } from "react";
import { ALL_SERVICES, SERVICE_CATEGORIES } from "../data/services.js";
import { getServiceContent, loadServiceContent } from "../content/services/loader.js";
import { ServiceLayout, LoadingPage } from "../components/layouts.jsx";

export function ServicePage({ slug, nav, onContent }) {
  const s = ALL_SERVICES.find(x => x.slug === slug) || ALL_SERVICES[0];
  const [, tick] = useState(0);
  useEffect(() => {
    if (getServiceContent(s.slug)) return;
    let live = true;
    loadServiceContent(s.slug).then(() => { if (live) { tick(n => n + 1); onContent && onContent(); } });
    return () => { live = false; };
  }, [s.slug]);
  const c = getServiceContent(s.slug);
  const cat = SERVICE_CATEGORIES.find(x => x.id === s.catId);
  // Link every sibling service in the category (not just three), so no service page is left with a single inbound link.
  const related = cat.items.filter(x => x.slug !== s.slug);
  if (!c) return <LoadingPage title={s.name} lead={s.blurb} />;
  return <ServiceLayout s={s} c={c} cat={cat} related={related} nav={nav} />;
}
