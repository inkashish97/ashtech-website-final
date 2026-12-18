import type { Metadata } from "next";
import { Article, Section } from "@/features/article/Article";

export const metadata: Metadata = {
  title: "Page not found | Qulift",
  description: "That page is not on Qulift Screen Recorder. Open the screen recorder, or pick one of the tools or guides.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Article
      title="Page not found"
      intro="There is no page at this address on Qulift Screen Recorder."
      updated="15 December 2026"
      action={{ href: "/screen-recorder/", label: "Open the screen recorder" }}
    >
      <Section title="Other tools on this site">
        <ul>
          <li><a href="/screen-recorder/webcam-recorder/">Webcam recorder</a></li>
          <li><a href="/screen-recorder/video-trimmer/">Video trimmer</a></li>
          <li><a href="/screen-recorder/video-compressor/">Video compressor</a></li>
          <li><a href="/screen-recorder/webm-to-mp4/">WebM to MP4 converter</a></li>
          <li><a href="/screen-recorder/video-to-gif/">Video to GIF</a></li>
        </ul>
      </Section>
      <Section title="Help and guides">
        <ul>
          <li><a href="/screen-recorder/screen-recording-no-sound/">Fix a recording with no sound</a></li>
          <li><a href="/screen-recorder/record-zoom-teams-meeting/">Record a Zoom or Teams meeting</a></li>
          <li><a href="/screen-recorder/record-tutorial-with-face/">Record a tutorial with your face</a></li>
          <li><a href="/screen-recorder/how-it-works/">How Qulift Screen Recorder works</a></li>
        </ul>
      </Section>
    </Article>
  );
}
