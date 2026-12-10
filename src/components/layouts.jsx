import React, { useEffect } from "react";
import { lk } from "../router.js";
import { PenTool, ArrowRight, ArrowUpRight, CheckCircle2, Clock, Calendar } from "lucide-react";
import { CtaBanner, FaqSection, ProcessSection, TestimonialsSection } from "./sections.jsx";
import { PageHero, Reveal, SectionHead, ServiceArt, shot } from "./ui.jsx";
import { PRICING_TIERS, ALL_SERVICES } from "../data/services.js";
import { BLOG_POSTS } from "../content/blog/index.js";
import { SERVICE_SEO } from "../data/serviceSeo.js";

/* Internal links between blog posts and the services they discuss. */
const TAG_SERVICES = {
  "SEO": ["search-engine-optimization", "on-page-seo", "technical-seo"],
  "AI SEO": ["ai-seo-aeo", "generative-engine-optimization", "content-marketing"],
  "Paid Ads": ["google-ads-management", "meta-ads-management", "performance-marketing"],
  "Web Design": ["website-design-development", "ui-ux-design", "wordpress-development"],
  "Local SEO": ["local-seo", "on-page-seo", "off-page-seo"],
  "Growth": ["social-media-marketing", "search-engine-optimization", "email-marketing"],
};
const servicesForTag = (tag) => (TAG_SERVICES[tag] || []).map(slug => ALL_SERVICES.find(s => s.slug === slug)).filter(Boolean);
const postsForService = (slug) => BLOG_POSTS.filter(b => (TAG_SERVICES[b.tag] || []).includes(slug));

export function ServiceLayout({ s, c, cat, related, nav }) {
  useEffect(() => { window.scrollTo(0, 0); }, [s.slug]);

  return (
    <>
      <PageHero nav={nav}
        crumbs={[{ label: "Services", page: "services" }, { label: s.name }]}
        title={<>{(SERVICE_SEO[s.slug] || {}).h1 || s.name} <span className="grad-text">{(SERVICE_SEO[s.slug] || {}).accent || "that pays for itself"}</span></>}
        lead={s.blurb} body={[c.intro, c.audience]} aside={<ServiceArt s={s} />}>
        <a className="btn btn-primary" {...lk(nav, "contact")}>Get Free Proposal <ArrowRight size={16} /></a>
        {["ai-seo-aeo", "generative-engine-optimization"].includes(s.slug)
          ? <a className="btn btn-ghost" href="/ai-visibility-checker/">Check your AI visibility free</a>
          : <a className="btn btn-ghost" {...lk(nav, "contact")}>Book Strategy Call</a>}
      </PageHero>

      <section className="section" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="wrap">
          <SectionHead eyebrow="Benefits" title={`What ${s.name.toLowerCase()} does for your business`} />
          <div className="grid-2" style={{ marginTop: 36, maxWidth: 900 }}>
            {c.benefits.map((b, i) => (
              <Reveal key={b} delay={i * 40}>
                <div className="check-row"><CheckCircle2 size={19} /><span style={{ fontSize: 15.5 }}>{b}</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What's Included" title="Every engagement includes" />
          <div className="grid-3" style={{ marginTop: 40 }}>
            {c.features.map((f, i) => (
              <Reveal key={f.t} delay={i * 50}>
                <div className="card" style={{ padding: 24 }}>
                  <h3 style={{ fontSize: 16.5, marginBottom: 8 }}>{f.t}</h3>
                  <p style={{ color: "var(--muted)", fontSize: 14.5 }}>{f.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      {c.sections && c.sections.length > 0 && (
        <section className="section-tight">
          <div className="wrap" style={{ maxWidth: 860 }}>
            {c.sections.map((sec) => (
              <Reveal key={sec.h}>
                <div style={{ marginTop: 46 }}>
                  <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-.015em", marginBottom: 14 }}>{sec.h}</h2>
                  {sec.ps.map((p, i) => <p key={i} style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: 16, marginBottom: 14 }}>{p}</p>)}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <SectionHead center eyebrow="Pricing" title="Simple plans, serious outcomes"
            lead="Indicative pricing — every proposal is scoped to your goals and market." />
          <div className="grid-3" style={{ marginTop: 44, alignItems: "stretch" }}>
            {PRICING_TIERS.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <div className={`card price-card ${p.pop ? "pop" : ""}`} style={{ height: "100%" }}>
                  {p.pop && <span className="pop-badge">MOST POPULAR</span>}
                  <h3 style={{ fontSize: 17 }}>{p.name}</h3>
                  <div className="price">{p.price}<span style={{ fontSize: 15, fontWeight: 500, color: "var(--muted)" }}>{p.per}</span></div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 11, margin: "20px 0 26px", flex: 1 }}>
                    {p.feats.map(f => <div key={f} className="check-row" style={{ fontSize: 14.5 }}><CheckCircle2 size={17} />{f}</div>)}
                  </div>
                  <a className={`btn ${p.pop ? "btn-primary" : "btn-ghost"}`} style={{ justifyContent: "center" }} {...lk(nav, "contact")}>Get started</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={c.faqs} title={`${s.name} — common questions`} />
      <TestimonialsSection />

      <section className="section-tight">
        <div className="wrap">
          {postsForService(s.slug).length > 0 && (
            <div style={{ marginBottom: 40 }}>
              <h2 style={{ fontSize: 21, marginBottom: 18 }}>Related reading</h2>
              <div className="grid-3">
                {postsForService(s.slug).slice(0, 3).map(b => (
                  <a key={b.slug} className="card card-hover svc-card" {...lk(nav, "post", b.slug)}>
                    <span className="mono" style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600 }}>{b.tag}</span>
                    <h3 style={{ fontSize: 16 }}>{b.title}</h3>
                    <span className="svc-link">Read the guide <ArrowRight size={14} /></span>
                  </a>
                ))}
              </div>
            </div>
          )}
          <h2 style={{ fontSize: 21, marginBottom: 18 }}>Related services in {cat.label}</h2>
          <div className="grid-3">
            {related.map(r => (
              <a key={r.slug} className="card card-hover svc-card" style={{ textAlign: "left" }} {...lk(nav, "service", r.slug)}>
                <span className="ic"><r.icon size={19} /></span>
                <h3 style={{ fontSize: 16 }}>{r.name}</h3>
                <span className="svc-link">View <ArrowRight size={14} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}

export function BlogLayout({ b, related, nav }) {
  useEffect(() => { window.scrollTo(0, 0); }, [b.slug]);
  const goTo = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Blog", page: "blog" }, { label: b.tag }]} title={b.title} lead={b.excerpt} />
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <Reveal>
            <div className="blog-thumb" style={{ background: b.grad, height: 220, borderRadius: 20 }}><PenTool size={44} strokeWidth={1.3} /></div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 22, flexWrap: "wrap" }}>
              <span className="avatar">{b.author.split(" ").map(w => w[0]).slice(0, 2).join("")}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{b.author}</div>
                <div className="mono" style={{ fontSize: 12, color: "var(--faint)", display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <span style={{ display: "flex", gap: 5, alignItems: "center" }}><Calendar size={12} />{b.date}</span>
                  <span style={{ display: "flex", gap: 5, alignItems: "center" }}><Clock size={12} />{b.mins} min read</span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 24px", marginTop: 28 }}>
              <div className="mono" style={{ fontSize: 11.5, letterSpacing: ".12em", color: "var(--accent)", textTransform: "uppercase", marginBottom: 10 }}>Table of contents</div>
              <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 7 }}>
                {b.sections.map(sec => (
                  <li key={sec.id}><a href={`#${sec.id}`} onClick={(e) => { e.preventDefault(); goTo(sec.id); }} style={{ color: "var(--muted)", fontSize: 14.5 }} className="toc-link">{sec.h}</a></li>
                ))}
              </ol>
            </div>
          </Reveal>
          {b.sections.map((sec, i) => (
            <Reveal key={sec.id} delay={40}>
              <div id={sec.id} style={{ marginTop: 40, scrollMarginTop: 90 }}>
                <h2 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.01em", marginBottom: 14 }}>{sec.h}</h2>
                {sec.ps.map((p, j) => <p key={j} style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: 16, marginBottom: 14 }}>{p}</p>)}
              </div>
            </Reveal>
          ))}
          <Reveal>
            <div style={{ background: "var(--grad)", borderRadius: 20, padding: "30px 32px", color: "#fff", marginTop: 46 }}>
              <h3 style={{ fontSize: 20, color: "#fff", marginBottom: 8 }}>Want this working for your business?</h3>
              <p style={{ opacity: .92, fontSize: 15, marginBottom: 18 }}>Get a free growth audit from Qulift Technologies — where you stand, what competitors are doing, and your highest-return next move.</p>
              <a className="btn" style={{ background: "#fff", color: "var(--primary)" }} {...lk(nav, "contact")}>Get Free Proposal <ArrowRight size={16} /></a>
            </div>
          </Reveal>
          {servicesForTag(b.tag).length > 0 && (
            <Reveal>
              <div style={{ marginTop: 34 }}>
                <h2 style={{ fontSize: 19, marginBottom: 14 }}>Services that put this into practice</h2>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {servicesForTag(b.tag).map(sv => (
                    <a key={sv.slug} className="btn btn-ghost btn-sm" {...lk(nav, "service", sv.slug)}>{sv.name} <ArrowRight size={14} /></a>
                  ))}
                  {b.tag === "AI SEO" && <a className="btn btn-ghost btn-sm" href="/ai-visibility-checker/">Free AI Visibility Checker <ArrowUpRight size={14} /></a>}
                  {/SEO/.test(b.tag) && <a className="btn btn-ghost btn-sm" href="/seo-audit-tool/">Free SEO Audit Tool <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap">
          <SectionHead eyebrow="Keep reading" title="Related posts" />
          <div className="grid-3" style={{ marginTop: 34 }}>
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 60}>
                <a className="card card-hover folio-card" style={{ cursor: "pointer" }} {...lk(nav, "post", r.slug)}>
                  <div className="blog-thumb" style={{ background: r.grad, height: 130 }}><PenTool size={30} strokeWidth={1.4} /></div>
                  <div className="folio-body">
                    <span className="mono" style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600 }}>{r.tag}</span>
                    <h3 style={{ fontSize: 15.5, marginTop: 6 }}>{r.title}</h3>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}

export function CaseStudyLayout({ d, others, nav }) {
  useEffect(() => { window.scrollTo(0, 0); }, [d.slug]);
  const block = { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18, padding: 28 };
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Case Studies", page: "case-studies" }, { label: d.client.name }]}
        title={<>{d.client.name} <span className="grad-text">{d.client.services.length > 2 ? d.client.services.slice(0, -1).join(", ") + " & " + d.client.services.at(-1) : d.client.services.join(" & ")} case study</span></>} lead={d.overview}>
        <a className="btn btn-primary" href={d.client.url} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={16} /></a>
        <a className="btn btn-ghost" {...lk(nav, "contact")}>Start your project</a>
      </PageHero>

      <section className="section-tight" style={{ paddingTop: 10 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <Reveal>
            <div style={{ borderRadius: 20, overflow: "hidden", border: "1px solid var(--border)", boxShadow: "var(--shadow-lg)" }}>
              <img {...shot(d.img, { eager: true, sizes: "(max-width: 1100px) 100vw, 1100px" })} fetchpriority="high" alt={`${d.client.name} website — ${d.client.services.join(", ")} by Qulift Technologies`} style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap" style={{ maxWidth: 900, display: "grid", gap: 20 }}>
          <Reveal><div style={block}>
            <h3 style={{ fontSize: 18, marginBottom: 10 }}>The challenge</h3>
            <p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: 15.5 }}>{d.challenge}</p>
          </div></Reveal>
          <Reveal delay={60}><div style={block}>
            <h3 style={{ fontSize: 18, marginBottom: 14 }}>Services provided</h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {d.client.services.map(sv => <span key={sv} className="mono" style={{ fontSize: 12, border: "1px solid var(--border)", borderRadius: 999, padding: "6px 14px", color: "var(--ink)", background: "var(--surface-2)" }}>{sv}</span>)}
            </div>
          </div></Reveal>
          <Reveal delay={90}><div style={block}>
            <h3 style={{ fontSize: 18, marginBottom: 14 }}>Our strategy</h3>
            <div style={{ display: "grid", gap: 12 }}>
              {d.strategy.map(st => <div key={st} className="check-row"><CheckCircle2 size={18} /><span style={{ fontSize: 15 }}>{st}</span></div>)}
            </div>
          </div></Reveal>
          <Reveal delay={120}><div style={block}>
            <h3 style={{ fontSize: 18, marginBottom: 14 }}>Technologies & platforms</h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {d.tech.map(tc => <span key={tc} className="mono" style={{ fontSize: 12, border: "1px solid var(--border)", borderRadius: 999, padding: "6px 14px", color: "var(--muted)" }}>{tc}</span>)}
            </div>
          </div></Reveal>
          <Reveal delay={150}><div style={{ ...block, background: d.client.grad, border: "none", color: "#fff" }}>
            <h3 style={{ fontSize: 18, marginBottom: 14, color: "#fff" }}>What changed</h3>
            <div style={{ display: "grid", gap: 12 }}>
              {d.results.map(r => <div key={r} style={{ display: "flex", gap: 11, alignItems: "flex-start" }}><CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 3 }} /><span style={{ fontSize: 15 }}>{r}</span></div>)}
            </div>
          </div></Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap">
          <SectionHead eyebrow="More work" title="Related case studies" />
          <div className="grid-3" style={{ marginTop: 34 }}>
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 60}>
                <a className="card card-hover folio-card" style={{ cursor: "pointer" }} {...lk(nav, "case-study", o.slug)}>
                  <div className="folio-thumb-wrap">
                    <span className="tag">{o.client.tag}</span>
                    <img className="folio-img" {...shot(o.img)} alt={`${o.client.name} website — ${o.client.services.join(", ")} case study`} style={{ height: 150 }} />
                  </div>
                  <div className="folio-body"><h3 style={{ fontSize: 16.5 }}>{o.client.name}</h3><span className="svc-link" style={{ marginTop: 8 }}>Read case study <ArrowRight size={15} /></span></div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}
