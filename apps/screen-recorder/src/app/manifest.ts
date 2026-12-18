import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Qulift Screen Recorder — Free Browser Screen Recorder & Video Tools",
    short_name: "Screen Recorder",
    description:
      "Record your screen, voice and camera in your browser, then trim, compress, convert WebM to MP4, or make GIFs with no uploads and no watermark.",
    start_url: "/screen-recorder/",
    display: "standalone",
    background_color: "#f6f8fd",
    theme_color: "#2453f5",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
