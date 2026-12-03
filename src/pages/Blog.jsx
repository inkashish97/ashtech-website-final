import React from "react";
import { PenTool, ArrowRight, Calendar } from "lucide-react";
import { CtaBanner } from "../components/sections.jsx";
import { PageHero, Reveal } from "../components/ui.jsx";
import { BLOG_POSTS } from "../content/blog/index.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function BlogPage({ nav }) {
  usePageMeta("Blog | ASHTECH Technologies", "Playbooks, teardowns, and field notes on SEO, paid media, web design, and AI marketing.");
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Blog" }]} title="The ASHTECH Technologies growth journal"
        lead="Playbooks, teardowns, and field notes from the frontlines of SEO, paid media, and AI marketing." />
      <section className="section-tight">
        <div className="wrap">
          <div className="grid-3">
            {BLOG_POSTS.map((b, i) => (
              <Reveal key={b.slug} delay={i * 50}>
                <div className="card card-hover folio-card" style={{ cursor: "pointer" }} onClick={() => nav("post", b.slug)}>
                  <div className="blog-thumb" style={{ background: b.grad }}><PenTool size={38} strokeWidth={1.4} /></div>
                  <div className="folio-body">
                    <div style={{ display: "flex", gap: 12, fontSize: 12.5, color: "var(--faint)", marginBottom: 10, alignItems: "center", flexWrap: "wrap" }} className="mono">
                      <span style={{ color: "var(--accent)", fontWeight: 600 }}>{b.tag}</span>
                      <span style={{ display: "flex", gap: 5, alignItems: "center" }}><Calendar size={12} />{b.date}</span>
                      <span>{b.mins} min read</span>
                    </div>
                    <h3 style={{ fontSize: 16.5 }}>{b.title}</h3>
                    <p style={{ marginTop: 8 }}>{b.excerpt}</p>
                    <span className="svc-link" style={{ marginTop: 10 }}>Read article <ArrowRight size={15} /></span>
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
