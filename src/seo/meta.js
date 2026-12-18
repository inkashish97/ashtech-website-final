/* Per-page SEO: title, description, keywords, canonical URL, social tags and JSON-LD schema.
   Used by the client (on navigation) and by the build-time prerender (static HTML per page),
   and to generate sitemap.xml and llms.txt from the same content, so new services, posts and
   case studies are picked up automatically. */
import { SITE_URL, pathFor } from "../router.js";
import { ALL_SERVICES, SERVICE_CATEGORIES } from "../data/services.js";
import { getServiceContent } from "../content/services/loader.js";
import { SERVICE_SEO } from "../data/serviceSeo.js";
import { getContent } from "../content/pages.js";
import { visitUrl } from "../data/clients.js";
import { BLOG_POSTS } from "../content/blog/index.js";
import { CASE_DETAILS } from "../content/case-studies/index.js";
import { FULL_FAQS, HOME_FAQS } from "../data/site.js";
import { SOCIAL_LINKS } from "../data/social.js";

export const BRAND = "Qulift Technologies";
const SHORT = "Qulift";
export const DEFAULT_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Qulift Technologies — Digital Marketing, SEO & Web Development" };
const EMAIL = "hello@qulift.com";
const ORG_ID = SITE_URL + "/#organization";
const SITE_ID = SITE_URL + "/#website";
const AREAS = ["India", "United States", "Canada", "United Kingdom", "Australia", "Europe", "Africa", "Latin America", "Asia"];
const abs = (p) => (/^https?:/.test(p) ? p : SITE_URL + p);

/* "Title | Qulift Technologies", falling back to shorter suffixes to stay within ~60 characters. */
function brandTitle(t) {
  for (const s of [` | ${BRAND}`, ` | ${SHORT}`, ""]) if ((t + s).length <= 60) return t + s;
  return t;
}
/* Keep descriptions within ~155 characters, ending on a whole word. */
function clip(d, max = 155) {
  d = String(d).replace(/\s+/g, " ").trim();
  if (d.length <= max) return d;
  const cut = d.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]\s*$/, "") + "…";
}
function toIso(d) {
  const t = Date.parse(d + " 00:00:00 UTC");
  return isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
}

/* Content text without its **bold** and [link](/path/) marks. */
const plain = (t) => String(t).replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const STATIC_PAGES = {
  "privacy-policy": {
    title: "Privacy Policy | Qulift Technologies",
    description: "How Qulift Technologies collects, uses and protects personal data, with rights under GDPR, UK GDPR, CCPA, PIPEDA, the Australian Privacy Act, PDPA and DPDP.",
    keywords: ["Qulift privacy policy", "GDPR", "data protection"],
    type: "WebPage", crumb: "Privacy Policy",
  },
  terms: {
    title: "Terms of Use | Qulift Technologies",
    description: "The terms that apply when you use qulift.com and the free Qulift SEO Audit Tool, including intellectual property, liability and links to other sites.",
    keywords: ["Qulift terms of use"],
    type: "WebPage", crumb: "Terms of Use",
  },
  "cookie-policy": {
    title: "Cookie Policy | Qulift Technologies",
    description: "Which cookies qulift.com uses, how Google Consent Mode v2 works on the site, and how to accept or reject analytics and advertising cookies at any time.",
    keywords: ["Qulift cookie policy", "Consent Mode v2"],
    type: "WebPage", crumb: "Cookie Policy",
  },
  home: {
    title: "Digital Marketing, SEO & Web Development Agency | Qulift",
    description: "Qulift Technologies is a digital marketing and web development agency. SEO, Google & Meta Ads, social media, websites and AI automation that grow revenue.",
    keywords: ["digital marketing agency", "SEO agency", "web development company", "Google Ads agency", "social media marketing", "AI SEO", "website design"],
    type: "WebPage",
  },
  services: {
    title: "Digital Marketing & Web Development Services | Qulift",
    description: "SEO, Google & Meta Ads, social media marketing, website design and development, and AI automation, delivered as one accountable growth program.",
    keywords: ["digital marketing services", "SEO services", "PPC management", "web development services", "social media marketing services"],
    type: "CollectionPage", crumb: "Services",
  },
  about: {
    title: "About Qulift Technologies — Our Team & Approach",
    description: "Meet Qulift Technologies: SEO specialists, ad buyers, designers and developers who measure marketing by the customers and revenue it brings in.",
    keywords: ["about Qulift Technologies", "digital marketing team", "SEO specialists", "web developers"],
    type: "AboutPage", crumb: "About",
  },
  portfolio: {
    title: "Portfolio — Websites, SEO & Social Media Work | Qulift",
    description: "Real client work from Qulift Technologies: websites, SEO programs and social media campaigns for businesses in Canada, Australia, Latin America and beyond.",
    keywords: ["web design portfolio", "SEO portfolio", "digital marketing portfolio", "website examples"],
    type: "CollectionPage", crumb: "Portfolio",
  },
  "case-studies": {
    title: "Case Studies — SEO, Web & Social Results | Qulift",
    description: "Detailed case studies from Qulift Technologies: the challenge, the strategy and what changed for each client's website, search visibility and social growth.",
    keywords: ["digital marketing case studies", "SEO case study", "web design case study", "social media case study"],
    type: "CollectionPage", crumb: "Case Studies",
  },
  industries: {
    title: "Industries We Serve — Digital Marketing by Sector | Qulift",
    description: "Digital marketing, SEO and web development for SaaS, ecommerce, healthcare, real estate, finance, education, legal, travel, home services and more.",
    keywords: ["industry marketing agency", "ecommerce marketing", "healthcare marketing", "real estate SEO", "SaaS marketing"],
    type: "CollectionPage", crumb: "Industries",
  },
  blog: {
    title: "Digital Marketing & SEO Blog | Qulift Technologies",
    description: "Practical guides on SEO, AI search, Google and Meta Ads, web design and small business marketing from the Qulift Technologies team.",
    keywords: ["SEO blog", "digital marketing blog", "AI SEO guide", "Google Ads tips", "web design trends"],
    type: "CollectionPage", crumb: "Blog",
  },
  faq: {
    title: "FAQs — SEO, Ads & Web Development | Qulift Technologies",
    description: "Answers to common questions about SEO timelines and pricing, Google vs Meta Ads, AI SEO, contracts, reporting and working with Qulift Technologies.",
    keywords: ["SEO FAQ", "digital marketing FAQ", "how much does SEO cost", "AI SEO questions"],
    type: "WebPage", crumb: "FAQ",
  },
  contact: {
    title: "Contact Qulift Technologies — Get a Free Proposal",
    description: "Tell us about your goals and get a free growth proposal from Qulift Technologies. We reply within one business day, wherever you are in the world.",
    keywords: ["contact digital marketing agency", "free SEO proposal", "free marketing consultation"],
    type: "ContactPage", crumb: "Contact",
  },
};

export function findService(slug) { return ALL_SERVICES.find(s => s.slug === slug); }
export function findPost(slug) { return getContent("post", slug) || BLOG_POSTS.find(p => p.slug === slug); }
export function findCase(slug) { return getContent("case-study", slug) || CASE_DETAILS.find(c => c.slug === slug); }

/* Does this route point at real content? (Unknown slugs become 404s, not duplicate pages.) */
export function routeExists({ page, param }) {
  if (page === "service") return !!findService(param);
  if (page === "post") return !!findPost(param);
  if (page === "case-study") return !!findCase(param);
  return !!STATIC_PAGES[page];
}

const ORGANIZATION = {
  "@type": "Organization", "@id": ORG_ID, name: BRAND, alternateName: SHORT, url: SITE_URL + "/",
  logo: { "@type": "ImageObject", url: SITE_URL + "/icon-512.png", width: 512, height: 512 },
  image: SITE_URL + DEFAULT_IMAGE.url, email: EMAIL,
  description: "Digital marketing and web development agency: SEO, AI search optimization, paid ads, social media, websites and AI automation.",
  areaServed: AREAS,
  knowsAbout: ["Search engine optimization", "Generative engine optimization", "Google Ads", "Meta Ads", "Social media marketing", "Web development", "UI/UX design", "Marketing automation"],
  sameAs: SOCIAL_LINKS.map(l => l.url),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: EMAIL, availableLanguage: ["English", "Hindi", "Spanish"] },
};
const WEBSITE = { "@type": "WebSite", "@id": SITE_ID, url: SITE_URL + "/", name: BRAND, publisher: { "@id": ORG_ID }, inLanguage: "en" };

const faqSchema = (faqs) => faqs && faqs.length ? {
  "@type": "FAQPage",
  mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
} : null;

function crumbsFor(route, name) {
  const items = [{ name: "Home", path: "/" }];
  const { page } = route;
  if (page === "service") items.push({ name: "Services", path: pathFor("services") });
  if (page === "post") items.push({ name: "Blog", path: pathFor("blog") });
  if (page === "case-study") items.push({ name: "Case Studies", path: pathFor("case-studies") });
  if (page !== "home") items.push({ name, path: pathFor(route.page, route.param) });
  return items;
}

/* Everything the <head> of one page needs. */
export function getSeo(route) {
  const { page, param } = route;
  let title, description, keywords, type = "WebPage", name, image = DEFAULT_IMAGE, ogType = "website";
  const extra = [];

  if (page === "service") {
    const s = findService(param);
    const c = getServiceContent(s.slug) || {};
    name = s.name;
    const k = SERVICE_SEO[s.slug];
    title = brandTitle(k ? k.title : `${s.name} Services`);
    description = c.blurb ? clip(`${k ? k.h1 : s.name}: ${c.blurb.charAt(0).toLowerCase() + c.blurb.slice(1)}${/[.!?]$/.test(c.blurb) ? "" : "."} For businesses in the USA, UK, Canada, Australia and beyond.`) : clip(`${s.blurb} ${k ? k.h1 : s.name + " services"} for businesses in the USA, UK, Canada, Australia, Singapore, Finland and India.`);
    const n = s.name.toLowerCase();
    keywords = k ? [...k.kw, "Qulift Technologies"] : [n, `${n} services`, `${n} agency`, `${n} company`, s.category.toLowerCase(), "Qulift Technologies"];
    extra.push({
      "@type": "Service", "@id": abs(pathFor(page, param)) + "#service", name: s.name, serviceType: s.name,
      description: s.blurb, provider: { "@id": ORG_ID }, areaServed: AREAS, category: s.category,
      url: abs(pathFor(page, param)),
    });
    const fq = faqSchema(c.faqs);
    if (fq) extra.push(fq);
  } else if (page === "post") {
    const b = findPost(param);
    name = b.title;
    title = brandTitle(b.title);
    description = clip(b.excerpt.length < 110 ? `${b.excerpt} A practical guide from the Qulift Technologies team.` : b.excerpt);
    keywords = [b.tag.toLowerCase(), ...b.title.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ").filter(w => w.length > 3).slice(0, 5), "Qulift Technologies blog"];
    type = "WebPage"; ogType = "article";
    const date = toIso(b.date);
    extra.push({
      "@type": "BlogPosting", "@id": abs(pathFor(page, param)) + "#article", headline: b.title, description: b.excerpt,
      datePublished: date, dateModified: b.modified || date, articleSection: b.tag,
      timeRequired: b.mins ? `PT${b.mins}M` : undefined,
      author: { "@type": "Organization", name: b.author || `${BRAND} Editorial Team`, url: SITE_URL + "/about/" },
      publisher: { "@id": ORG_ID }, image: SITE_URL + DEFAULT_IMAGE.url,
      mainEntityOfPage: abs(pathFor(page, param)), inLanguage: "en",
    });
    extra.push(faqSchema(b.faqs));
  } else if (page === "case-study") {
    const d = findCase(param);
    name = d.client.name;
    title = brandTitle(`${d.client.name} Case Study: ${d.client.services.join(" & ")}`);
    if (title.length > 60) title = brandTitle(`${d.client.name} Case Study`);
    description = clip(`${d.overview} See the challenge, strategy and results.`);
    keywords = [`${d.client.name.toLowerCase()} case study`, ...d.client.services.map(x => `${x.toLowerCase()} case study`), "Qulift Technologies"];
    image = { url: d.img, width: 1280, height: 800, alt: `${d.client.name} website designed by Qulift Technologies` };
    ogType = "article";
    extra.push({
      "@type": "Article", "@id": abs(pathFor(page, param)) + "#article", headline: `${d.client.name} case study`,
      description: d.overview, about: { "@type": "Organization", name: d.client.name, url: visitUrl(d.client.url) || undefined },
      author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, image: abs(d.img), mainEntityOfPage: abs(pathFor(page, param)),
    });
    extra.push(faqSchema(d.faqs));
  } else {
    const p = STATIC_PAGES[page] || STATIC_PAGES.home;
    ({ title, description, keywords } = p);
    type = p.type; name = p.crumb || BRAND;
    if (page === "home") { const fq = faqSchema(HOME_FAQS); if (fq) extra.push(fq); }
    if (page === "faq") extra.push(faqSchema(FULL_FAQS));
    if (page === "services") extra.push({
      "@type": "ItemList", name: "Qulift Technologies services",
      itemListElement: ALL_SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(pathFor("service", s.slug)) })),
    });
    if (page === "blog") extra.push({
      "@type": "ItemList", name: "Qulift Technologies blog posts",
      itemListElement: BLOG_POSTS.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.title, url: abs(pathFor("post", b.slug)) })),
    });
    if (page === "case-studies") extra.push({
      "@type": "ItemList", name: "Qulift Technologies case studies",
      itemListElement: CASE_DETAILS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `${d.client.name} case study`, url: abs(pathFor("case-study", d.slug)) })),
    });
  }

  const path = pathFor(page, param);
  const canonical = abs(path);
  const crumbs = crumbsFor(route, name);
  const graph = [
    ORGANIZATION, WEBSITE,
    {
      "@type": type, "@id": canonical + "#webpage", url: canonical, name: title, description,
      isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID }, inLanguage: "en",
      primaryImageOfPage: { "@type": "ImageObject", url: abs(image.url) },
      ...(crumbs.length > 1 ? { breadcrumb: { "@id": canonical + "#breadcrumb" } } : {}),
    },
    ...(crumbs.length > 1 ? [{
      "@type": "BreadcrumbList", "@id": canonical + "#breadcrumb",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
    }] : []),
    ...extra.filter(Boolean),
  ];
  return { title, description, keywords, canonical, path, image: { ...image, url: abs(image.url) }, ogType, schema: { "@context": "https://schema.org", "@graph": graph } };
}

export const NOT_FOUND_SEO = {
  title: `Page not found | ${BRAND}`, description: "The page you're looking for doesn't exist. Browse our services, case studies and blog instead.",
  keywords: [], canonical: null, robots: "noindex, follow", image: { ...DEFAULT_IMAGE, url: abs(DEFAULT_IMAGE.url) }, ogType: "website", schema: null,
};

/* Every indexable route, with sitemap hints. */
export function allRoutes() {
  const r = (page, param = null, priority = 0.6, changefreq = "monthly", lastmod) => ({ page, param, priority, changefreq, lastmod });
  const latestPost = BLOG_POSTS.map(b => toIso(b.date)).filter(Boolean).sort().pop();
  return [
    r("home", null, 1.0, "weekly"), r("services", null, 0.9, "monthly"),
    ...ALL_SERVICES.map(s => r("service", s.slug, 0.8, "monthly")),
    r("case-studies", null, 0.7), ...CASE_DETAILS.map(d => r("case-study", d.slug, 0.6)),
    r("portfolio", null, 0.6), r("industries", null, 0.6), r("about", null, 0.6),
    r("blog", null, 0.7, "weekly", latestPost), ...BLOG_POSTS.map(b => r("post", b.slug, 0.7, "yearly", toIso(b.date))),
    r("faq", null, 0.5), r("contact", null, 0.7),
    r("privacy-policy", null, 0.2, "yearly"), r("terms", null, 0.2, "yearly"), r("cookie-policy", null, 0.2, "yearly"),
  ];
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function sitemapXml(buildDate, extraUrls = []) {
  const urls = [
    ...allRoutes().map(r => ({ loc: abs(pathFor(r.page, r.param)), lastmod: r.lastmod || buildDate, changefreq: r.changefreq, priority: r.priority })),
    ...extraUrls,
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(u => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority.toFixed(1)}</priority>\n  </url>`).join("\n") +
    `\n</urlset>\n`;
}

/* Static fallback; on Cloudflare the functions/robots.txt.js Function answers instead. */
export function robotsTxt() {
  return `# robots.txt for ${BRAND}\nUser-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\nSitemap: ${SITE_URL}/screen-recorder/sitemap.xml\n`;
}

/* llms.txt (llmstxt.org): a plain-Markdown map of the site for AI assistants and answer engines. */
export function llmsTxt() {
  const line = (label, path, desc) => `- [${label}](${abs(path)})${desc ? ": " + desc : ""}`;
  const out = [
    `# ${BRAND}`, "",
    `> ${BRAND} (Qulift) is a digital marketing and web development agency serving businesses in India, the USA, Canada, the UK, Australia, Europe, Africa, Latin America and Asia. Services cover SEO, AI search optimization (AEO/GEO), Google, Meta, LinkedIn and Microsoft Ads, social media marketing, website design and development (WordPress, React, Shopify), UI/UX and graphic design, AI chatbots, marketing automation, content and email marketing, and analytics.`, "",
    `Contact: ${EMAIL}. Free proposals and strategy calls via ${SITE_URL}/contact/. Month-to-month engagements after an initial 3-month commitment for strategy-heavy work; clients own all accounts, data and code.`, "",
    `Social: ${SOCIAL_LINKS.map(l => `[${l.name}](${l.url})`).join(", ")}.`, "",
    "## Main pages",
    line("Home", "/", "overview, results, process and FAQs"),
    line("Services", "/services/", "every service by category"),
    line("About", "/about/", "team and approach"),
    line("Case studies", "/case-studies/", "client challenges, strategies and outcomes"),
    line("Portfolio", "/portfolio/", "websites, SEO and social media work"),
    line("Industries", "/industries/", "sectors served"),
    line("FAQ", "/faq/", "pricing, timelines, contracts and reporting"),
    line("Contact", "/contact/", "free proposal and strategy call"),
    line("Free SEO Audit Tool", "/seo-audit-tool/", "instant on-page, technical, content and AI-visibility audit of any URL"),
    line("Free AI Visibility Checker", "/ai-visibility-checker/", "GEO and AEO audit, AI crawler access check, and AI brand mention and citation tracking"),
    line("Free Screen Recorder", "/screen-recorder/", "record screen, voice and camera in the browser, plus a webcam recorder, video trimmer, compressor, WebM to MP4 and video to GIF; files never leave the device"), "",
  ];
  SERVICE_CATEGORIES.forEach(cat => {
    out.push(`## Services: ${cat.label}`);
    cat.items.forEach(s => out.push(line(s.name, pathFor("service", s.slug), s.blurb)));
    out.push("");
  });
  out.push("## Case studies");
  CASE_DETAILS.forEach(d => out.push(line(d.client.name, pathFor("case-study", d.slug), d.overview)));
  out.push("", "## Blog");
  BLOG_POSTS.forEach(b => out.push(line(b.title, pathFor("post", b.slug), b.excerpt)));
  out.push("", "## Optional", line("Sitemap", "/sitemap.xml"), "");
  return out.join("\n");
}

/* The <head> tags for one page, as an HTML string (used by the prerender). */
export function headHtml(seo) {
  const t = [];
  t.push(`<title>${esc(seo.title)}</title>`);
  t.push(`<meta name="description" content="${esc(seo.description)}" />`);
  if (seo.keywords && seo.keywords.length) t.push(`<meta name="keywords" content="${esc(seo.keywords.join(", "))}" />`);
  t.push(`<meta name="robots" content="${seo.robots || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}" />`);
  if (seo.canonical) t.push(`<link rel="canonical" href="${esc(seo.canonical)}" />`);
  t.push(`<meta property="og:site_name" content="${BRAND}" />`, `<meta property="og:locale" content="en_US" />`);
  t.push(`<meta property="og:type" content="${seo.ogType}" />`);
  t.push(`<meta property="og:title" content="${esc(seo.title)}" />`, `<meta property="og:description" content="${esc(seo.description)}" />`);
  if (seo.canonical) t.push(`<meta property="og:url" content="${esc(seo.canonical)}" />`);
  t.push(`<meta property="og:image" content="${esc(seo.image.url)}" />`, `<meta property="og:image:width" content="${seo.image.width}" />`, `<meta property="og:image:height" content="${seo.image.height}" />`, `<meta property="og:image:alt" content="${esc(seo.image.alt)}" />`);
  t.push(`<meta name="twitter:card" content="summary_large_image" />`, `<meta name="twitter:title" content="${esc(seo.title)}" />`, `<meta name="twitter:description" content="${esc(seo.description)}" />`, `<meta name="twitter:image" content="${esc(seo.image.url)}" />`, `<meta name="twitter:image:alt" content="${esc(seo.image.alt)}" />`);
  if (seo.schema) t.push(`<script type="application/ld+json">${JSON.stringify(seo.schema).replace(/</g, "\\u003c")}</script>`);
  return t.join("\n    ");
}
