import React, { useEffect } from "react";
import { lk } from "../router.js";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { CtaBanner, FaqSection, TestimonialsSection } from "./sections.jsx";
import { PageHero, SectionHead, ServiceArt, shot } from "./ui.jsx";
import { Blocks, BlogCover, Contents, Rich, slugify } from "./article.jsx";
import { ALL_SERVICES } from "../data/services.js";
import { visitUrl } from "../data/clients.js";
import { BLOG_POSTS } from "../content/blog/index.js";
import { CASE_DETAILS } from "../content/case-studies/index.js";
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
/* Two guides to show on every service page in a category. */
const CATEGORY_TAGS = { seo: ["SEO", "AI SEO", "Local SEO"], ads: ["Paid Ads", "Growth"], social: ["Growth", "Paid Ads"], dev: ["Web Design", "SEO"], ai: ["AI SEO", "Growth"] };
/* A client's service names, matched to each service category. */
const CASE_MATCH = { seo: /SEO/, ads: /SEO|Social/, social: /Social/, dev: /Website/, ai: /SEO|Website/ };

const servicesForTag = (tag) => (TAG_SERVICES[tag] || []).map(slug => ALL_SERVICES.find(s => s.slug === slug)).filter(Boolean);
const postsForService = (s) => {
  const exact = BLOG_POSTS.filter(b => (TAG_SERVICES[b.tag] || []).includes(s.slug));
  const near = BLOG_POSTS.filter(b => (CATEGORY_TAGS[s.catId] || []).includes(b.tag));
  return [...new Set([...exact, ...near])].slice(0, 3);
};
const serviceLink = (nav, name) => {
  const slug = { "SEO": "search-engine-optimization", "Social Media Marketing": "social-media-marketing" }[name] || "website-design-development";
  return lk(nav, "service", slug);
};

/* Shown for a moment while a page's text loads. */
export function LoadingPage({ title, lead }) {
  return (
    <section className="page-hero" aria-busy="true">
      <div className="wrap" style={{ minHeight: "60vh" }}><h1>{title}</h1><p className="lead" style={{ marginTop: 18 }}>{lead}</p></div>
    </section>
  );
}

export function PostCard({ b, nav }) {
  return (
    <a className="post-card" {...lk(nav, "post", b.slug)}>
      <BlogCover slug={b.slug} />
      <span className="post-meta">{b.tag} <i /> {b.mins} min read</span>
      <h3>{b.title}</h3>
    </a>
  );
}

/* ============================ SERVICE PAGE ============================ */

export function ServiceLayout({ s, c, cat, related, nav }) {
  useEffect(() => { window.scrollTo(0, 0); }, [s.slug]);
  const seo = SERVICE_SEO[s.slug] || {};
  const name = seo.h1 || s.name;
  const sections = c.sections.map(x => ({ ...x, id: slugify(x.h) }));
  const toc = [{ id: "included", h: "What's included" }, { id: "process", h: "How it works" }, ...sections, { id: "faqs", h: "Common questions" }];
  const cases = CASE_DETAILS.filter(d => d.client.services.some(x => CASE_MATCH[s.catId].test(x))).slice(0, 2);
  const tool = ["ai-seo-aeo", "generative-engine-optimization", "content-marketing"].includes(s.slug)
    ? ["/ai-visibility-checker/", "Check your AI visibility free"] : ["/seo-audit-tool/", "Audit your website free"];
  const useTool = ["seo", "dev"].includes(s.catId) || s.slug === "content-marketing";

  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Services", page: "services" }, { label: s.name }]}
        title={<>{name} <span className="grad-text">{seo.accent}</span></>} lead={c.blurb} body={[<Rich key="i" t={c.intro} nav={nav} />]} aside={<ServiceArt s={s} />}>
        <a className="btn btn-primary" {...lk(nav, "contact")}>Get a free proposal <ArrowRight size={16} /></a>
        {useTool ? <a className="btn btn-ghost" href={tool[0]}>{tool[1]}</a> : <a className="btn btn-ghost" {...lk(nav, "contact")}>Book a strategy call</a>}
      </PageHero>

      <section className="section band">
        <div className="wrap svc-top">
          <div>
            <h2 className="h2">What you get from {s.name === "UI/UX Design" ? "UI/UX design" : /SEO|Ads|AI|LinkedIn|YouTube|Facebook|Instagram|WordPress|React|Shopify/.test(s.name) ? s.name : s.name.toLowerCase()}</h2>
            <ul className="ticks ticks-lg">{c.benefits.map(b => <li key={b}><CheckCircle2 size={19} aria-hidden="true" /><span><Rich t={b} nav={nav} /></span></li>)}</ul>
          </div>
          <div className="svc-brief">
            <h3>In short</h3>
            <ul>{c.takeaways.map(t => <li key={t}><Rich t={t} nav={nav} /></li>)}</ul>
            <h3>Is it right for you?</h3>
            <p><Rich t={c.audience} nav={nav} /></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap article-grid">
          <Contents items={toc}>
            <a className="btn btn-primary" {...lk(nav, "contact")}>Get a free proposal</a>
          </Contents>
          <div className="prose">
            <h2 id="included">What's included</h2>
            <div className="inc">{c.features.map(f => <div key={f.t}><h3>{f.t}</h3><p><Rich t={f.d} nav={nav} /></p></div>)}</div>
            <h2 id="process">How it works</h2>
            <ol className="steps">{c.steps.map(x => <li key={x.t}><h3>{x.t}</h3><p><Rich t={x.d} nav={nav} /></p></li>)}</ol>
            {sections.map(sec => <section key={sec.id}><h2 id={sec.id}>{sec.h}</h2><Blocks sec={sec} nav={nav} /></section>)}
          </div>
        </div>
      </section>

      <div id="faqs" className="band anchor"><FaqSection faqs={c.faqs} title={`${s.name}: common questions`} nav={nav} /></div>

      <section className="section">
        <div className="wrap">
          <h2 className="h2">Work and guides</h2>
          <div className="more-grid">
            {cases.map(d => (
              <a key={d.slug} className="post-card" {...lk(nav, "case-study", d.slug)}>
                <img {...shot(d.img)} alt={`${d.client.name} website`} />
                <span className="post-meta">Case study <i /> {d.client.tag}</span>
                <h3>{d.client.name}</h3>
              </a>
            ))}
            {postsForService(s).slice(0, 2).map(b => <PostCard key={b.slug} b={b} nav={nav} />)}
          </div>
          <h2 className="rel-h">More {cat.label} services</h2>
          <div className="rel">{related.map(r => <a key={r.slug} {...lk(nav, "service", r.slug)}><r.icon size={18} aria-hidden="true" /> {r.name}</a>)}</div>
        </div>
      </section>
      <TestimonialsSection />
      <CtaBanner nav={nav} />
    </>
  );
}

/* ============================ BLOG POST ============================ */

export function BlogLayout({ b, related, nav }) {
  useEffect(() => { window.scrollTo(0, 0); }, [b.slug]);
  const toc = [...b.sections, ...(b.faqs ? [{ id: "faqs", h: "Common questions" }] : [])];
  const tool = b.tag === "AI SEO" ? ["/ai-visibility-checker/", "Check your AI visibility", "See whether AI tools can read and cite your site."]
    : ["/seo-audit-tool/", "Audit your website", "Get a free score and a list of what to fix first."];
  return (
    <>
      <section className="page-hero post-hero">
        <div className="wrap">
          <div>
            <div className="crumbs"><a {...lk(nav, "home")}>Home</a><span>/</span><a {...lk(nav, "blog")}>Blog</a><span>/</span><span>{b.tag}</span></div>
            <h1>{b.title}</h1>
            <p className="lead">{b.excerpt}</p>
            <p className="post-by"><b>{b.author}</b><span>Updated for 2027</span><span><Clock size={15} aria-hidden="true" /> {b.mins} min read</span></p>
          </div>
          <BlogCover slug={b.slug} className="cover-lg" />
        </div>
      </section>
      <section className="section post-body">
        <div className="wrap article-grid">
          <Contents items={toc}>
            <div className="side-tool"><b>{tool[1]}</b><p>{tool[2]}</p><a className="btn btn-primary btn-sm" href={tool[0]}>Start free</a></div>
          </Contents>
          <article className="prose">
            {b.answer && <p className="answer"><Rich t={b.answer} nav={nav} /></p>}
            {b.takeaways && <div className="takeaways"><h2>Key takeaways</h2><ul>{b.takeaways.map(t => <li key={t}><Rich t={t} nav={nav} /></li>)}</ul></div>}
            {b.sections.map(sec => <section key={sec.id}><h2 id={sec.id}>{sec.h}</h2><Blocks sec={sec} nav={nav} /></section>)}
            {b.faqs && (
              <section>
                <h2 id="faqs">Common questions</h2>
                {b.faqs.map(f => <div className="qa" key={f.q}><h3>{f.q}</h3><p><Rich t={f.a} nav={nav} /></p></div>)}
              </section>
            )}
            {b.sources && b.sources.length > 0 && (
              <section className="sources"><h2>Sources</h2><ul>{b.sources.map(x => <li key={x.url}><a className="text-link" href={x.url} target="_blank" rel="noopener">{x.t}</a></li>)}</ul></section>
            )}
            {servicesForTag(b.tag).length > 0 && (
              <section>
                <h2>Services that can help</h2>
                <div className="rel">{servicesForTag(b.tag).map(sv => <a key={sv.slug} {...lk(nav, "service", sv.slug)}><sv.icon size={18} aria-hidden="true" /> {sv.name}</a>)}</div>
              </section>
            )}
          </article>
        </div>
      </section>
      <section className="section band">
        <div className="wrap">
          <h2 className="h2">Keep reading</h2>
          <div className="more-grid three">{related.map(r => <PostCard key={r.slug} b={r} nav={nav} />)}</div>
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}

/* ============================ CASE STUDY ============================ */

export function CaseStudyLayout({ d, others, nav }) {
  useEffect(() => { window.scrollTo(0, 0); }, [d.slug]);
  const sv = d.client.services;
  const parts = [
    d.about && ["about", "About the client", <>{d.about.map(p => <p key={p}><Rich t={p} nav={nav} /></p>)}</>],
    ["challenge", "The challenge", <>
      <p><Rich t={d.challenge} nav={nav} /></p>
      {d.challenges && d.challenges.map(x => <div className="qa" key={x.t}><h3>{x.t}</h3><p><Rich t={x.d} nav={nav} /></p></div>)}
    </>],
    d.goals && ["goals", "What we set out to do", <ul>{d.goals.map(x => <li key={x}><Rich t={x} nav={nav} /></li>)}</ul>],
    ["approach", "Our approach", d.approach
      ? <ol className="steps">{d.approach.map(x => <li key={x.t}><h3>{x.t}</h3><p><Rich t={x.d} nav={nav} /></p></li>)}</ol>
      : <ul>{d.strategy.map(x => <li key={x}>{x}</li>)}</ul>],
    d.deliverables && ["delivered", "What we delivered", <ul className="ticks">{d.deliverables.map(x => <li key={x}><CheckCircle2 size={17} aria-hidden="true" /><span><Rich t={x} nav={nav} /></span></li>)}</ul>],
    d.decisions && ["decisions", "Why we did it this way", <>{d.decisions.map(x => <div className="qa" key={x.t}><h3>{x.t}</h3><p><Rich t={x.d} nav={nav} /></p></div>)}</>],
    ["outcome", "What changed", <ul className="outcome">{d.results.map(x => <li key={x}><Rich t={x} nav={nav} /></li>)}</ul>],
    d.measure && ["measure", "How success is measured", <div className="inc">{d.measure.map(x => <div key={x.t}><h3>{x.t}</h3><p><Rich t={x.d} nav={nav} /></p></div>)}</div>],
    d.lessons && ["lessons", "What similar businesses can use", <ul>{d.lessons.map(x => <li key={x}><Rich t={x} nav={nav} /></li>)}</ul>],
    d.faqs && ["faqs", "Common questions", <>{d.faqs.map(f => <div className="qa" key={f.q}><h3>{f.q}</h3><p><Rich t={f.a} nav={nav} /></p></div>)}</>],
  ].filter(Boolean);
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Case Studies", page: "case-studies" }, { label: d.client.name }]}
        title={<>{d.client.name}: <span className="grad-text">{sv.length > 2 ? sv.slice(0, -1).join(", ") + " and " + sv.at(-1) : sv.join(" and ")} case study</span></>} lead={d.overview}
        aside={<div className="case-hero-img"><img {...shot(d.img, { eager: true, sizes: "(max-width: 1000px) 100vw, 560px" })} fetchpriority="high" alt={`${d.client.name} website`} /></div>}>
        {visitUrl(d.client.url) && <a className="btn btn-primary" href={d.client.url} target="_blank" rel="noopener noreferrer">Visit {/instagram/.test(d.client.url) ? "Instagram" : "website"} <ArrowUpRight size={16} /></a>}
        <a className="btn btn-ghost" {...lk(nav, "contact")}>Start your project</a>
      </PageHero>

      <section className="section band">
        <div className="wrap">
          <dl className="case-facts">
            {d.industry && <div><dt>Industry</dt><dd>{d.industry}</dd></div>}
            {d.location && <div><dt>Location</dt><dd>{d.location}</dd></div>}
            <div><dt>Services</dt><dd>{sv.map((x, i) => <React.Fragment key={x}>{i > 0 && ", "}<a className="text-link" {...serviceLink(nav, x)}>{x}</a></React.Fragment>)}</dd></div>
            <div><dt>Tools used</dt><dd>{d.tech.join(", ")}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap article-grid">
          <Contents items={parts.map(([id, h]) => ({ id, h }))}>
            <a className="btn btn-primary" {...lk(nav, "contact")}>Get a free proposal</a>
          </Contents>
          <article className="prose">
            {parts.map(([id, h, body]) => <section key={id}><h2 id={id}>{h}</h2>{body}</section>)}
          </article>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <SectionHead eyebrow="More work" title="Related case studies" />
          <div className="more-grid three">
            {others.map(o => (
              <a key={o.slug} className="post-card" {...lk(nav, "case-study", o.slug)}>
                <img {...shot(o.img)} alt={`${o.client.name} website`} />
                <span className="post-meta">{o.client.tag}</span>
                <h3>{o.client.name}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}
