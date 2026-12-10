import React from "react";
import { PageHero } from "../components/ui.jsx";
import { LEGAL_PAGES, LEGAL_UPDATED } from "../content/legal.js";
import { openCookieSettings } from "../components/consent.jsx";

export function LegalPage({ slug, nav }) {
  const doc = LEGAL_PAGES[slug];
  if (!doc) return null;
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: doc.title }]} title={doc.title} lead={doc.lead} />
      <section className="section-tight">
        <div className="wrap legal">
          <p className="legal-updated">Last updated: {LEGAL_UPDATED}</p>
          {doc.sections.map(s => (
            <div key={s.h} className="legal-block">
              <h2>{s.h}</h2>
              {(s.ps || []).map((p, i) => <p key={i}>{p}</p>)}
              {s.list && <ul>{s.list.map((li, i) => <li key={i}>{li}</li>)}</ul>}
              {s.table && (
                <div className="legal-table-wrap">
                  <table className="legal-table">
                    <thead><tr>{s.table.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
                    <tbody>{s.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
          {slug === "cookie-policy" && (
            <button type="button" className="btn btn-primary" onClick={openCookieSettings} style={{ marginTop: 10 }}>Change cookie settings</button>
          )}
        </div>
      </section>
    </>
  );
}
