import React from "react";
import { CtaBanner, FaqSection } from "../components/sections.jsx";
import { PageHero } from "../components/ui.jsx";
import { FULL_FAQS } from "../data/site.js";

export function FaqPage({ nav }) {
  return (
    <>
      <PageHero nav={nav} crumbs={[{ label: "FAQ" }]} title="Questions, answered straight"
        lead="Everything most clients ask before working with us. Don't see yours? Ask our chat assistant, or contact us directly." />
      <FaqSection faqs={FULL_FAQS} title="Working with Qulift Technologies" />
      <CtaBanner nav={nav} />
    </>
  );
}
