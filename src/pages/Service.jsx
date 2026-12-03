import React from "react";
import { ALL_SERVICES, SERVICE_CATEGORIES, serviceContent } from "../data/services.js";
import { SERVICE_CONTENT } from "../content/services/index.js";
import { ServiceLayout } from "../components/layouts.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function ServicePage({ slug, nav }) {
  const s = ALL_SERVICES.find(x => x.slug === slug) || ALL_SERVICES[0];
  const c = SERVICE_CONTENT[s.slug] || serviceContent(s);
  const cat = SERVICE_CATEGORIES.find(x => x.id === s.catId);
  const related = cat.items.filter(x => x.slug !== s.slug).slice(0, 3);
  usePageMeta(`${s.name} | ASHTECH Technologies`, s.blurb);
  return <ServiceLayout s={s} c={c} cat={cat} related={related} nav={nav} />;
}
