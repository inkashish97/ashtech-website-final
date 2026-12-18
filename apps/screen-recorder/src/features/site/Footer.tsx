const GROUPS = [
  {
    title: "Tools",
    links: [
      { href: "/screen-recorder/", label: "Screen recorder" },
      { href: "/screen-recorder/webcam-recorder/", label: "Webcam recorder" },
      { href: "/screen-recorder/video-trimmer/", label: "Video trimmer" },
      { href: "/screen-recorder/video-compressor/", label: "Video compressor" },
      { href: "/screen-recorder/webm-to-mp4/", label: "WebM to MP4" },
      { href: "/screen-recorder/video-to-gif/", label: "Video to GIF" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/screen-recorder/record-zoom-teams-meeting/", label: "Record a Zoom or Teams meeting" },
      { href: "/screen-recorder/record-tutorial-with-face/", label: "Record a tutorial with your face" },
      { href: "/screen-recorder/screen-recording-no-sound/", label: "Fix a recording with no sound" },
    ],
  },
  {
    title: "Qulift Screen Recorder",
    links: [
      { href: "/screen-recorder/how-it-works/", label: "How Qulift Screen Recorder works" },
      { href: "/screen-recorder/about/", label: "About" },
      { href: "/screen-recorder/contact/", label: "Contact" },
      { href: "/screen-recorder/privacy/", label: "Privacy" },
      { href: "/screen-recorder/terms/", label: "Terms" },
      { href: "/screen-recorder/disclaimer/", label: "Disclaimer" },
      { href: "/screen-recorder/editorial-policy/", label: "Editorial and corrections" },
    ],
  },
];

/** Full page loads, so that a link always leads to a start screen. */
export function Footer() {
  return (
    <footer className="mt-16 border-t border-rule bg-surface">
      <div className="page-width py-12">
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-head text-base font-bold text-ink">Qulift Screen Recorder</p>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-muted">
              Free browser-based screen recorder and video tools. Your recordings and files stay on your own device.
            </p>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-muted">
              A free tool by{" "}
              <a className="font-semibold text-ink underline underline-offset-4" href="https://qulift.com/">Qulift Technologies</a>.
            </p>
          </div>
          {GROUPS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-ink">{title}</p>
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a className="inline-block py-1 text-[14.5px] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline" href={href}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 border-t border-rule pt-6 text-xs text-muted">
          Qulift Screen Recorder isn&apos;t connected to Zoom, Microsoft, Google or any other company it names.
        </p>
      </div>
    </footer>
  );
}
