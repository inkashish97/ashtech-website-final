import React from "react";
import { CASE_DETAILS } from "../content/case-studies/index.js";
import { CaseStudyLayout } from "../components/layouts.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function CaseStudyPage({ slug, nav }) {
  const d = CASE_DETAILS.find(x => x.slug === slug) || CASE_DETAILS[0];
  const others = CASE_DETAILS.filter(x => x.slug !== d.slug).slice(0, 3);
  usePageMeta(`${d.client.name} Case Study | ASHTECH Technologies`, d.overview);
  return <CaseStudyLayout d={d} others={others} nav={nav} />;
}
