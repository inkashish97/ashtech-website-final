import { pageMetadata } from "@/config/site";
import { Article, Section } from "@/features/article/Article";

export const metadata = pageMetadata({
  path: "/privacy/",
  title: "Screen Recorder privacy | Qulift",
  description:
    "What Qulift Screen Recorder keeps on your computer, what our hosting company can see when you visit, and how to delete everything.",
});

export default function PrivacyPage() {
  return (
    <Article
      title="Privacy"
      intro="Your recordings and videos stay on your device. We can't see them."
      updated="18 December 2026"
    >
      <Section title="Your recordings and videos">
        <p>Recording, trimming, compressing and converting all happen in your browser. No video, picture or sound is sent to us or anyone else.</p>
        <p>Screen and webcam recordings are kept in your browser&apos;s storage until you delete them. The tools for finished videos read the file you pick, and keep the new one they make in that storage too. It&apos;s deleted the next time you open any Qulift Screen Recorder page, once ten minutes have passed. On a computer you share, clear this site&apos;s data when you finish.</p>
      </Section>
      <Section title="What's kept on your device">
        <p>Besides recordings, Qulift Screen Recorder remembers a few choices so you don&apos;t have to make them again:</p>
        <ul>
          <li>whether the microphone, camera and computer sound are switched on</li>
          <li>which camera and microphone you picked for the webcam recorder</li>
          <li>how your camera looks, and where you trimmed a recording</li>
        </ul>
        <p>None of this is sent to us. <strong>To delete it all,</strong> clear this site&apos;s data in your browser&apos;s settings. That deletes your recordings too.</p>
      </Section>
      <Section title="Your screen, camera and microphone">
        <p>Your browser asks before Qulift Screen Recorder can use them, and shows when they&apos;re in use. You can refuse, or change your mind in your browser&apos;s settings.</p>
      </Section>
      <Section title="What others can see">
        <p>Like any website, the computers that send you our pages receive your internet address and your browser&apos;s type. Our hosting company may keep these for a short time, for security. This tells them which page you opened, but nothing about your recordings.</p>
        <p>If you email us, we get your address and whatever you write. We use it to answer you, and delete messages when they&apos;re no longer needed.</p>
        <p>Links to other sites lead to places with their own privacy rules.</p>
      </Section>
      <Section title="Cookies, ads and analytics">
        <p>The screen recorder pages have no ads, no user accounts and no visitor analytics, and set no advertising cookies.</p>
        <p>The rest of qulift.com has its own <a href="/privacy-policy/">privacy policy</a>.</p>
      </Section>
      <Section title="Questions">
        <p><a href="/screen-recorder/contact/">Contact us</a> if you have questions about this policy or want us to remove an email you sent us. When this page changes, so does the date at the top.</p>
      </Section>
    </Article>
  );
}
