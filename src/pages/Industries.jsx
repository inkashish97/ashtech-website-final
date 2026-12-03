import React from "react";
import { CtaBanner } from "../components/sections.jsx";
import { PageHero, Reveal } from "../components/ui.jsx";
import { INDUSTRIES } from "../data/site.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function IndustriesPage({ nav }) {
  usePageMeta("Industries We Serve | ASHTECH Technologies", "Digital marketing expertise across ecommerce, SaaS, healthcare, real estate, and more.");
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Industries" }]} title="Industry playbooks, not generic templates"
        lead="Every vertical has its own buying journey, regulations, and benchmarks. We've built programs for these twelve." />
      <section className="section-tight">
        <div className="wrap">
          <div className="grid-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 40}>
                <div className="card card-hover" style={{ padding: 26 }}>
                  <span style={{ width: 46, height: 46, borderRadius: 13, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", marginBottom: 14 }}><ind.icon size={21} /></span>
                  <h3 style={{ fontSize: 17.5, marginBottom: 6 }}>{ind.name}</h3>
                  <p style={{ color: "var(--muted)", fontSize: 14.5 }}>Channel benchmarks, proven funnels, and compliance-aware campaigns tailored to {ind.name.toLowerCase()}.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}
