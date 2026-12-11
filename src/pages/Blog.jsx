import React, { useState } from "react";
import { lk } from "../router.js";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "../components/sections.jsx";
import { BlogCover } from "../components/article.jsx";
import { BLOG_POSTS } from "../content/blog/index.js";

/* Goals a visitor might have, each with the two best guides. */
const PATHS = [
  ["I want to rank on Google", ["what-is-seo", "website-seo-checklist"]],
  ["I want AI tools to mention me", ["appear-in-chatgpt", "seo-vs-aeo-vs-geo"]],
  ["I want local customers", ["local-seo-strategies", "digital-marketing-small-business"]],
  ["I want leads from ads", ["google-ads-vs-meta-ads", "website-design-trends"]],
];
const find = (slug) => BLOG_POSTS.find(b => b.slug === slug);

export function BlogPage({ nav }) {
  const [tag, setTag] = useState("All");
  const tags = ["All", ...new Set(BLOG_POSTS.map(b => b.tag))];
  const [first, ...rest] = BLOG_POSTS;
  const list = tag === "All" ? rest : BLOG_POSTS.filter(b => b.tag === tag);
  return (
    <>
      <section className="page-hero blog-hero">
        <div className="wrap">
          <h1>Guides to getting found and winning customers</h1>
          <p className="lead">Plain-English advice on SEO, AI search, ads and websites, updated for 2027. Each one has steps you can take today.</p>
        </div>
      </section>
      <section className="section blog-main">
        <div className="wrap">
          <a className="post-feature" {...lk(nav, "post", first.slug)}>
            <BlogCover slug={first.slug} className="cover-lg" />
            <div>
              <span className="post-meta">Start here <i /> {first.tag} <i /> {first.mins} min read</span>
              <h2>{first.title}</h2>
              <p>{first.excerpt}</p>
              <span className="svc-link">Read the guide <ArrowRight size={15} /></span>
            </div>
          </a>

          <div className="paths">
            {PATHS.map(([goal, slugs]) => (
              <div key={goal}>
                <h2>{goal}</h2>
                <ul>{slugs.map(find).filter(Boolean).map(b => <li key={b.slug}><a {...lk(nav, "post", b.slug)}>{b.title}</a></li>)}</ul>
              </div>
            ))}
          </div>

          <div className="blog-bar">
            <h2 className="h2">All guides</h2>
            <div className="tabbar" role="group" aria-label="Filter by topic">
              {tags.map(t => <button key={t} className={`tab ${t === tag ? "on" : ""}`} aria-pressed={t === tag} onClick={() => setTag(t)}>{t}</button>)}
            </div>
          </div>
          <div className="more-grid three">
            {list.map(b => (
              <a key={b.slug} className="post-card" {...lk(nav, "post", b.slug)}>
                <BlogCover slug={b.slug} />
                <span className="post-meta">{b.tag} <i /> {b.mins} min read</span>
                <h3>{b.title}</h3>
                <p>{b.excerpt}</p>
              </a>
            ))}
          </div>

          <div className="blog-tools">
            <div><h2>Put it into practice</h2><p>Run your own website through our free tools. No sign-up.</p></div>
            <div><a className="btn btn-primary" href="/seo-audit-tool/">SEO Audit Tool</a><a className="btn btn-ghost" href="/ai-visibility-checker/">AI Visibility Checker</a></div>
          </div>
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}
