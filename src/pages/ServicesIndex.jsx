import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "../components/sections.jsx";
import { PageHero, Reveal } from "../components/ui.jsx";
import { SERVICE_CATEGORIES } from "../data/services.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function ServicesIndexPage({ nav }) {
  usePageMeta("Our Services | ASHTECH Technologies", "SEO, paid advertising, social media, website design & development, graphic design, and AI automation \u2014 one accountable growth engine.");
  const [filter, setFilter] = useState("all");
  const cats = filter === "all" ? SERVICE_CATEGORIES : SERVICE_CATEGORIES.filter(c => c.id === filter);
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Services" }]} title="Services built to compound"
        lead="Thirty specialized services, one accountable team. Pick a discipline or explore the full stack." />
      <section className="section-tight">
        <div className="wrap">
          <div className="tabbar">
            <button className={`tab ${filter === "all" ? "on" : ""}`} onClick={() => setFilter("all")}>All</button>
            {SERVICE_CATEGORIES.map(c => (
              <button key={c.id} className={`tab ${filter === c.id ? "on" : ""}`} onClick={() => setFilter(c.id)}>{c.label}</button>
            ))}
          </div>
          {cats.map(cat => (
            <div key={cat.id} style={{ marginBottom: 48 }}>
              <h2 style={{ fontSize: 22, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 36, height: 36, borderRadius: 11, background: "var(--primary-soft)", color: "var(--primary)", display: "grid", placeItems: "center" }}><cat.icon size={18} /></span>
                {cat.label}
              </h2>
              <div className="grid-3">
                {cat.items.map((s, i) => (
                  <Reveal key={s.slug} delay={i * 40}>
                    <button className="card card-hover svc-card" style={{ width: "100%", textAlign: "left" }} onClick={() => nav("service", s.slug)}>
                      <span className="ic"><s.icon size={20} /></span>
                      <h3>{s.name}</h3>
                      <p>{s.blurb}</p>
                      <span className="svc-link">Learn more <ArrowRight size={15} /></span>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}

/* ---- Service detail page (data-driven template for all 30+ services) ---- */
