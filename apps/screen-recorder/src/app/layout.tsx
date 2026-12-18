import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SITE } from "@/config/site";
import { ClearLeftovers } from "@/features/site/ClearLeftovers";
import { Footer } from "@/features/site/Footer";
import { WebsiteJsonLd } from "@/features/site/JsonLd";
import { ToolMenu } from "@/features/site/ToolMenu";
import "./globals.css";

// The Qulift site's fonts: Sora for headings, Instrument Sans for text.
const sora = localFont({ src: "./fonts/sora-latin-wght-normal.woff2", weight: "100 800", variable: "--font-sora" });
const body = localFont({ src: "./fonts/instrument-sans-latin-wght-normal.woff2", weight: "400 700", variable: "--font-body" });

export const metadata: Metadata = {
  ...(SITE.url ? { metadataBase: new URL(SITE.url) } : {}),
  title: "Free Screen Recorder That Saves as You Go | Qulift",
  description:
    "Free screen recorder for your browser. Record your screen, voice and camera, then trim and download an MP4. No sign-up and no watermark.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: SITE.launched
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-video-preview": -1,
          "max-snippet": -1,
        },
      }
    : { index: false, follow: false },
  ...(SITE.adsenseClient ? { other: { "google-adsense-account": SITE.adsenseClient } } : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <WebsiteJsonLd />
        <header className="relative z-30 border-b border-rule bg-canvas">
          <div className="page-width flex items-center justify-between gap-4 py-3 max-sm:py-2.5 short:py-2">
            {/* The logo leads to the Qulift homepage, like the logos on the other Qulift tools. */}
            <p className="shrink-0 leading-tight">
              <a href="/" className="flex items-center gap-2.5" aria-label="Qulift Technologies home">
                {/* eslint-disable-next-line @next/next/no-img-element -- the Qulift mark lives in the main site's /brand/ folder */}
                <img src="/brand/qulift-mark-128.webp" alt="" width={36} height={36} className="size-9 shrink-0" />
                <span>
                  <b className="block font-head text-[17px] font-bold text-ink">Screen Recorder</b>
                  <small className="block text-xs text-muted">by Qulift Technologies</small>
                </span>
              </a>
            </p>
            <div className="flex items-center gap-3">
              <ToolMenu />
              <a href="/" className="hidden items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-muted hover:text-fern lg:inline-flex">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                Qulift site
              </a>
            </div>
          </div>
        </header>
        {children}
        <Footer />
        <ClearLeftovers />
      </body>
    </html>
  );
}
