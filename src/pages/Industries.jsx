import React from "react";
import { lk } from "../router.js";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "../components/sections.jsx";
import { PageHero } from "../components/ui.jsx";
import { INDUSTRIES, INDUSTRY_FOCUS } from "../data/site.js";

export function IndustriesPage({ nav }) {
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Industries" }]} title="Marketing built around your industry"
        lead="Customers choose a clinic, a contractor and a software product in very different ways. Here's how we approach each one." />
      <section className="section-tight">
        <div className="wrap ind-list">
          {INDUSTRY_FOCUS.map(x => (
            <article key={x.id} id={x.id} className="ind-row">
              <h2><x.icon size={24} aria-hidden="true" /> {x.name}</h2>
              <div>
                <p><b>The challenge.</b> {x.challenge}</p>
                <p><b>How we help.</b> {x.help}</p>
                <div className="case-links">
                  {x.services.map(([label, slug]) => <a key={slug} className="svc-link" {...lk(nav, "service", slug)}>{label} <ArrowRight size={15} /></a>)}
                  {x.example && <a className="svc-link" {...lk(nav, "case-study", x.example[1])}>Case study: {x.example[0]} <ArrowRight size={15} /></a>}
                </div>
              </div>
            </article>
          ))}
          <p className="lead">We also take on projects in {INDUSTRIES.filter(i => /Finance|Education|Travel|Manufacturing|Automotive|Restaurants/.test(i.name)).map(i => i.name.toLowerCase()).join(", ")}. If yours isn't listed, <a className="text-link" {...lk(nav, "contact")}>ask us</a>.</p>
        </div>
      </section>
      <CtaBanner nav={nav} />
    </>
  );
}
