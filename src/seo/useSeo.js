import { useEffect } from "react";

/* Keeps <head> in step with the current page after in-app navigation. The first page load
   already has these tags in its prerendered HTML. */
function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (content == null || content === "") { if (el) el.remove(); return; }
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
}

export function useSeo(seo) {
  useEffect(() => {
    document.title = seo.title;
    setMeta("name", "description", seo.description);
    setMeta("name", "keywords", seo.keywords && seo.keywords.join(", "));
    setMeta("name", "robots", seo.robots || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    let link = document.head.querySelector('link[rel="canonical"]');
    if (seo.canonical) {
      if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
      link.href = seo.canonical;
    } else if (link) link.remove();
    setMeta("property", "og:type", seo.ogType);
    setMeta("property", "og:title", seo.title);
    setMeta("property", "og:description", seo.description);
    setMeta("property", "og:url", seo.canonical);
    setMeta("property", "og:image", seo.image.url);
    setMeta("property", "og:image:width", String(seo.image.width));
    setMeta("property", "og:image:height", String(seo.image.height));
    setMeta("property", "og:image:alt", seo.image.alt);
    setMeta("name", "twitter:title", seo.title);
    setMeta("name", "twitter:description", seo.description);
    setMeta("name", "twitter:image", seo.image.url);
    setMeta("name", "twitter:image:alt", seo.image.alt);
    let ld = document.head.querySelector('script[type="application/ld+json"]');
    if (seo.schema) {
      if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; document.head.appendChild(ld); }
      ld.textContent = JSON.stringify(seo.schema);
    } else if (ld) ld.remove();
  }, [seo]);
}
