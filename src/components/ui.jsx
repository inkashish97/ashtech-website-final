import { Instagram, Facebook, Linkedin } from "lucide-react";
import { SOCIAL_LINKS } from "../data/social.js";
import React, { useState, useEffect, useRef } from "react";
import { lk } from "../router.js";
import { Sparkles, Globe, Megaphone, MonitorPlay, TrendingUp, MousePointerClick, Palette, Workflow, BarChart3, ChevronRight, MessageCircle, Star, Users, Rocket, LineChart, Zap } from "lucide-react";

export function useReveal() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

export function Reveal({ children, delay = 0, as: Tag = "div", style, className = "" }) {
  const [ref, inView] = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </Tag>
  );
}

export function Counter({ n, suffix = "", decimals = 0, duration = 1800 }) {
  const [ref, inView] = useReveal();
  const [val, setVal] = useState(n); // real number in the prerendered HTML; animates from 0 when seen
  useEffect(() => {
    if (!inView) return;
    let start;
    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(n * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, n, duration]);
  return <div ref={ref} className="counter">{val.toFixed(decimals)}{suffix}</div>;
}

export function SectionHead({ eyebrow, title, lead, center }) {
  return (
    <Reveal style={center ? { textAlign: "center" } : {}}>
      <span className="eyebrow" style={center ? { justifyContent: "center" } : {}}>{eyebrow}</span>
      <h2 className="h2">{title}</h2>
      {lead && <p className="lead" style={center ? { margin: "0 auto" } : {}}>{lead}</p>}
    </Reveal>
  );
}

/* ============================ NAVIGATION ============================ */

export const ART_COMPANIONS = {
  seo: [TrendingUp, BarChart3, Globe],
  ads: [MousePointerClick, LineChart, Zap],
  social: [Megaphone, Users, Star],
  dev: [Palette, MonitorPlay, Rocket],
  ai: [Sparkles, Workflow, MessageCircle],
};

export function ServiceArt({ s }) {
  const Icon = s.icon;
  const minis = ART_COMPANIONS[s.catId] || [TrendingUp, Star, Zap];
  return (
    <div className="svc-art" aria-hidden="true">
      <div className="svc-art-glow" />
      <div className="svc-art-ring r1" />
      <div className="svc-art-ring r2" />
      {minis.map((M, i) => <div key={i} className={`svc-art-mini m${i + 1}`}><M size={24} strokeWidth={1.8} /></div>)}
      <div className="svc-art-main"><Icon size={68} strokeWidth={1.4} /></div>
      <div className="svc-art-chip c1"><span className="dot" />5.0 on Google</div>
      <div className="svc-art-chip c2">Weekly sprints</div>
    </div>
  );
}

export function PageHero({ crumbs, title, lead, body, aside, nav, children }) {
  return (
    <section className="page-hero">
      <div className="hero-bg" />
      <div className="wrap" style={{ position: "relative" }}>
        <div className="crumbs">
          <a {...lk(nav, "home")}>Home</a>
          {crumbs.map((c, i) => (
            <React.Fragment key={i}>
              <ChevronRight size={13} />
              {c.page ? <a {...lk(nav, c.page)}>{c.label}</a> : <span style={{ color: "var(--muted)" }}>{c.label}</span>}
            </React.Fragment>
          ))}
        </div>
        <div className={aside ? "hero-grid" : undefined}>
          <Reveal>
            <h1>{title}</h1>
            {lead && <p className="lead" style={{ marginTop: 18, maxWidth: 680 }}>{lead}</p>}
            {(Array.isArray(body) ? body : body ? [body] : []).map((p, i) => (
              <p key={i} style={{ marginTop: 18, maxWidth: 760, color: "var(--muted)", fontSize: 16.5, lineHeight: 1.8 }}>{p}</p>
            ))}
            {children && <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 32 }}>{children}</div>}
          </Reveal>
          {aside && <Reveal delay={140}>{aside}</Reveal>}
        </div>
      </div>
    </section>
  );
}

/* Responsive, CLS-safe props for portfolio screenshots (1280px originals + 640px versions). */
export function shot(src, { eager = false, sizes = "(max-width: 760px) 100vw, 420px" } = {}) {
  return {
    // WebP for every modern browser; the JPG in src is the fallback for anything that can't use srcset.
    src, srcSet: `${src.replace(/\.jpg$/, "-640.webp")} 640w, ${src.replace(/\.jpg$/, ".webp")} 1280w`, sizes,
    width: 1280, height: 720, decoding: "async", loading: eager ? "eager" : "lazy",
  };
}

const SOCIAL_ICONS = { instagram: Instagram, facebook: Facebook, linkedin: Linkedin };
export function SocialLinks({ size = 17, className = "" }) {
  return (
    <div className={`social-links ${className}`}>
      {SOCIAL_LINKS.map(l => {
        const Icon = SOCIAL_ICONS[l.key];
        return (
          <a key={l.key} className="social-link" href={l.url} target="_blank" rel="noopener me" aria-label={`Qulift Technologies on ${l.name}`} title={l.name}>
            <Icon size={size} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
