import React from "react";
import { CaseStudiesSection, ContactSection, CtaBanner, FaqSection, Hero, IndustriesSection, LogoMarquee, PortfolioSection, ProcessSection, ResultsSection, SeoToolSection, ServicesSection, TestimonialsSection, WhySection } from "../components/sections.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export function HomePage({ nav }) {
  usePageMeta("ASHTECH Technologies \u2014 Digital Marketing, SEO & Web Development", "ASHTECH Technologies helps businesses across India, the USA, Canada, Australia, Europe, Africa, and Asia grow with SEO, Google Ads, social media, web development, and AI automation.");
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
