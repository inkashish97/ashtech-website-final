# Qulift Technologies: SEO, AEO, GEO, Content and Structure Audit

**Site:** https://qulift.com · **Audit date:** 10 December 2026
**Target markets:** USA, UK, Canada, Australia, Singapore, Finland, India
**Status:** Phase 1 implemented on 10 December 2026 (see "Phase 1 status" below). Phases 2–3 are waiting on the inputs in section 7.

### Phase 1 status
- **Done:**
  - www → qulift.com 301 (Cloudflare Redirect Rule, one hop, path and query kept); HSTS header.
  - Privacy policy, terms and cookie policy pages: templates to be reviewed by you or a lawyer.
  - Cookie banner with Google Consent Mode v2 (opt-in for EU/EEA/UK/CH, opt-out elsewhere), on the main site and the SEO tool.
  - Self-hosted, preloaded fonts (Google Fonts and IBM Plex Mono removed).
  - Service content loaded per page: JS bundle down from 443 KB to 338 KB.
  - WebP images (1.74 MB → 0.83 MB).
  - Keyword-first H1s and titles for all service pages; new home H1 and intro; case-study H1s; SEO tool meta description trimmed to 155 characters.
  - Every service page now links to all sibling services, so there are no single-link orphans.
  - Palette moved to the logo colours (navy, blue, violet).
  - Home page reordered (portfolio block and duplicate CTA removed).
  - Unverifiable stats, the "Accepting 4 partners" pill, the placeholder phone number, the non-working WhatsApp button and the unconfirmed city names removed.
  - Serif-font bug in the mobile bottom bar fixed.
- **Not done in Phase 1:**
  - pages.dev 301. Cloudflare Redirect Rules don't apply to pages.dev, and a Pages Function on every request isn't worth the quota; `Disallow: /` plus canonicals remain.
  - Search Console verification: needs your Google sign-in.
  - The Google reviews block ("5.0") was kept because it links to your Google Business Profile. Please confirm the rating is accurate.

---

## 1. Executive summary

The technical base is strong. Every page is prerendered to HTML and has a unique title, meta description, canonical, breadcrumbs and JSON-LD. The site has an XML sitemap, a host-aware robots.txt and llms.txt, and there are no broken internal links.

Most problems are **content credibility and international readiness**, plus a few P0 business and legal gaps:

| # | Issue | Why it matters | Priority |
|---|---|---|---|
| 1 | **The contact and newsletter forms don't send anything.** They show "Thank you", but no data goes anywhere. | Every enquiry is lost. This is the biggest conversion problem on the site. | **P0** |
| 2 | **25 of 31 service pages are near-duplicates.** They come from one template with only the service name swapped (95–96% identical text in 5-word-phrase comparison). | Google's helpful-content and duplicate-content systems demote templated pages, and AI engines won't cite them. | **P0** |
| 3 | **Claims that can't be verified:** "850+ projects", "4.8x average ROAS", "97% retention", "Rated 5.0 on Google", "312% YoY", "Accepting 4 new partners", testimonials signed only with initials, and the placeholder phone number +91 98765 43210. | They hurt trust (E-E-A-T). Fake or unverifiable reviews and claims carry legal risk under the US FTC rule on fake reviews (2024), the UK DMCC Act 2024 and the Australian Consumer Law. | **P0** |
| 4 | **No privacy policy, terms or cookie consent**, although GTM is live and the site targets the UK, Finland (EU), Singapore, Canada and Australia. | Breaches GDPR / UK GDPR / ePrivacy for analytics cookies. Google Consent Mode v2 is needed for EEA and UK ads and measurement. | **P0** |
| 5 | **www.qulift.com returns 200 instead of a 301** to qulift.com. http://www goes through https://www and lands on a 200 page. | Duplicate host. Canonicals limit the damage, but a 301 is the correct fix. | **P0** |
| 6 | **No international targeting:** no market pages, no hreflang, US spelling only, USD only, no local proof or contact details. | The site can't rank for country-specific queries ("SEO agency Singapore", "SEO agency UK"). | **P1** |
| 7 | **Service H1s all end in "…that pays for itself".** Case-study H1s are "{Client} case study". | Weak, templated headings that waste the strongest on-page keyword signal. | **P1** |
| 8 | **Thin content:** case studies have 175–205 words and no numbers. The 6 blog posts have 410–550 words. Authors are "Qulift Editorial Team" and there are no people anywhere on the site. | Low E-E-A-T. No Person entities for Google or AI engines to trust. | **P1** |
| 9 | **Speed:** one 443 KB JS bundle (111 KB gzipped) holds every blog and service text. Three Google Font families are render-blocking. Images are JPG/PNG only, with no WebP or AVIF. | LCP and INP on mobile, especially on Indian and Singapore mobile networks. | **P1** |
| 10 | **Orphan service pages:** 9 service pages are linked only from /services/: analytics, CRO, ecommerce SEO, enterprise SEO, Shopify, maintenance, YouTube, off-page SEO and GEO. | Weak internal PageRank, so these pages are slow to rank. | **P1** |
| 11 | **Industries is one page** with 12 icon cards and no industry pages. | Misses industry-specific commercial queries and topical authority. | **P2** |
| 12 | **The brand palette doesn't match the new logo.** The site uses indigo plus teal; the logo is blue → violet plus navy. | Feels less premium and less consistent. | **P2** |

> **Note on data:** Google PageSpeed Insights was over its daily quota during this audit, so Core Web Vitals figures are not measured here. Speed findings come from the build itself (bundle size, fonts, image formats). Keyword volumes below are **directional estimates from market knowledge**. They must be confirmed in Google Keyword Planner and Search Console before final prioritisation. No paid SEO tool (Ahrefs, Semrush, DataForSEO) was used.

---

## 2. Findings by area

### 2.1 Design and user experience
- **Strengths:** clean layout, dark mode, sticky header with mega-menu, consistent cards, good mobile stacking, clear primary CTA ("Book Free Consultation").
- **The homepage has 14 sections.** That's long and repetitive: an SEO tool band, two proof sections, a CTA banner and a contact form. Recommended order:
  1. Hero (value proposition and proof)
  2. Client logos
  3. Services (5 categories)
  4. Results and case studies
  5. Process
  6. Testimonials
  7. Markets served
  8. FAQ
  9. Contact
- **The hero H1 is generic:** "Grow your business with data-driven marketing & AI solutions". Lead with positioning and the main keyword instead, for example *"SEO, Paid Ads & Web Development Agency for Growing Brands Worldwide"*, with a sub-line naming the markets.
- **Mobile clutter:** the sticky "Book now" bar, the WhatsApp bubble, the chat bubble and the back-to-top button all compete at the bottom of the screen. Keep the sticky bar and **one** floating button.
- **The palette doesn't match the new logo.** Move to logo-derived tokens: navy `#0A1030`, blue `#1E5BFF`, violet `#7A3CFF`, with neutral greys, and drop teal as the main accent.
- **Typography:** Sora + Instrument Sans works. Remove IBM Plex Mono (it's used in only 8 rules) to save a font request.
- **Trust layer to add:** platform badges, but **only for certifications you actually hold** (Google Partner, Meta Business Partner, HubSpot, Shopify Partner, Clutch or GoodFirms profiles). Add named testimonials with photo, role and company (with permission), a case-study result in the hero, and a "Markets we serve" strip.
- **Conversion:** a working form with a short first step (name, email, website, service). Add a "Book a call" calendar link (Calendly or Google Calendar booking), currency-aware budget ranges on market pages, and WhatsApp for IN and SG, email or call for the US, UK and AU.

### 2.2 On-page SEO
- **Titles (40–60 characters) and descriptions (117–156) are within limits** and unique. They need **keyword and market refinement**, not a length fix (see the keyword map in section 5).
- One meta description is too long: `/seo-audit-tool/` has 185 characters.
- **H1s:** replace the templated "{Service} that pays for itself" pattern with keyword-first H1s, for example "Technical SEO Services" plus an outcome sub-headline.
- **H2/H3 structure** is present on service pages (8–14 H2s), but the templated pages share the same H2 wording.
- **URLs:** clean, lowercase, hyphenated, trailing slash, 308 redirect for no-slash. Keep them. Only merged pages need new URLs and 301s (section 3.3).
- **Images:** all have alt text and dimensions. Portfolio images are 120–190 KB JPGs, and filenames are fine. Add WebP/AVIF versions.
- **Internal links:** good related-reading links between services and blogs. Missing: links from industries to services and case studies, from case studies to the services used, and links into the 9 orphan pages.
- **FAQs:** every service page has FAQs (with FAQPage schema), but on templated pages they're the same questions with the name swapped. Rewrite them with service-specific questions.

### 2.3 International SEO
- Today the site is a single English site with no country signals beyond a list of countries in the body text.
- **Recommended model: one global English site plus 7 market hub pages, not 7 cloned sites.**

  | Market | URL | hreflang | Spelling | Currency | Local proof and trust |
  |---|---|---|---|---|---|
  | Global (default) | `/` | `en` + `x-default` | US | USD | All |
  | USA | `/us/` | `en-US` | US | USD | US clients; time-zone overlap (EST/PST); FTC-compliant reviews |
  | UK | `/uk/` | `en-GB` | British (optimisation) | GBP | UK GDPR, VAT note, GMT working hours |
  | Canada | `/ca/` | `en-CA` | Canadian (mostly US, some British) | CAD | **Sky Riders Transport** (Canadian client), PIPEDA |
  | Australia | `/au/` | `en-AU` | British/AU | AUD | **Dilvin Australia**, AEST hours, ACL-compliant claims |
  | Singapore | `/sg/` | `en-SG` | British | SGD | PDPA, SGT is a 2.5-hour overlap with IST (a selling point) |
  | Finland | `/fi/` | `en-FI` now, `fi-FI` later | British | EUR | GDPR, EU data processing; a Finnish version needs a native translator |
  | India | `/in/` | `en-IN` | British/IN | INR | Local team, GST invoices, WhatsApp |

- **hreflang only connects true equivalents:** the global homepage and the 7 hubs, each listing all 8 plus `x-default`, with self-canonicals. Service pages stay global, so they don't get hreflang and nothing is duplicated.
- **Country + service pages** (for example `/au/seo/`, `/uk/seo/`, `/sg/seo/`) come later, **only where there is demand and content that is genuinely unique**: local SERP examples, pricing in local currency, local case study and local FAQs. Start with SEO in AU, UK and SG, where commercial demand is highest. Don't spin up 7 × 31 pages.
- **Contact details:** name a real time-zone-friendly contact per market. **Don't** create fake local addresses. Google prohibits virtual or fake addresses for local listings, and it hurts trust.
- **Finland note:** most Finnish B2B buyers search in Finnish ("hakukoneoptimointi", "digimarkkinointi", "verkkosivujen teko", "markkinointitoimisto"). An English `/fi/` page will mostly capture international and English-language searches. Real reach in Finland needs a professionally translated `fi-FI` page.

### 2.4 Technical SEO

| Check | Result | Action |
|---|---|---|
| HTTPS | Valid; http → https 301 | Add an HSTS header |
| Host canonicalisation | **www returns 200** | 301 www → apex (Cloudflare Redirect Rule) |
| pages.dev mirror | 200 with `Disallow: /` | 301 the production `*.pages.dev` host to qulift.com, keeping preview hashes reachable |
| Trailing slash | 308 to slash version | OK |
| /index.html | 308 to / | OK |
| 404 | Real 404 status, noindex page | OK |
| Broken internal links | 0 | OK |
| Redirect chains or loops | Only `http://www` (2 hops) | Fixed by the www rule |
| Sitemap | 56 URLs, all 200 and indexable, `lastmod` = build date | Use a real per-page `lastmod`; add `/us/` … `/in/` with `xhtml:link` hreflang |
| robots.txt | Allows AI crawlers, blocks /api/, lists the sitemap | OK |
| Canonicals | Self-referencing and absolute on all pages | OK |
| Pagination | None (blog has 6 posts) | Not needed yet; add when the blog passes about 20 posts |
| Rendering | Full HTML in the prerender; content visible without JS | OK, good for crawlers and AI bots |
| JS bundle | 443 KB / 111 KB gzipped in one chunk | Split by route; keep only the current page's content in the initial bundle |
| Fonts | 3 Google Font families, render-blocking CSS | Self-host 2 families as WOFF2 subsets, preload them, drop Mono |
| Images | JPG/PNG only | Generate WebP/AVIF (needs the `sharp` dev dependency) |
| Caching | HTML `max-age=0`; assets immutable; brand files 7 days | OK |
| Search Console | Not verified yet | Verify qulift.com as a **Domain property** (DNS TXT in Cloudflare) and submit the sitemap |
| Structured data | Organization, WebSite, WebPage, BreadcrumbList, Service, FAQPage, BlogPosting, Article, ItemList, WebApplication | Add Person, ProfessionalService (only with a real address), Review (only real ones), Offer pricing on market pages |

### 2.5 AEO (answer engine optimisation)
- **Strengths:** FAQ blocks with schema, prerendered HTML, question-style FAQ page.
- **Gaps:**
  - No "answer-first" summaries (a 40–60 word direct answer under each question-style H2).
  - No comparison tables.
  - No step-by-step HowTo-style sections.
  - No "who it's for / what's included / how much / how long" block on service pages.
  - No glossary.
  - Brand facts aren't stated consistently. "30 services" vs 31 pages, "Gurugram · Bengaluru" in one place and nowhere else.
- **Add to every service page, in a fixed order:**
  1. What it is (a 50-word answer)
  2. Who it's for
  3. What's included (a table)
  4. Process (steps)
  5. Pricing range by market
  6. Timeline to results
  7. A case-study proof point
  8. FAQs written from People Also Ask phrasing

### 2.6 GEO (generative engine optimisation)
- AI engines cite pages with **specific, attributable facts**: numbers, named people, named clients, dated research. Today the site has none that can be verified.
- **Add:**
  - A named team with Person schema and LinkedIn `sameAs` links.
  - Case studies with real metrics and dates.
  - An "About Qulift" facts block: founded year, legal entity, headcount, locations, markets, services, certifications.
  - Original research: for example, a yearly "AI search visibility study" using the SEO tool data you already have.
- **Off-site entity building** (needs your team's work):
  - Profiles: Google Business Profile, only if you have a real office; Clutch, GoodFirms, DesignRush, LinkedIn company page.
  - Press, podcasts and guest articles in UK, AU and SG marketing publications.
  - Keep name, address, phone and description identical everywhere.
- **llms.txt** is in place and helps AI crawlers find the right pages. It is **not** a ranking factor. Keep it current, and add the market hubs and team.

### 2.7 Content
- **Strong pages to keep and improve:**
  - SEO: 1,510 words
  - Google Ads: 1,357 words
  - Website design: 1,294 words
  - AI chatbots: 1,278 words
  - Graphic design: 1,254 words
- **25 templated service pages need unique rewrites.** About 800–1,200 useful words each, written for search intent. Each needs a human expert review before publishing.
- **Merge overlapping pages**, so they don't compete for the same queries:
  - `ai-seo-aeo` + `generative-engine-optimization` → **"AI Search Optimisation (AEO & GEO)"** at `/services/ai-search-optimization/`, with 301s.
  - `linkedin-marketing` + `linkedin-ads` → **"LinkedIn Marketing & Ads"**, with a 301.
  - Keep Facebook and Instagram separate. Search demand differs ("instagram marketing agency" is a large query on its own).
- **Case studies:** expand to 600–900 words using this structure:
  1. Client and market
  2. Challenge
  3. Strategy
  4. Execution
  5. Results with numbers and a date range
  6. Client quote
  7. Services used
- **Blog:** grow from 6 to about 40 posts over 6 months in topic clusters (section 6). Use named authors.

### 2.8 Schema
- **Valid today:** the JSON-LD parses, and the types match the content on each page.
- **To add:**
  - `Person` for authors and team, on the About page and as the author of blog posts.
  - `ProfessionalService` / `LocalBusiness` **only if** a real public address exists.
  - `Offer` / `PriceSpecification` on market pages once pricing is published.
  - `Review` / `AggregateRating` **only** for genuine, verifiable reviews, never self-serving ratings on your own Organization.
- **Not applicable:** `Product`. You don't sell products; the SEO tool is already a free `WebApplication`.
- **Validation:** run after each phase in Google's Rich Results Test and validator.schema.org.

---

## 3. Recommended website structure

```
/                                   Global home (en, x-default)
├── /us/  /uk/  /ca/  /au/  /sg/  /fi/  /in/        Market hubs (hreflang cluster)
│     └── (phase 3) /au/seo/  /uk/seo/  /sg/seo/   Country × service, only where justified
├── /services/                      All services
│   ├── /services/seo/  /paid-ads/  /social-media/  /web-development/  /ai-automation/   Category hubs (new)
│   └── /services/{service}/        29 service pages (rewritten; 2 merged)
├── /industries/                    Industry index
│   └── /industries/{industry}/     6 industry pages backed by real case studies (new)
├── /case-studies/{client}/         Expanded case studies
├── /portfolio/
├── /pricing/                       "From" pricing by market (new)
├── /about/                         Story, facts, team
│   └── /about/team/{person}/       Author and expert pages, Person schema (new)
├── /blog/  /blog/{post}/  /blog/category/{topic}/
├── /resources/
│   ├── /seo-audit-tool/            (existing)
│   └── /glossary/                  SEO/AEO/GEO glossary (new, strong for AEO)
├── /contact/                       Working form + booking
├── /privacy-policy/  /terms/  /cookie-policy/     (new, required)
└── 404
```

### 3.1 First 6 industry pages (where you have real proof)

| Industry page | Proof |
|---|---|
| Immigration & visa consultants | Mabel Immigration, Quiero Ser Italiano |
| Home services & contractors | Urban Craft Renovation, Nexo Auto Glass |
| Transport & logistics | Sky Riders Transport (Canada) |
| Beauty & wellness | Mandalin Collective Beauty |
| Fashion & ecommerce | Dilvin Australia |
| Food & beverage brands | Luna De Miel |

The other 6 industries on today's list (SaaS, healthcare, real estate, fintech, legal, manufacturing) stay as cards until you have proof for them.

### 3.2 Redirects needed

| From | To | Type |
|---|---|---|
| `https://www.qulift.com/*` | `https://qulift.com/$1` | 301 |
| `ashtech-website-final.pages.dev/*` (production host only) | `https://qulift.com/$1` | 301 |
| `/services/ai-seo-aeo/` | `/services/ai-search-optimization/` | 301 |
| `/services/generative-engine-optimization/` | `/services/ai-search-optimization/` | 301 |
| `/services/linkedin-ads/` | `/services/linkedin-marketing/` | 301 |

---

## 4. Market terminology and search behaviour

| Market | How buyers search | Terms and spelling | Expectations and trust |
|---|---|---|---|
| **USA** | "agency" + service; heavy "near me" and city modifiers; high CPCs | optimization, PPC, "digital marketing agency", "SEO company" | Case studies with revenue numbers, Clutch reviews, US-hours calls, clear pricing |
| **UK** | "agency UK", "consultant"; price-sensitive B2B | optimisation, "paid search", "PPC agency", "web design agency" | Companies House-style transparency, GDPR, GBP pricing, no hype |
| **Canada** | "Canada", city names (Toronto, Vancouver, Calgary) | US spelling in most marketing copy | Bilingual awareness (French in Quebec), PIPEDA |
| **Australia** | City-led: "SEO Sydney", "SEO Melbourne", "SEO agency Brisbane"; "digital agency" | optimisation, "Google Ads agency" | ACL-compliant claims, local proof, AEST hours |
| **Singapore** | "SEO agency Singapore", "SEO services Singapore", "digital marketing Singapore"; very competitive | British spelling | Fast replies, WhatsApp, PDPA; ask about grant eligibility honestly and **verify current Enterprise Singapore grant rules before mentioning any grant** |
| **Finland** | Mostly Finnish-language queries; English for international roles | Finnish: hakukoneoptimointi, digimarkkinointi, Google Ads -mainonta, verkkosivut | GDPR, data in the EU, modest tone, EUR pricing |
| **India** | "company in India", "services in India", city names (Gurgaon is searched more than Gurugram, plus Bangalore, Delhi NCR); price-led | British/Indian English | INR pricing, GST invoices, WhatsApp, phone; very price-competitive |

---

## 5. Keyword-to-page map

**Intent key:** C = commercial, I = informational, L = local or market.
Volumes are directional. Validate them in Keyword Planner by country before writing.

### 5.1 Global and core service pages

| Page | Primary keyword | Secondary and semantic keywords | Intent |
|---|---|---|---|
| `/` | digital marketing agency | SEO and web development agency, international digital marketing agency, AI marketing agency | C |
| `/services/search-engine-optimization/` | SEO services | SEO agency, SEO company, organic search, SEO consultant | C |
| `/services/local-seo/` | local SEO services | Google Business Profile optimisation, local pack, near me SEO | C |
| `/services/technical-seo/` | technical SEO services | technical SEO audit, Core Web Vitals, crawlability, site speed | C |
| `/services/on-page-seo/` | on-page SEO services | content optimisation, meta tags, internal linking | C |
| `/services/off-page-seo/` | link building services | off-page SEO, digital PR, backlinks | C |
| `/services/ecommerce-seo/` | ecommerce SEO services | Shopify SEO, product page SEO, category SEO | C |
| `/services/enterprise-seo/` | enterprise SEO agency | large-site SEO, international SEO, multi-site SEO | C |
| `/services/ai-search-optimization/` (merged) | AI SEO services / GEO agency | answer engine optimisation, AI Overviews optimisation, ChatGPT SEO, LLM SEO | C |
| `/services/google-ads-management/` | Google Ads management | PPC management, Google Ads agency, paid search | C |
| `/services/meta-ads-management/` | Facebook ads agency | Meta ads management, Instagram ads | C |
| `/services/microsoft-ads/` | Microsoft Ads management | Bing Ads agency | C |
| `/services/linkedin-marketing/` (merged) | LinkedIn marketing agency | LinkedIn ads management, B2B LinkedIn lead generation | C |
| `/services/performance-marketing/` | performance marketing agency | ROAS, paid media, full-funnel ads | C |
| `/services/social-media-marketing/` | social media marketing agency | social media management services | C |
| `/services/instagram-marketing/` | Instagram marketing agency | Instagram management, Reels strategy | C |
| `/services/facebook-marketing/` | Facebook marketing services | Facebook page management | C |
| `/services/youtube-marketing/` | YouTube marketing agency | YouTube SEO, YouTube ads | C |
| `/services/website-design-development/` | website design and development company | web design agency, custom website development | C |
| `/services/wordpress-development/` | WordPress development company | WordPress agency, custom WordPress themes | C |
| `/services/shopify-development/` | Shopify development agency | Shopify store setup, Shopify experts | C |
| `/services/react-development/` | React development company | React.js agency, Next.js development | C |
| `/services/ui-ux-design/` | UI/UX design agency | web app design, UX audit | C |
| `/services/website-maintenance/` | website maintenance services | WordPress maintenance plans, website support | C |
| `/services/conversion-rate-optimization/` | CRO agency | conversion rate optimisation services, A/B testing | C |
| `/services/analytics-tracking/` | GA4 setup services | Google Tag Manager setup, conversion tracking, server-side tracking | C |
| `/services/content-marketing/` | content marketing agency | SEO content writing, B2B content | C |
| `/services/email-marketing/` | email marketing agency | Klaviyo agency, email automation | C |
| `/services/marketing-automation/` | marketing automation agency | HubSpot automation, CRM automation | C |
| `/services/ai-chatbot-development/` | AI chatbot development company | WhatsApp chatbot, customer support chatbot | C |
| `/services/graphic-design/` | graphic design services | brand identity design, logo design agency | C |
| `/seo-audit-tool/` | free SEO audit tool | website SEO checker, AI SEO checker | I/C |

### 5.2 Market hubs

| Page | Primary | Secondary | Notes |
|---|---|---|---|
| `/us/` | digital marketing agency USA | SEO agency USA, PPC management services, AI SEO agency | Lead with time-zone coverage and US case studies |
| `/uk/` | digital marketing agency UK | SEO agency UK, PPC agency UK, web design agency UK | British spelling throughout |
| `/ca/` | digital marketing agency Canada | SEO company Canada, SEO services Toronto/Vancouver (mention only, no fake offices) | Sky Riders case study |
| `/au/` | digital marketing agency Australia | SEO agency Australia, SEO Sydney/Melbourne (mention), Google Ads agency Australia | Dilvin Australia case study |
| `/sg/` | SEO agency Singapore | digital marketing agency Singapore, SEO services Singapore, Google Ads Singapore | Very competitive; publish strong proof |
| `/fi/` | digital marketing agency Finland | SEO services Finland, English-language marketing for Finnish companies; later fi-FI: digimarkkinointi, hakukoneoptimointi | Plan the Finnish version |
| `/in/` | digital marketing company in India | SEO company in India, website development company in India, digital marketing agency Gurgaon/Bangalore (only if a real office) | INR pricing, WhatsApp |

### 5.3 Phase 3 country × service candidates (validate demand first)
- `/au/seo/` (SEO agency Australia)
- `/uk/seo/` (SEO agency UK)
- `/sg/seo/` (SEO agency Singapore)
- `/us/google-ads/` (Google Ads agency USA)
- `/in/website-development/` (website development company in India)
- Possible addition: `/us/white-label-seo/`, **if you offer white-label services to agencies.** This is a strong international niche for India-based teams.

---

## 6. Blog and content strategy (first 6 months, about 34 new posts)

| Cluster (pillar page) | Informational | Commercial / comparison | Problem-solving |
|---|---|---|---|
| **SEO** (SEO services) | What is technical SEO?; How long does SEO take?; SEO checklist 2027 | SEO agency vs in-house; How much does SEO cost in the UK / US / AU / SG / India (one post per market) | Why did my traffic drop?; How to fix crawled-not-indexed |
| **AI search** (AI search optimisation) | What is GEO?; How AI Overviews choose sources; llms.txt explained | AEO vs GEO vs SEO (comparison table) | How to get cited by ChatGPT and Perplexity |
| **Paid ads** (Google Ads) | Google Ads Quality Score explained | Google Ads vs Meta Ads (refresh); PPC agency pricing by country | Why are my Google Ads not converting? |
| **Web** (website development) | Core Web Vitals explained | WordPress vs Shopify vs custom React | Website redesign SEO checklist (avoid traffic loss) |
| **Local and international** | Hreflang guide; International SEO structure (ccTLD vs subfolder) | Choosing an offshore marketing agency (honest pros and cons) | Google Business Profile suspended? |
| **Industry** | SEO for immigration consultants; marketing for contractors | — | Lead generation for transport companies |

**Rules:**
- Every post has a named author with credentials, a "last updated" date, an answer-first intro, at least one table or step list, links to the pillar service page, and sources cited.
- AI-assisted drafts are fine only after **expert review and added first-hand examples.**

---

## 7. What I need from you (blocking items)

| # | Item | Needed for |
|---|---|---|
| 1 | **Where should form enquiries go?** Option A: Cloudflare Email Routing + a Pages Function that emails hello@qulift.com (no new vendor; needs the mailbox and Email Routing enabled). Option B: Google Sheets or a CRM such as HubSpot (free). Option C: a form service such as Formspree. | Fixing P0 #1 |
| 2 | **Real numbers:** projects delivered, average results, retention, review rating and where it comes from (Google or Clutch link), founded year, team size | Replacing P0 #3 claims |
| 3 | **Real testimonials:** full name (or first name + company), role, company, permission, optional photo | Trust section, Review schema |
| 4 | **Team:** names, roles, photos, LinkedIn URLs, short bios (at least 2–4 people, including the founder) | Person schema, authors, E-E-A-T |
| 5 | **Real phone/WhatsApp number and business address** (or confirm there's no public address) | Contact, LocalBusiness decision |
| 6 | **Certifications and partner badges you actually hold** | Trust bar |
| 7 | **Pricing:** "starting from" ranges you're comfortable publishing (USD; I'll convert to GBP/CAD/AUD/SGD/EUR/INR, rounded) | Pricing and market pages |
| 8 | **Case-study metrics:** before/after numbers and dates for each client, plus a client quote if possible | Case-study expansion |
| 9 | **Legal entity name and registered country** | Privacy policy, terms, schema |
| 10 | **Cookie consent choice:** a lightweight self-built banner wired to Google Consent Mode v2 (no vendor), or a CMP such as Cookiebot | P0 #4 |
| 11 | **Do you offer white-label services to agencies?** | Possible high-value page |
| 12 | **Finnish translator** available later? | fi-FI version |

---

## 8. Implementation plan (phased)

**Phase 1: fixes and foundations (no new content from you needed). About 1–2 sessions.**
1. 301 www → apex and production pages.dev → apex (Cloudflare Redirect Rule, via the dashboard with your OK), and add HSTS.
2. Privacy policy, terms and cookie policy pages (templates you must review), plus a cookie banner with Consent Mode v2 (if option "self-built" is chosen).
3. Performance: self-hosted fonts, route-level code splitting, WebP/AVIF images, preloading the LCP image.
4. On-page: keyword-first H1s and title/meta refinements per the map, the long tool meta description, internal links into orphan pages.
5. Design refresh: palette aligned to the logo, a tighter homepage section order, mobile floating-button clean-up.
6. Hide or soften unverifiable claims until real data arrives (for example "Projects delivered" → "Markets served: 7").
7. Search Console: DNS TXT verification in Cloudflare (you sign in to Google), then submit the sitemap.

**Phase 2: international and structure. About 2–3 sessions.**
1. Build the 7 market hubs (unique copy, local spelling, currency, local proof, local FAQs) plus the hreflang cluster and sitemap hreflang.
2. Service category hubs, a pricing page, 6 industry pages, a glossary.
3. Merge the 4 overlapping pages into 2, with 301s.
4. Working contact form (per your choice) plus booking link.

**Phase 3: content depth and authority. Ongoing.**
1. Rewrite the 25 templated service pages (unique content, answer-first blocks, tables, service-specific FAQs). About 5 pages per session, each for your review.
2. Expand the 8 case studies with your metrics; add the team, Person schema and author pages.
3. Blog programme (section 6), 4–6 posts a month.
4. Country × service pages where demand is validated.
5. Off-site work: profiles, citations, digital PR (your team, with my briefs).

---

## 9. Final checklist (to complete after implementation)

### Technical
- [ ] www and pages.dev → apex 301, HSTS
- [ ] All indexable URLs return 200, are in the sitemap and self-canonical
- [ ] hreflang cluster valid (reciprocal, x-default, correct codes)
- [ ] No orphan pages; 0 broken links; no redirect chains
- [ ] Core Web Vitals passing on mobile (LCP < 2.5 s, INP < 200 ms, CLS < 0.1) in PSI and CrUX
- [ ] Search Console verified, sitemap submitted, coverage clean

### On-page
- [ ] Unique, keyword-mapped titles, descriptions and H1s
- [ ] No near-duplicate pages (under 30% shared text between service pages)
- [ ] Alt text, dimensions and modern formats on all images

### AEO
- [ ] Answer-first summaries under question-style headings
- [ ] Service-specific FAQs with FAQPage schema
- [ ] Comparison tables and step lists where useful; glossary live

### GEO and E-E-A-T
- [ ] Named authors and team with Person schema
- [ ] Verifiable facts, metrics and dates; real testimonials
- [ ] Consistent brand facts across the site, schema, llms.txt and social profiles
- [ ] External profiles (Clutch, LinkedIn, GBP if eligible) linked through `sameAs`

### Conversion and legal
- [ ] Forms deliver to the inbox or CRM (tested end to end)
- [ ] Market-specific CTAs and currency
- [ ] Privacy policy, terms, cookie consent with Consent Mode v2

### Schema
- [ ] Organization, WebSite, Service, BreadcrumbList, BlogPosting/Article, Person, FAQPage all valid in the Rich Results Test and validator.schema.org
