import React from "react";
import { CaseStudiesSection, ContactSection, FaqSection, Hero, IndustriesSection, LogoMarquee, ProcessSection, ResultsSection, SeoToolSection, ServicesSection, TestimonialsSection, WhySection } from "../components/sections.jsx";

/* Order: hero, trusted clients, the free SEO audit tool, services and case studies, then how we work,
   social proof, sectors, FAQs and the enquiry form. */
export function HomePage({ nav }) {
  return (
    <>
      <Hero nav={nav} />
      <LogoMarquee />
      <SeoToolSection />
      <ServicesSection nav={nav} />
      <CaseStudiesSection nav={nav} />
      <ResultsSection />
      <ProcessSection />
      <WhySection />
      <TestimonialsSection />
      <IndustriesSection nav={nav} />
      <FaqSection showMore nav={nav} />
      <ContactSection />
    </>
  );
}
