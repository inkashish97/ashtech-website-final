import React from "react";
import { ContactSection, FaqSection } from "../components/sections.jsx";
import { PageHero } from "../components/ui.jsx";

export function ContactPage({ nav }) {
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "Contact" }]} title="Let's map your growth plan"
        lead="Tell us where you are and where you want to be. We'll reply within one business day with next steps." />
      <ContactSection />
      <FaqSection />
    </>
  );
}

/* ============================ APP ============================ */
