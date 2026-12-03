import React from "react";
import { CtaBanner, ProcessSection, ResultsSection, TestimonialsSection, WhySection } from "../components/sections.jsx";
import { PageHero, Reveal } from "../components/ui.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function AboutPage({ nav }) {
  usePageMeta("About Us | ASHTECH Technologies", "Meet the team measuring marketing the way a sales team is measured: by the customers it brings in.");
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "About" }]} title="The growth team behind ambitious brands"
        lead="ASHTECH Technologies was founded on a simple frustration: agencies that report activity instead of outcomes. We built the alternative." />
      <section className="section-tight">
        <div className="wrap" style={{ maxWidth: 780 }}>
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 className="h2" style={{ fontSize: 30, marginTop: 10 }}>Marketing measured like a sales team</h2>
            <p style={{ fontSize: 17, color: "var(--muted)", lineHeight: 1.8, marginTop: 18 }}>
              ASHTECH Technologies is a team of SEO specialists, media buyers, designers, and engineers who believe
              marketing should be measured the same way a sales team is: by the customers it brings in. We combine
              channel expertise with modern engineering, so strategy never gets lost in handoffs between "the marketing
              agency" and "the web team" — because here, they're the same people.
            </p>
            <p style={{ fontSize: 17, color: "var(--muted)", lineHeight: 1.8, marginTop: 16 }}>
              Our clients range from immigration consultancies and transport companies to fashion labels, artisan brands,
              and beauty studios — across India, the USA, Canada, Australia, Italy and wider Europe, Africa, Latin America, and Asia. Different industries,
              same standard: real work, plain-language reporting, and results you can see in your inbox and your books.
            </p>
          </Reveal>
        </div>
      </section>
      <ResultsSection />
      <WhySection />
      <ProcessSection />
      <TestimonialsSection />
      <CtaBanner nav={nav} />
    </>
  );
}
