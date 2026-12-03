import React from "react";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "../components/sections.jsx";
import { PageHero, Reveal } from "../components/ui.jsx";
import { CASE_DETAILS } from "../content/case-studies/index.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function CaseStudiesPage({ nav }) {
  usePageMeta("Case Studies | ASHTECH Technologies", "Detailed looks at the work we've delivered \u2014 the challenge, the strategy, and what changed.");
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Case Studies" }]} title="Real projects, real outcomes"
        lead="Detailed looks at the work we've delivered for our clients — the challenge, the strategy, and what changed." />
      <section className="section-tight">
        <div className="wrap">
          <div className="grid-2">
            {CASE_DETAILS.map((d, i) => (
              <Reveal key={d.slug} delay={i * 60}>
                <div className="card card-hover" style={{ overflow: "hidden", height: "100%", display: "flex", flexDirection: "column", cursor: "pointer" }} onClick={() => nav("case-study", d.slug)}>
                  <div className="folio-thumb-wrap" style={{ borderRadius: "17px 17px 0 0" }}>
                    <span className="tag">{d.client.tag}</span>
                    <img className="folio-img" src={d.img} alt={d.client.name + " website screenshot"} loading="lazy" style={{ height: 220 }} />
                  </div>
                  <div style={{ padding: "20px 26px 0", fontFamily: "Sora", fontWeight: 800, fontSize: 22, letterSpacing: "-.01em" }}>{d.client.name}</div>
                  <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {d.client.services.map(sv => <span key={sv} className="mono" style={{ fontSize: 11, border: "1px solid var(--border)", borderRadius: 999, padding: "4px 10px", color: "var(--muted)" }}>{sv}</span>)}
                    </div>
                    <p style={{ color: "var(--muted)", fontSize: 14.5, flex: 1 }}>{d.overview}</p>
                    <span className="svc-link">Read case study <ArrowRight size={15} /></span>
                  </div>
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
