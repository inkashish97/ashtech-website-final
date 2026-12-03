import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CtaBanner } from "../components/sections.jsx";
import { PageHero, Reveal } from "../components/ui.jsx";
import { PORTFOLIO } from "../data/clients.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function PortfolioPage({ nav }) {
  usePageMeta("Portfolio | ASHTECH Technologies", "Real projects for real clients \u2014 websites, SEO, and social media campaigns delivered by ASHTECH Technologies.");
  const tags = ["All", ...new Set(PORTFOLIO.map(p => p.tag))];
  const [tag, setTag] = useState("All");
  const items = tag === "All" ? PORTFOLIO : PORTFOLIO.filter(p => p.tag === tag);
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Portfolio" }]} title="Work that works"
        lead="Real projects for real clients — websites, SEO, and social media campaigns delivered by ASHTECH Technologies." />
      <section className="section-tight">
        <div className="wrap">
          <div className="tabbar">
            {tags.map(t => <button key={t} className={`tab ${tag === t ? "on" : ""}`} onClick={() => setTag(t)}>{t}</button>)}
          </div>
          <div className="grid-3">
            {items.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <div className="card card-hover folio-card">
                  <div className="folio-thumb-wrap">
                    <span className="tag">{p.tag}</span>
                    <img className="folio-img" src={p.img} alt={p.title + " website screenshot"} loading="lazy" />
                  </div>
                  <div className="folio-body">
                    <h3>{p.title}</h3><p>{p.desc}</p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "12px 0 4px" }}>
                      {p.services.map(sv => <span key={sv} className="mono" style={{ fontSize: 11, border: "1px solid var(--border)", borderRadius: 999, padding: "4px 10px", color: "var(--muted)" }}>{sv}</span>)}
                    </div>
                    <a className="svc-link" href={p.url} target="_blank" rel="noopener noreferrer" style={{ marginTop: 8 }}>Visit website <ArrowUpRight size={15} /></a>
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
