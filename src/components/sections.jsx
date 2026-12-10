import React, { useState, useEffect, useRef } from "react";
import { lk } from "../router.js";
import { Search, MapPin, Bot, Target, TrendingUp, Mail, ArrowRight, ArrowUpRight, Phone, Star, Quote, Plus, Minus, CheckCircle2, Send } from "lucide-react";
import { Counter, Reveal, SectionHead, shot, SocialLinks } from "./ui.jsx";

const LOGO_SIZES = {
  "/logos/dilvin-australia.png": [238, 112], "/logos/luna-de-miel.png": [111, 87], "/logos/mabel-immigration.png": [201, 54],
  "/logos/mandalin-collective-beauty.png": [570, 160], "/logos/nexo-auto-glass.png": [623, 147], "/logos/quiero-ser-italiano.png": [163, 160],
  "/logos/sky-riders-transport.png": [202, 160], "/logos/urban-craft-renovation.png": [467, 146],
};
import { CASE_STUDIES } from "../content/case-studies/index.js";
import { CLIENTS, PORTFOLIO, REVIEWS } from "../data/clients.js";
import { ALL_SERVICES, FEATURED_SERVICES, SERVICE_CATEGORIES } from "../data/services.js";
import { BUDGETS, COUNTRIES, TURNSTILE_SITE_KEY, HOME_FAQS, INDUSTRIES, KEYWORDS, PROCESS, STATS, WHY_US } from "../data/site.js";

export function SerpDemo() {
  const [kw, setKw] = useState(0);
  const [pos, setPos] = useState(3); // index in list: 3 -> 0
  useEffect(() => {
    const t = setInterval(() => {
      setPos(p => {
        if (p === 0) { setKw(k => (k + 1) % KEYWORDS.length); return 3; }
        return p - 1;
      });
    }, 1600);
    return () => clearInterval(t);
  }, []);

  const rows = [0, 1, 2, 3];
  return (
    <div className="serp" aria-hidden>
      <div className="serp-search">
        <Search size={15} />
        <span>{KEYWORDS[kw]}</span>
        <span className="serp-caret" />
      </div>
      <div className="serp-list">
        {rows.map(i => {
          const isYou = i === pos;
          return isYou ? (
            <div className="serp-row serp-you" key="you" style={{ order: i }}>
              <span className="pos mono" style={{ color: "var(--primary)", fontWeight: 700 }}>#{i + 1}</span>
              <span className="name"><span className="logo-mark" style={{ width: 24, height: 24, borderRadius: 7 }}><TrendingUp size={13} /></span> yourbrand.com</span>
              <span className="serp-badge"><ArrowUpRight size={12} /> {i === 0 ? "Rank #1" : "Climbing"}</span>
            </div>
          ) : (
            <div className="serp-row" key={i} style={{ order: i, opacity: .75 }}>
              <span className="pos">#{i + 1}</span>
              <span className="bar" style={{ maxWidth: `${70 - i * 8}%` }} />
            </div>
          );
        })}
      </div>
      <div className="serp-chart">
        <svg viewBox="0 0 300 60" width="100%" height="60">
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2453F5" /><stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity=".22" /><stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,52 C40,50 60,44 90,40 C130,34 150,30 190,20 C230,10 260,8 300,4 L300,60 L0,60 Z" fill="url(#fill)" />
          <path d="M0,52 C40,50 60,44 90,40 C130,34 150,30 190,20 C230,10 260,8 300,4" fill="none" stroke="url(#lg)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="300" cy="4" r="4" fill="#3B82F6" />
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--faint)" }} className="mono">
          <span>ORGANIC TRAFFIC</span><span style={{ color: "var(--accent)", fontWeight: 600 }}>▲ Trending up</span>
        </div>
      </div>
      <div className="serp-float" style={{ top: -18, right: -14 }}>
        <span style={{ width: 32, height: 32, borderRadius: 10, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center" }}><Target size={16} /></span>
        ROAS tracked weekly
      </div>
      <div className="serp-float" style={{ bottom: -16, left: -14, animationDelay: "1.4s" }}>
        <span style={{ width: 32, height: 32, borderRadius: 10, background: "var(--primary-soft)", color: "var(--primary)", display: "grid", placeItems: "center" }}><Bot size={16} /></span>
        Cited in AI answers
      </div>
    </div>
  );
}

export function Hero({ nav }) {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="wrap hero-grid">
        <Reveal>
          <span className="hero-pill"><span className="pulse-dot" /> USA · UK · Canada · Australia · Singapore · Finland · India</span>
          <h1>
            Digital marketing, <span className="grad-text">SEO & web development</span> agency for growing brands
          </h1>
          <p className="lead" style={{ fontSize: 18 }}>
            We help businesses in the USA, UK, Canada, Australia, Singapore, Finland and India
            win more customers through SEO and AI search visibility, Google and Meta ads,
            conversion-focused websites and marketing automation.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap" }}>
            <a className="btn btn-primary" {...lk(nav, "contact")}>Get a Free Proposal <ArrowRight size={17} /></a>
            <a className="btn btn-ghost" {...lk(nav, "services")}>Explore Services</a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><b>7</b><span>Markets served</span></div>
            <div className="hero-stat"><b>30+</b><span>Specialist services</span></div>
            <div className="hero-stat"><b>1 day</b><span>Proposal turnaround</span></div>
          </div>
        </Reveal>
        <Reveal delay={150}><SerpDemo /></Reveal>
      </div>
    </section>
  );
}

/* ============================ HOME SECTIONS ============================ */

export function LogoMarquee() {
  const logos = [...CLIENTS, ...CLIENTS];
  return (
    <section className="trusted-band">
      <div className="wrap">
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>Trusted clients</span>
          <h2 className="h2" style={{ fontSize: "clamp(22px, 3vw, 30px)", marginTop: 6 }}>
            Trusted by growing businesses <span className="grad-text">worldwide</span>
          </h2>
        </div>
        <div className="marquee">
          <div className="marquee-track" style={{ gap: 22 }}>
            {logos.map((c, i) => (
              <span className="client-chip" key={i} title={c.name}>
                <img className="client-logo" src={c.logo.replace(/\.png$/, ".webp")} alt={`${c.name} logo — Qulift Technologies client`} width={LOGO_SIZES[c.logo]?.[0]} height={LOGO_SIZES[c.logo]?.[1]} loading="lazy" decoding="async" />
                {c.logoType === "mark" && <span className="client-name">{c.name}</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const FREE_TOOLS = [
  {
    href: "/seo-audit-tool/", name: "SEO Audit Tool", cta: "Run a free SEO audit",
    text: "Get an SEO score for any page, then see exactly what to fix first to rank higher on Google.",
    tags: ["On-page SEO", "Technical SEO", "Keywords", "Content", "Backlinks"],
    button: "Run audit", label: "SEO score", score: 77, verdict: "Good, with quick wins",
    pills: [["ok", "41 passed"], ["warn", "12 warnings"], ["bad", "3 critical"]],
    bars: [["On-page", 86], ["Technical", 74], ["Content", 81], ["AI visibility", 58]],
  },
  {
    href: "/ai-visibility-checker/", name: "AI Visibility Checker", cta: "Check my AI visibility",
    text: "Find out if ChatGPT, Google AI, Perplexity, Gemini and Copilot can find, read and cite your website.",
    tags: ["GEO audit", "AEO audit", "AI crawlers", "Competitors", "Prompt ideas"],
    button: "Check", label: "AI readiness", score: 68, verdict: "Ready, with gaps to fix",
    pills: [["ok", "Crawlers allowed"], ["warn", "5 to improve"], ["bad", "1 high priority"]],
    bars: [["GEO", 72], ["AEO", 54], ["Technical", 88], ["AI crawlers", 60]],
  },
];

export function SeoToolSection() {
  return (
    <section className="section-tight seo-tool-band">
      <div className="wrap">
        <SectionHead eyebrow="Free tools" title={<>Is your website ready for <span className="grad-text">Google and AI?</span></>}
          lead="Two free reports for your website. No sign-up needed." />
        <div className="tool-grid">
          {FREE_TOOLS.map((t, i) => (
            <Reveal key={t.href} delay={i * 90}>
              <article className="seo-tool">
                <div className="seo-tool-card" aria-hidden="true">
                  <div className="seo-tool-url"><Search size={14} /><span>yourwebsite.com</span><b>{t.button}</b></div>
                  <div className="seo-tool-score">
                    <svg viewBox="0 0 120 120" width="104" height="104">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="var(--surface-2)" strokeWidth="11" />
                      <circle cx="60" cy="60" r="50" fill="none" stroke="var(--primary)" strokeWidth="11" strokeLinecap="round" strokeDasharray="314" strokeDashoffset={314 * (1 - t.score / 100)} transform="rotate(-90 60 60)" />
                      <text x="60" y="70" textAnchor="middle" fontSize="30" fontWeight="800" fill="var(--ink)" style={{ fontFamily: "var(--font-head)" }}>{t.score}</text>
                    </svg>
                    <div>
                      <div className="seo-tool-label">{t.label} (example)</div>
                      <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 17 }}>{t.verdict}</div>
                      <div className="seo-tool-pills">{t.pills.map(([c, x]) => <span className={c} key={x}>{x}</span>)}</div>
                    </div>
                  </div>
                  <div className="seo-tool-bars">
                    {t.bars.map(([n, v]) => (
                      <div key={n}><span>{n}</span><i><em style={{ width: v + "%", background: v >= 80 ? "var(--accent)" : "var(--amber)" }} /></i><b>{v}</b></div>
                    ))}
                  </div>
                </div>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <div className="seo-tool-tags">
                  {t.tags.map(x => <span key={x}><CheckCircle2 size={14} /> {x}</span>)}
                </div>
                <a className="btn btn-primary" href={t.href}>{t.cta} <ArrowRight size={17} /></a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ nav }) {
  const featured = FEATURED_SERVICES.map(f => ({ ...ALL_SERVICES.find(x => x.slug === f.slug), ...f }));
  return (
    <section className="section">
      <div className="wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap", marginBottom: 40 }}>
          <SectionHead eyebrow="Our Services" title="Everything you need to grow, under one roof"
            lead="30+ specialist services across SEO, paid ads, social media, web development and AI — combined into one accountable growth engine." />
          <Reveal delay={100}><a className="btn btn-ghost" {...lk(nav, "services")}>All services <ArrowRight size={16} /></a></Reveal>
        </div>
        <div className="feat-rail">
          {featured.map((s, i) => (
            <Reveal key={s.slug} delay={i * 70}>
              <a className="feat-card" {...lk(nav, "service", s.slug)}>
                <span className="feat-bar" style={{ background: s.grad }} />
                <span className="feat-ic" style={{ background: s.grad }}><s.icon size={24} strokeWidth={1.7} /></span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <span className="svc-link">Explore <ArrowRight size={15} /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section className="section" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="wrap">
        <SectionHead center eyebrow="Why Choose Us" title="An agency that thinks like a growth team"
          lead="We're judged on your revenue, not our reports. Here's what that looks like in practice." />
        <div className="grid-3" style={{ marginTop: 44 }}>
          {WHY_US.map((w, i) => (
            <Reveal key={w.t} delay={i * 60}>
              <div className="card why-item">
                <span className="ic"><w.icon size={20} /></span>
                <div>
                  <h3 style={{ fontSize: 16.5, marginBottom: 6 }}>{w.t}</h3>
                  <p style={{ color: "var(--muted)", fontSize: 14.5 }}>{w.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection({ nav }) {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead center eyebrow="Industries We Serve" title="Deep playbooks for your industry"
          lead="We've run growth programs across a dozen verticals — and we bring those benchmarks to your strategy." />
        <div className="grid-4" style={{ marginTop: 44 }}>
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 40}>
              <a className="card card-hover industry-chip" style={{ width: "100%", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--ink)" }} {...lk(nav, "industries")}>
                <ind.icon size={19} style={{ color: "var(--primary)" }} /> {ind.name}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="wrap">
        <SectionHead eyebrow="Our Process" title="From audit to compounding growth in four steps" />
        <div className="process" style={{ marginTop: 44 }}>
          {PROCESS.map((s, i) => (
            <Reveal key={s.t} delay={i * 90}>
              <div className="card step">
                <span className="num">STEP 0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ResultsSection() {
  return (
    <section className="section-tight">
      <div className="wrap">
        <Reveal>
          <div className="results">
            <div className="results-grid">
              {STATS.map(s => (
                <div key={s.label}>
                  <Counter n={s.n} suffix={s.suffix} decimals={s.decimals || 0} />
                  <div className="counter-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function PortfolioSection({ nav, limit = 3 }) {
  return (
    <section className="section">
      <div className="wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 40 }}>
          <SectionHead eyebrow="Portfolio" title="Recent work we're proud of" />
          <Reveal delay={100}><a className="btn btn-ghost" {...lk(nav, "portfolio")}>View portfolio <ArrowRight size={16} /></a></Reveal>
        </div>
        <div className="grid-3">
          {PORTFOLIO.slice(0, limit).map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="card card-hover folio-card">
                <div className="folio-thumb-wrap">
                  <span className="tag">{p.tag}</span>
                  <img className="folio-img" {...shot(p.img)} alt={`${p.title} website — ${p.services.join(", ")} by Qulift Technologies`} />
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
  );
}

export function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % REVIEWS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const t = REVIEWS[idx];
  return (
    <section className="section" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="wrap" style={{ maxWidth: 820 }}>
        <SectionHead center eyebrow="Reviews" title="What clients say about Qulift" lead="Reviews from clients on our Google Business Profile." />
        <Reveal delay={40}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, flexWrap: "wrap", marginTop: 24 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 999, padding: "10px 18px", boxShadow: "var(--shadow)" }}>
              <span style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 18 }}>
                <span style={{ color: "#4285F4" }}>G</span><span style={{ color: "#EA4335" }}>o</span><span style={{ color: "#FBBC05" }}>o</span><span style={{ color: "#4285F4" }}>g</span><span style={{ color: "#34A853" }}>l</span><span style={{ color: "#EA4335" }}>e</span>
              </span>
              <span style={{ fontWeight: 800, fontFamily: "var(--font-head)", fontSize: 17 }}>5.0</span>
              <span className="stars" style={{ display: "inline-flex" }}>{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</span>
            </span>
            <a className="btn btn-ghost btn-sm" href="https://share.google/unekhdzzbDgMLVeIS" target="_blank" rel="noopener noreferrer">
              See all reviews on Google <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="card tcard" style={{ marginTop: 40 }} key={idx}>
            <Quote size={30} style={{ color: "var(--primary)", opacity: .3, position: "absolute", top: 22, right: 24 }} />
            <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
            <blockquote>"{t.text}"</blockquote>
            <div className="tperson">
              <span className="avatar">{t.name.split(" ").map(w => w[0]).join("")}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                <div style={{ color: "var(--muted)", fontSize: 13.5 }}>{t.role} · Google review</div>
              </div>
            </div>
          </div>
          <div className="dots">
            {REVIEWS.map((_, i) => (
              <button key={i} className={`dot ${i === idx ? "on" : ""}`} onClick={() => setIdx(i)} aria-label={`Testimonial ${i + 1}`} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CaseStudiesSection({ nav, limit = 2 }) {
  return (
    <section className="section">
      <div className="wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 40 }}>
          <SectionHead eyebrow="Case Studies" title="Proof, not promises" />
          <Reveal delay={100}><a className="btn btn-ghost" {...lk(nav, "case-studies")}>All case studies <ArrowRight size={16} /></a></Reveal>
        </div>
        <div className="grid-2">
          {CASE_STUDIES.slice(0, limit).map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <a className="card card-hover" style={{ padding: 30, height: "100%", display: "flex", flexDirection: "column", gap: 12, cursor: "pointer" }} {...lk(nav, "case-study", c.slug)}>
                <span className="mono" style={{ fontSize: 11.5, letterSpacing: ".1em", color: "var(--accent)", textTransform: "uppercase" }}>{c.tag}</span>
                <h3 style={{ fontSize: 21 }}>{c.title}</h3>
                <p style={{ color: "var(--muted)", fontSize: 15, flex: 1 }}>{c.desc}</p>
                <div style={{ borderTop: "1px dashed var(--border)", paddingTop: 16 }}>
                  <span className="svc-link">Read case study <ArrowRight size={15} /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ faqs = HOME_FAQS, title = "Frequently asked questions", lead, showMore, nav }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="wrap" style={{ maxWidth: 780 }}>
        <SectionHead center eyebrow="FAQs" title={title} lead={lead} />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 40 }}>
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <div className="faq-item">
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  {f.q} {open === i ? <Minus size={18} style={{ flexShrink: 0, color: "var(--primary)" }} /> : <Plus size={18} style={{ flexShrink: 0, color: "var(--faint)" }} />}
                </button>
                <div className={`faq-a ${open === i ? "open" : ""}`}><p>{f.a}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        {showMore && nav && (
          <Reveal delay={80}>
            <div style={{ textAlign: "center", marginTop: 34 }}>
              <a className="btn btn-ghost" {...lk(nav, "faq")}>Show More FAQs <ArrowRight size={16} /></a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function CtaBanner({ nav }) {
  return (
    <section className="section-tight">
      <div className="wrap">
        <Reveal>
          <div className="cta">
            <h2>Ready to turn your website into your best salesperson?</h2>
            <p>Get a free growth audit — we'll show you exactly where your traffic, leads, and revenue are leaking, and how to fix it.</p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
              <a className="btn btn-primary" {...lk(nav, "contact")}>Get Free Proposal <ArrowRight size={16} /></a>
              <a className="btn btn-ghost" {...lk(nav, "contact")}>Book Strategy Call <Phone size={15} /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================ CONTACT FORM ============================ */

/* Cloudflare Turnstile: loads the widget script once, only on pages that show the form.
   "interaction-only" keeps it invisible unless Cloudflare needs the visitor to click. If verification keeps
   failing (some extensions and privacy settings cause error 300xxx), `failed` lets the enquiry go through anyway
   so a real lead is never blocked; the server marks those leads as unverified. */
function useTurnstile(ref) {
  const [token, setToken] = useState("");
  const [failed, setFailed] = useState(false);
  const tokenRef = useRef("");
  const widget = useRef(null);
  const keep = (t) => { tokenRef.current = t || ""; setToken(t || ""); if (t) setFailed(false); };
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !ref.current) return;
    let cancelled = false;
    const render = () => {
      if (cancelled || !ref.current || widget.current != null) return;
      const theme = ref.current.closest("[data-theme]")?.getAttribute("data-theme") === "dark" ? "dark" : "light";
      widget.current = window.turnstile.render(ref.current, {
        sitekey: TURNSTILE_SITE_KEY, theme, size: "flexible", appearance: "interaction-only",
        retry: "auto", "retry-interval": 3000, "refresh-expired": "auto",
        callback: keep, "expired-callback": () => keep(""),
        "error-callback": () => { keep(""); setFailed(true); },
        "unsupported-callback": () => setFailed(true),
      });
    };
    if (window.turnstile) render();
    else {
      window.__tsQueue = window.__tsQueue || [];
      window.__tsQueue.push(render);
      if (!document.getElementById("cf-turnstile-js")) {
        window.__tsLoaded = () => (window.__tsQueue || []).splice(0).forEach(fn => fn());
        const sc = document.createElement("script");
        sc.id = "cf-turnstile-js"; sc.async = true; sc.defer = true;
        sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__tsLoaded";
        sc.onerror = () => setFailed(true);
        document.head.appendChild(sc);
      }
    }
    return () => { cancelled = true; if (widget.current != null && window.turnstile) { window.turnstile.remove(widget.current); widget.current = null; } };
  }, [ref]);
  const reset = () => { keep(""); if (widget.current != null && window.turnstile) window.turnstile.reset(widget.current); };
  // Wait briefly for a token that is still being issued; resolves "" if none arrives.
  const waitForToken = async (ms = 6000) => {
    const end = Date.now() + ms;
    while (!tokenRef.current && Date.now() < end) await new Promise(r => setTimeout(r, 250));
    return tokenRef.current;
  };
  return { token, failed, reset, waitForToken };
}

const SEND_ERRORS = {
  captcha: "The security check didn't pass. Please tick the box above if shown, then send again.",
  invalid: "Add your name, a valid email, and the service you need — then send again.",
};

export function ContactForm({ compact }) {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", country: "", service: "", budget: "", details: "", website: "" });
  const [sent, setSent] = useState(null); // "proposal" | "call"
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const tsRef = useRef(null);
  const ts = useTurnstile(tsRef);
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (kind) => {
    const errs = {};
    if (!form.name.trim()) errs.name = true;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = true;
    if (!form.service) errs.service = true;
    setErrors(errs); setSendError("");
    if (Object.keys(errs).length || sending) return;
    setSending(true);
    try {
      const turnstileToken = TURNSTILE_SITE_KEY ? (ts.token || await ts.waitForToken(ts.failed ? 0 : 6000)) : "";
      const r = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, kind, page: location.pathname, turnstileToken, turnstileFailed: !!TURNSTILE_SITE_KEY && !turnstileToken }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || "send_failed");
      setSent(kind);
      (window.dataLayer = window.dataLayer || []).push({ event: "generate_lead", form_kind: kind, service: form.service });
    } catch (e) {
      setSendError(SEND_ERRORS[e.message] || "Sorry, your enquiry couldn't be sent. Please try again in a minute, or message us on LinkedIn.");
      ts.reset();
    } finally { setSending(false); }
  };

  if (sent) {
    return (
      <div className="card" style={{ padding: 44, textAlign: "center" }}>
        <span style={{ width: 62, height: 62, borderRadius: "50%", background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", margin: "0 auto 18px" }}>
          <CheckCircle2 size={30} />
        </span>
        <h3 style={{ fontSize: 22, marginBottom: 8 }}>{sent === "call" ? "Strategy call requested" : "Proposal request received"}</h3>
        <p style={{ color: "var(--muted)", maxWidth: 420, margin: "0 auto" }}>
          Thanks, {form.name.split(" ")[0]}. We've emailed a confirmation to {form.email}, and our team will contact you within 24 hours
          {sent === "call" ? " to schedule your call." : " to discuss your proposal."}
        </p>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: compact ? 26 : 34, position: "relative" }}>
      <div className="form-grid">
        <div className="field">
          <label>Name *</label>
          <input className="input" style={errors.name ? { borderColor: "#E5484D" } : {}} value={form.name} onChange={set("name")} placeholder="Your full name" />
        </div>
        <div className="field">
          <label>Company</label>
          <input className="input" value={form.company} onChange={set("company")} placeholder="Company name" />
        </div>
        <div className="field">
          <label>Email *</label>
          <input className="input" type="email" style={errors.email ? { borderColor: "#E5484D" } : {}} value={form.email} onChange={set("email")} placeholder="you@company.com" />
        </div>
        <div className="field">
          <label>Phone</label>
          <input className="input" value={form.phone} onChange={set("phone")} placeholder="Phone with country code" />
        </div>
        <div className="field">
          <label>Country</label>
          <select className="select" value={form.country} onChange={set("country")}>
            <option value="">Select country</option>
            {COUNTRIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Service required *</label>
          <select className="select" style={errors.service ? { borderColor: "#E5484D" } : {}} value={form.service} onChange={set("service")}>
            <option value="">Select a service</option>
            {SERVICE_CATEGORIES.map(cat => (
              <optgroup key={cat.id} label={cat.label}>
                {cat.items.map(it => <option key={it.slug}>{it.name}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="field" style={{ gridColumn: "1 / -1" }}>
          <label>Monthly marketing budget</label>
          <select className="select" value={form.budget} onChange={set("budget")}>
            <option value="">Select a range</option>
            {BUDGETS.map(b => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="field" style={{ gridColumn: "1 / -1" }}>
          <label>Project details</label>
          <textarea className="textarea" rows={4} value={form.details} onChange={set("details")} placeholder="Tell us about your goals, timeline, and current challenges…" />
        </div>
      </div>
      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label>
      </div>
      {TURNSTILE_SITE_KEY && <div ref={tsRef} style={{ marginTop: 14 }} />}
      {Object.keys(errors).length > 0 && (
        <p style={{ color: "#E5484D", fontSize: 13.5, marginTop: 12 }}>{SEND_ERRORS.invalid}</p>
      )}
      {sendError && <p role="alert" style={{ color: "#E5484D", fontSize: 13.5, marginTop: 12 }}>{sendError}</p>}
      <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
        <button className="btn btn-primary" disabled={sending} onClick={() => submit("proposal")}>{sending ? "Sending…" : <>Get Free Proposal <Send size={15} /></>}</button>
        <button className="btn btn-ghost" disabled={sending} onClick={() => submit("call")}>Book Strategy Call <Phone size={15} /></button>
      </div>
      <p style={{ fontSize: 12.5, color: "var(--faint)", marginTop: 14 }}>We reply within 24 hours. Your details are used only to answer your enquiry — see our <a href="/privacy-policy/" style={{ color: "inherit", textDecoration: "underline" }}>privacy policy</a>.</p>
    </div>
  );
}

export function ContactSection() {
  return (
    <section className="section" id="contact-section">
      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 48, alignItems: "start" }}>
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="h2">Tell us where you want to grow</h2>
          <p className="lead">Share a few details and our team will contact you within 24 hours with a custom proposal — including channel recommendations, timelines, and forecasted outcomes.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 30 }}>
            {[
              { icon: Mail, t: "hello@qulift.com" },
              { icon: MapPin, t: "Serving the USA, UK, Canada, Australia, Singapore, Finland & India" },
            ].map(r => (
              <div key={r.t} style={{ display: "flex", gap: 12, alignItems: "center", color: "var(--muted)", fontSize: 15 }}>
                <span style={{ width: 38, height: 38, borderRadius: 11, background: "var(--primary-soft)", color: "var(--primary)", display: "grid", placeItems: "center" }}><r.icon size={17} /></span>
                {r.t}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 10 }}>Follow Qulift</div>
            <SocialLinks />
          </div>
        </Reveal>
        <Reveal delay={120}><ContactForm /></Reveal>
      </div>
    </section>
  );
}

/* ============================ FOOTER ============================ */
