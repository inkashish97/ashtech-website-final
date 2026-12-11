/* Shared building blocks for long pages: inline links, article sections, contents list and blog covers. */
import React from "react";
import { lk, routeFor } from "../router.js";
import { Search, Bot, MousePointerClick, MonitorSmartphone, MapPin, Sprout, MessageSquareText, ListChecks, Scale, Lightbulb } from "lucide-react";

const ICONS = { search: Search, bot: Bot, click: MousePointerClick, screen: MonitorSmartphone, pin: MapPin, grow: Sprout, chat: MessageSquareText, list: ListChecks, scale: Scale };

/* Text with **bold** and [links](/path/). Site links use in-app navigation; the free tools are separate pages. */
export function Rich({ t, nav }) {
  return String(t).split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((x, i) => {
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(x);
    if (link) {
      const [, label, href] = link;
      if (/^https?:/.test(href)) return <a key={i} className="text-link" href={href} target="_blank" rel="noopener">{label}</a>;
      const r = routeFor(href);
      return <a key={i} className="text-link" {...(nav && r.page !== "404" ? lk(nav, r.page, r.param) : { href })}>{label}</a>;
    }
    if (x.startsWith("**") && x.endsWith("**")) return <strong key={i}><Rich t={x.slice(2, -2)} nav={nav} /></strong>;
    return x;
  });
}

/* Plain text for schema and meta tags. */
export const plain = (t) => String(t).replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export const slugify = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Blocks({ sec, nav }) {
  const List = sec.ordered ? "ol" : "ul";
  return (
    <>
      {(sec.ps || []).map((p, i) => <p key={i}><Rich t={p} nav={nav} /></p>)}
      {sec.list && <List>{sec.list.map((x, i) => <li key={i}><Rich t={x} nav={nav} /></li>)}</List>}
      {sec.table && (
        <div className="table-wrap" tabIndex={0} role="region" aria-label={sec.h}>
          <table>
            <thead><tr>{sec.table.head.map((h, i) => <th key={i} scope="col"><Rich t={h} nav={nav} /></th>)}</tr></thead>
            <tbody>{sec.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row"><Rich t={c} nav={nav} /></th> : <td key={j}><Rich t={c} nav={nav} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {sec.tip && <p className="tip"><Lightbulb size={19} aria-hidden="true" /><span><Rich t={sec.tip} nav={nav} /></span></p>}
    </>
  );
}

/* items: [{ id, h }] */
export function Contents({ items, children }) {
  return (
    <aside className="contents">
      <nav aria-label="On this page">
        <b>On this page</b>
        <ol>{items.map(x => <li key={x.id}><a href={`#${x.id}`}>{x.h}</a></li>)}</ol>
      </nav>
      {children}
    </aside>
  );
}

const COVERS = {
  "what-is-seo": ["search", "#2453F5", "SEO basics"],
  "google-ads-vs-meta-ads": ["scale", "#6A2CE8", "Google or Meta?"],
  "website-design-trends": ["screen", "#1B2FB8", "Web design"],
  "ai-seo": ["bot", "#6A2CE8", "AI search"],
  "local-seo-strategies": ["pin", "#2453F5", "Local SEO"],
  "digital-marketing-small-business": ["grow", "#1B2FB8", "Small business"],
  "seo-vs-aeo-vs-geo": ["scale", "#2453F5", "SEO, AEO, GEO"],
  "appear-in-chatgpt": ["chat", "#1B2FB8", "ChatGPT"],
  "website-seo-checklist": ["list", "#6A2CE8", "Checklist"],
};
export function BlogCover({ slug, className = "" }) {
  const [icon, color, word] = COVERS[slug] || ["search", "#2453F5", "Guide"];
  const Icon = ICONS[icon];
  return (
    <div className={`cover ${className}`} style={{ background: color }} aria-hidden="true">
      <Icon className="cover-icon" strokeWidth={1.1} />
      <span>{word}</span>
    </div>
  );
}
