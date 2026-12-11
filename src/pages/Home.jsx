import React from "react";
import { ContactSection, FaqSection, TestimonialsSection } from "../components/sections.jsx";
import { CaseStudiesSection, ClientsSection, Hero, ProcessSection, ServicesSection, ToolsSection, WhySection } from "../components/home.jsx";

export function HomePage({ nav }) {
  return (
    <>
      <Hero nav={nav} />
      <ClientsSection nav={nav} />
      <ToolsSection nav={nav} />
      <ServicesSection nav={nav} />
      <CaseStudiesSection nav={nav} />
      <ProcessSection />
      <WhySection />
      <TestimonialsSection />
      <FaqSection showMore nav={nav} />
      <ContactSection />
    </>
  );
}
