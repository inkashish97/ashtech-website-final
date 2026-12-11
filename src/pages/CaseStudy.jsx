import React from "react";
import { CASE_DETAILS } from "../content/case-studies/index.js";
import { useContent } from "../content/pages.js";
import { CaseStudyLayout, LoadingPage } from "../components/layouts.jsx";

export function CaseStudyPage({ slug, nav, onContent }) {
  const meta = CASE_DETAILS.find(x => x.slug === slug) || CASE_DETAILS[0];
  const d = useContent("case-study", meta.slug, onContent);
  const others = CASE_DETAILS.filter(x => x.slug !== meta.slug);
  // Closest matches first: clients who used the same services.
  const score = (o) => o.client.services.filter(x => meta.client.services.includes(x)).length;
  const related = [...others].sort((a, b) => score(b) - score(a)).slice(0, 3);
  if (!d) return <LoadingPage title={meta.client.name} lead={meta.overview} />;
  return <CaseStudyLayout d={d} others={related} nav={nav} />;
}
