import React from "react";
import { ContactSection, FaqSection } from "../components/sections.jsx";
import { PageHero } from "../components/ui.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function ContactPage({ nav }) {
  usePageMeta("Contact Us | ASHTECH Technologies", "Get a free proposal from ASHTECH Technologies \u2014 we reply within one business day.");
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
