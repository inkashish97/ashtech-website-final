import { SITE, pageMetadata } from "@/config/site";
import { Article, Section } from "@/features/article/Article";

export const metadata = pageMetadata({
  path: "/about/",
  title: "About the Qulift Screen Recorder | Qulift",
  description:
    "Why Qulift made a free screen recorder, who runs it, and why your recordings stay on your computer.",
});

export default function AboutPage() {
  return (
    <Article
      title="About Qulift Screen Recorder"
      intro="Qulift Screen Recorder is a free screen recorder that works in your browser. Press Start, choose what to show, and get a video you can send."
      updated="18 December 2026"
    >
      <Section title="Why we made it">
        <p>Recording a screen should take a minute. Too often it means installing something, making an account, or finding a logo across your video at the end. And if the browser closes halfway, the whole thing can be gone.</p>
        <p>So Qulift Screen Recorder has no sign-up and no watermark, and it saves while you record.</p>
      </Section>
      <Section title="Why your video stays with you">
        <p>Screen recordings show things people never meant to share: messages, names, bank balances. The safest place for yours is your own computer, so that&apos;s where it&apos;s made and kept. We have nowhere to receive it. <a href="/screen-recorder/how-it-works/">How Qulift Screen Recorder works</a> explains more.</p>
      </Section>
      <Section title="Free, with no ads">
        <p>It&apos;s free, with no paid version and no ads. We made it at <a href="https://qulift.com/">Qulift Technologies</a>, a digital marketing and web development agency, alongside our free <a href="/seo-audit-tool/">SEO Audit Tool</a> and <a href="/ai-visibility-checker/">AI Visibility Checker</a>.</p>
      </Section>
      <Section title="What we promise about our claims">
        <p>When a page says something works, we&apos;ve tried it. Where we haven&apos;t, it says so. See our <a href="/screen-recorder/editorial-policy/">editorial and corrections policy</a>.</p>
      </Section>
      {SITE.owner && (
        <Section title="Who runs it">
          <p>Qulift Screen Recorder is run by {SITE.owner}. <a href="/screen-recorder/contact/">Get in touch</a>.</p>
        </Section>
      )}
    </Article>
  );
}
