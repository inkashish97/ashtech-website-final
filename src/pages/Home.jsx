import React from "react";
import { CaseStudiesSection, ContactSection, CtaBanner, FaqSection, Hero, IndustriesSection, LogoMarquee, PortfolioSection, ProcessSection, ResultsSection, SeoToolSection, ServicesSection, TestimonialsSection, WhySection } from "../components/sections.jsx";

export function HomePage({ nav }) {
  return (
    <>
      <Hero nav={nav} />
      <LogoMarquee />
      <SeoToolSection />
      <ServicesSection nav={nav} />
      <WhySection />
      <IndustriesSection nav={nav} />
      <ProcessSection />
      <ResultsSection />
      <PortfolioSection nav={nav} />
      <TestimonialsSection />
      <CaseStudiesSection nav={nav} />
      <FaqSection showMore nav={nav} />
      <CtaBanner nav={nav} />
      <ContactSection />
    </>
  );
}
