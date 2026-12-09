# Qulift Technologies — Website

A production-ready React (Vite) website for Qulift Technologies, a digital marketing agency.

## Run locally
```
npm install
npm run dev        # local dev server
npm run build      # production build into dist/
```

## Deploy (Vercel)
Push this folder to GitHub → Vercel → Add New Project → import the repo. Vite is auto-detected; just click Deploy.

## Project structure — where to edit what

```
public/portfolio/          Client website screenshots. Replace a .jpg here (same
                           filename) to update it across portfolio + case studies.
src/
  App.jsx                  Router + theme + loading screen.
  styles/global.css        All site styles (CSS variables at the top control
                           colors, gradients, dark mode).
  hooks/usePageMeta.js     Per-page SEO title + meta description helper.

  data/
    site.js                Stats, industries, process steps, FAQs, nav pages,
                           why-us cards, chatbot replies, form options.
    services.js            SERVICE_CATEGORIES (nav + services index), pricing
                           tiers, default service-content generator.
    clients.js             CLIENTS master list (name, url, services, blurb,
                           screenshot path), reviews, portfolio derives from it.

  content/                 ★ One file per item — edit these individually ★
    services/<slug>.js     31 files. Intro, benefits, features, FAQs for each
                           service page.
    blog/<slug>.js         6 files. Full article: title, meta, sections.
    case-studies/<slug>.js 8 files. Challenge, strategy, tech, results per client.

  components/
    ui.jsx                 Reveal animations, counters, section headers, PageHero.
    layout.jsx             Navbar, footer, chatbot, floating buttons.
    sections.jsx           All homepage sections (hero, services grid, reviews…).
    layouts.jsx            Shared page layouts for service / blog / case-study pages.

  pages/                   One file per page (own SEO meta in each).
    Home.jsx  About.jsx  ServicesIndex.jsx  Service.jsx  Portfolio.jsx
    CaseStudies.jsx  CaseStudy.jsx  Industries.jsx  Blog.jsx  BlogPost.jsx
    Faq.jsx  Contact.jsx
```

## Common tasks
- **Add a service**: add it to a category in `src/data/services.js`, then create
  `src/content/services/<slug>.js` (copy an existing one) and register it in
  `src/content/services/index.js`.
- **Add a blog post**: copy a file in `src/content/blog/`, edit it, register in
  its `index.js`.
- **Add a client/case study**: add the client to `src/data/clients.js`, drop the
  screenshot in `public/portfolio/`, copy a case-study file, register it.
- **Change branding/colors**: CSS variables at the top of `src/styles/global.css`.
- **Update reviews**: `REVIEWS` in `src/data/clients.js` — paste your verbatim
  Google reviews there.

## SEO setup

- **Real URLs**: every page has its own path (`/services/local-seo/`, `/blog/what-is-seo/`, …); see `src/router.js`.
- **Prerendering**: `npm run build` builds the app, renders every page to static HTML (`scripts/prerender.mjs`) and writes `sitemap.xml`, `robots.txt`, `llms.txt` and `404.html` into `dist/`. Adding a service, blog post or case study to `src/content/` adds its page, sitemap entry and llms.txt line automatically.
- **Per-page head**: titles, descriptions, keywords, canonical, Open Graph, Twitter and JSON-LD schema come from `src/seo/meta.js`.
- **robots.txt on Cloudflare**: `functions/robots.txt.js` answers per hostname. qulift.com is crawlable, `*.pages.dev` copies are not.
- **Dev server**: `npm run dev` renders pages on the server too, and serves `/sitemap.xml`, `/robots.txt` and `/llms.txt`.
