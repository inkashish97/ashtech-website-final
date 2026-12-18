/* Homepage sections. ResultsSection, ProcessSection and WhySection are also used on other pages. */
import React, { useState } from "react";
import { lk } from "../router.js";
import { Search, Sparkles, Bell, Bot, Check, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal, SectionHead, shot } from "./ui.jsx";
import { CLIENTS, visitUrl } from "../data/clients.js";
import { PILLARS, PROCESS, STATS, WHY_US } from "../data/site.js";
import { CASE_DETAILS } from "../content/case-studies/index.js";

const LOGO_SIZES = {
  "/logos/dilvin-australia.png": [238, 112], "/logos/luna-de-miel.png": [111, 87], "/logos/mabel-immigration.png": [201, 54],
  "/logos/mandalin-collective-beauty.png": [570, 160], "/logos/nexo-auto-glass.png": [623, 147], "/logos/quiero-ser-italiano.png": [163, 160],
  "/logos/sky-riders-transport.png": [202, 160], "/logos/urban-craft-renovation.png": [467, 146],
};

/* Real results of running both tools on qulift.com. To refresh: run each tool, then update the scores and the two images in public/shots/. Never put invented scores here. */
const TOOLS = [
  {
    id: "seo", href: "/seo-audit-tool/", name: "SEO Audit Tool", tab: "SEO audit", icon: Search, button: "Audit my site",
    text: "Enter a page address to get its SEO score and a list of fixes, with the most important first.",
    score: 89, bars: [["On-page SEO", 95], ["Technical SEO", 98], ["Content", 86], ["AI visibility", 98]],
    img: "/shots/seo-audit-report.webp", alt: "SEO Audit Tool report for qulift.com: overall score 89, 57 checks passed, 12 warnings and 3 critical",
    get: ["SEO score across nine areas", "Fix list in priority order", "Keyword and content checks", "PDF report to share"],
    paid: "Want it fixed for you? Our SEO team can do the work.", service: "search-engine-optimization",
  },
  {
    id: "ai", href: "/ai-visibility-checker/", name: "AI Visibility Checker", tab: "AI visibility", icon: Bot, button: "Check my site",
    text: "See whether ChatGPT, Google AI, Gemini and Perplexity can find, read and cite your website.",
    score: 93, bars: [["GEO", 93], ["AEO", 82], ["Technical", 100], ["AI crawler access", 100]],
    img: "/shots/ai-visibility-report.webp", alt: "AI Visibility Checker report for qulift.com: readiness 93, GEO 93, AEO 82, technical 100, AI crawlers 100",
    get: ["AI readiness score", "AI crawler access check", "Prompts to test your brand with", "Competitor comparison"],
    paid: "Want to be cited more often? Our AI search team can help.", service: "generative-engine-optimization",
  },
];

/* The screen recorder has no website to check, so its card opens the tool instead of showing a form.
   The picture is a real screenshot of /screen-recorder/. */
const RECORDER = {
  id: "recorder", href: "/screen-recorder/", name: "Screen Recorder",
  text: "Record your screen, voice and camera in your browser, then trim, compress or download an MP4.",
  img: "/shots/screen-recorder.webp", alt: "Qulift Screen Recorder: a Start recording button with microphone, computer sound and camera switches",
  get: ["No sign-up and no watermark", "Saves while you record", "Trim, compress, MP4 and GIF tools", "Your video never leaves your device"],
};

/* A plain GET form, so it works before the page's JavaScript loads. Each tool reads ?url= and starts by itself. */
function ToolForm({ tool, id }) {
  return (
    <form className="tool-form" action={tool.href} method="get">
      <label className="sr-only" htmlFor={id}>Your website address</label>
      <input id={id} className="input" name="url" type="text" inputMode="url" autoComplete="url" placeholder="yourwebsite.com" required />
      <button className="btn btn-primary" type="submit">{tool.button}</button>
    </form>
  );
}

/* ============================ HERO ============================ */

function HeroTool() {
  const [id, setId] = useState("seo");
  const t = TOOLS.find(x => x.id === id);
  return (
    <div className="hero-tool">
      <h2>Check your website now</h2>
      <div className="seg" role="group" aria-label="Choose a check">
        {TOOLS.map(x => (
          <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}><x.icon size={16} aria-hidden="true" /> {x.tab}</button>
        ))}
      </div>
      <ToolForm tool={t} id="hero-url" />
      <p className="hint">Free. No sign-up.</p>
      <div className="hero-report">
        <div className="hero-report-head">
          <div><b>Our own report</b><span>Run on qulift.com</span></div>
          <strong>{t.score}<small>/100</small></strong>
        </div>
        <ul>
          {t.bars.map(([n, v]) => (
            <li key={n}><span>{n}</span><i aria-hidden="true"><em style={{ width: v + "%" }} /></i><b>{v}</b></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Hero({ nav }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1><span className="h1-line">Grow your brand.</span> <span className="h1-line">Get found everywhere.</span> <span className="h1-sub">SEO, AI search and digital growth solutions</span></h1>
          <p className="lead">
            We help ambitious businesses increase online visibility, attract qualified traffic,
            and turn digital opportunities into measurable growth.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary btn-lg" href="/seo-audit-tool/">Get a Free Website Audit <ArrowRight size={17} /></a>
            <a className="btn btn-ghost btn-lg" {...lk(nav, "services")}>Explore Our Services</a>
          </div>
          <p className="hero-note">Working with businesses in the USA, UK, Canada, Australia, Singapore, Finland and India.</p>
        </div>
        <HeroTool />
      </div>
    </section>
  );
}

/* ============================ CLIENTS ============================ */

export function ClientsSection({ nav }) {
  return (
    <section className="section-tight band">
      <div className="wrap">
        <h2 className="h3-lead">Businesses we've worked with</h2>
        <ul className="clients">
          {CLIENTS.map(c => {
            const slug = CASE_DETAILS.find(d => d.client.name === c.name)?.slug;
            return (
              <li key={c.name}>
                <a {...lk(nav, "case-study", slug)}>
                  <span className="client-logo-box">
                    <img src={c.logo.replace(/\.png$/, ".webp")} alt={`${c.name} logo`} width={LOGO_SIZES[c.logo]?.[0]} height={LOGO_SIZES[c.logo]?.[1]} loading="lazy" decoding="async" />
                  </span>
                  <b>{c.name}</b>
                  <span>{c.tag}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ============================ FREE TOOLS ============================ */

export function ToolsSection({ nav }) {
  return (
    <section className="section" id="free-tools">
      <div className="wrap">
        <SectionHead eyebrow="Free tools" title="Free tools for your website and videos"
          lead={"Check your site for Google and AI search, or record your screen. The reports below are real, run on qulift.com."} />
        <div className="tool-cards">
          {TOOLS.map(t => (
            <article className="tool-card" key={t.id}>
              <img src={t.img} alt={t.alt} width="1200" height="504" loading="lazy" decoding="async" />
              <div>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <ul className="ticks">{t.get.map(g => <li key={g}><CheckCircle2 size={16} aria-hidden="true" /> {g}</li>)}</ul>
                <ToolForm tool={t} id={`tool-url-${t.id}`} />
                <p className="tool-paid">{t.paid} <a className="text-link" {...lk(nav, "service", t.service)}>See the service</a></p>
              </div>
            </article>
          ))}
          <article className="tool-card">
            <img src={RECORDER.img} alt={RECORDER.alt} width="1200" height="504" loading="lazy" decoding="async" />
            <div>
              <h3>{RECORDER.name}</h3>
              <p>{RECORDER.text}</p>
              <ul className="ticks">{RECORDER.get.map(g => <li key={g}><CheckCircle2 size={16} aria-hidden="true" /> {g}</li>)}</ul>
              <a className="btn btn-primary tool-open" href={RECORDER.href}>Open the screen recorder <ArrowRight size={16} aria-hidden="true" /></a>
              <p className="tool-paid">Free, and it works on laptops and desktops.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ============================ SERVICES ============================ */

/* Illustrations at the top of each service card. Decorative, so hidden from screen readers. */
const ART = {
  found: (
    <div className="art art-found">
      <div className="art-search"><Search size={15} /> best home renovation near me</div>
      <div className="art-hit"><small>AI answer</small><b><Sparkles size={15} /> Your business is recommended</b></div>
      <div className="art-hit top"><small>1st result</small><b>yourbusiness.com</b><i /><i /></div>
      <div className="art-hit dim"><i /><i /></div>
    </div>
  ),
  customers: (
    <div className="art art-customers">
      <svg viewBox="0 0 340 210" preserveAspectRatio="none"><path d="M60 42C150 42 110 106 190 106M60 106H190M60 168C150 168 110 106 190 106" /></svg>
      <span className="art-ch c1">Google</span><span className="art-ch c2">Meta</span><span className="art-ch c3">LinkedIn</span>
      <div className="art-lead"><span><Bell size={17} /></span><div><b>New enquiry</b><small>Quote request</small></div></div>
    </div>
  ),
  build: (
    <div className="art art-build">
      <svg viewBox="0 0 340 210" preserveAspectRatio="none"><path d="M150 106H215M150 106C190 106 180 42 225 42M150 106C190 106 180 168 225 168" /></svg>
      <div className="art-site"><span><u /><u /><u /></span><b>yourbusiness.com</b><i /><i /><em>Get a quote</em></div>
      <span className="art-step s1"><Check size={14} /> Instant reply</span><span className="art-step s2"><Check size={14} /> Lead saved</span><span className="art-step s3"><Check size={14} /> Follow-up sent</span>
    </div>
  ),
};

export function ServicesSection({ nav }) {
  return (
    <section className="section band">
      <div className="wrap">
        <div className="head-row">
          <SectionHead eyebrow="Services" title="Everything you need to grow, under one roof" />
          <a className="btn btn-ghost" {...lk(nav, "services")}>All services <ArrowRight size={16} /></a>
        </div>
        <div className="pillars">
          {PILLARS.map(p => (
            <article className={`pillar ${p.id}`} key={p.id}>
              <div aria-hidden="true">{ART[p.id]}</div>
              <h3>{p.title}</h3>
              <p className="pillar-q">{p.problem}</p>
              <p>{p.solution}</p>
              <ul>{p.links.map(([label, slug]) => <li key={slug}><a {...lk(nav, "service", slug)}>{label}</a></li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ CASE STUDIES ============================ */

const FEATURED_CASES = [["mabel-immigration", "Immigration services"], ["sky-riders-transport", "Transport"], ["urban-craft-renovation", "Home renovation"]];

export function CaseStudiesSection({ nav }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="head-row">
          <SectionHead eyebrow="Case studies" title="Proof, not promises" lead="What each client needed, and what we built for them." />
          <a className="btn btn-ghost" {...lk(nav, "case-studies")}>All case studies <ArrowRight size={16} /></a>
        </div>
        <div className="cases">
          {FEATURED_CASES.map(([slug, industry]) => {
            const d = CASE_DETAILS.find(x => x.slug === slug);
            return (
              <Reveal key={slug}>
                <article className="case">
                  <a className="case-img" {...lk(nav, "case-study", slug)} tabIndex={-1} aria-hidden="true">
                    <img {...shot(d.img)} alt="" />
                  </a>
                  <div className="case-body">
                    <h3><a {...lk(nav, "case-study", slug)}>{d.client.name}</a></h3>
                    <span className="case-ind">{industry}</span>
                    <p><b>Challenge.</b> {d.challenge.split(/(?<=\.) /)[0]}</p>
                    <p><b>The plan.</b> {d.strategy[0]}. {d.strategy[1]}.</p>
                    <div className="case-links">
                      <a className="svc-link" {...lk(nav, "case-study", slug)}>Read case study <ArrowRight size={15} /></a>
                      {visitUrl(d.client.url) && <a className="svc-link" href={d.client.url} target="_blank" rel="noopener noreferrer">Visit site <ArrowUpRight size={15} /></a>}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================ NUMBERS (About page), PROCESS, APPROACH ============================ */

export function ResultsSection() {
  return (
    <section className="section-tight">
      <div className="wrap">
        <dl className="facts">
          {STATS.map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.n}{s.suffix}</dd><p>{s.note}</p></div>)}
        </dl>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section band">
      <div className="wrap">
        <SectionHead eyebrow="How we work" title="From audit to compounding growth in four steps" />
        <ol className="timeline">
          {PROCESS.map((s, i) => (
            <li key={s.t}>
              <span className="timeline-dot">{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="approach">
          <div>
            <SectionHead eyebrow="Our approach" title="An agency that thinks like a growth team" />
            <p className="lead">Marketers and developers work as one team here, so your website, ads and SEO all work toward one goal: more customers.</p>
          </div>
          <div className="diffs">
            {WHY_US.map(w => <div key={w.t}><h3>{w.t}</h3><p>{w.d}</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
