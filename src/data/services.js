import React from "react";
import { Search, MapPin, ShoppingCart, Wrench, Building2, Sparkles, Bot, Globe, Megaphone, Target, Linkedin, MonitorPlay, TrendingUp, MousePointerClick, Palette, Code2, Atom, Layers, Store, ShieldCheck, PenTool, Mail, Workflow, BarChart3, X, Users } from "lucide-react";
import { Chatbot } from "../components/layout.jsx";

export const SERVICE_CATEGORIES = [
  {
    id: "seo", label: "SEO", icon: Search,
    items: [
      { slug: "search-engine-optimization", name: "Search Engine Optimization", icon: Search, blurb: "Full-funnel organic growth strategy across technical, content, and authority." },
      { slug: "local-seo", name: "Local SEO", icon: MapPin, blurb: "Own the map pack and dominate local search in every service area." },
      { slug: "technical-seo", name: "Technical SEO", icon: Wrench, blurb: "Crawlability, Core Web Vitals, and site architecture that search engines love." },
      { slug: "on-page-seo", name: "On-Page SEO", icon: PenTool, blurb: "Content, structure, and intent-matching that turns pages into rankings." },
      { slug: "off-page-seo", name: "Off-Page SEO", icon: Globe, blurb: "Authority building through digital PR and high-quality link acquisition." },
      { slug: "ecommerce-seo", name: "Ecommerce SEO", icon: ShoppingCart, blurb: "Category, product, and faceted-navigation SEO built for online stores." },
      { slug: "enterprise-seo", name: "Enterprise SEO", icon: Building2, blurb: "Scalable SEO programs for large sites, teams, and complex stakeholders." },
      { slug: "ai-seo-aeo", name: "AI SEO (AEO)", icon: Sparkles, blurb: "Get cited by AI answers — optimize for answer engines, not just links." },
      { slug: "generative-engine-optimization", name: "Generative Engine Optimization", icon: Bot, blurb: "Visibility inside ChatGPT, Gemini, Perplexity, and AI Overviews." },
    ],
  },
  {
    id: "ads", label: "Paid Advertising", icon: Target,
    items: [
      { slug: "google-ads-management", name: "Google Ads Management", icon: Target, blurb: "Search, Shopping, and PMax campaigns engineered for profitable scale." },
      { slug: "meta-ads-management", name: "Meta Ads Management", icon: Megaphone, blurb: "Creative-led Facebook & Instagram ads that lower CAC and scale spend." },
      { slug: "linkedin-ads", name: "LinkedIn Ads", icon: Linkedin, blurb: "B2B demand generation targeting the exact titles and accounts you want." },
      { slug: "microsoft-ads", name: "Microsoft Ads", icon: MonitorPlay, blurb: "Capture untapped, lower-CPC demand across Bing and the MSN network." },
      { slug: "performance-marketing", name: "Performance Marketing", icon: TrendingUp, blurb: "Cross-channel media buying managed to revenue targets, not vanity metrics." },
      { slug: "conversion-rate-optimization", name: "Conversion Rate Optimization", icon: MousePointerClick, blurb: "Research-driven testing that turns more of your traffic into revenue." },
    ],
  },
  {
    id: "social", label: "Social Media", icon: Megaphone,
    items: [
      { slug: "social-media-marketing", name: "Social Media Marketing", icon: Megaphone, blurb: "Strategy, content, and community that build brand and pipeline." },
      { slug: "facebook-marketing", name: "Facebook Marketing", icon: Users, blurb: "Organic and paid Facebook programs that grow reach and revenue." },
      { slug: "instagram-marketing", name: "Instagram Marketing", icon: Sparkles, blurb: "Reels-first content systems that convert attention into customers." },
      { slug: "linkedin-marketing", name: "LinkedIn Marketing", icon: Linkedin, blurb: "Founder brands, company pages, and content engines for B2B growth." },
      { slug: "youtube-marketing", name: "YouTube Marketing", icon: MonitorPlay, blurb: "Video strategy, optimization, and ads on the world's #2 search engine." },
    ],
  },
  {
    id: "dev", label: "Design & Development", icon: Code2,
    items: [
      { slug: "ui-ux-design", name: "UI/UX Design", icon: Palette, blurb: "Conversion-focused UI/UX design that makes your brand unforgettable." },
      { slug: "graphic-design", name: "Graphic Design", icon: Layers, blurb: "Logos, brand identities, social media creatives, brochures, and UI design that make your brand instantly recognizable." },
      { slug: "wordpress-development", name: "WordPress Development", icon: Layers, blurb: "Fast, secure, easy-to-manage WordPress builds and rebuilds." },
      { slug: "react-development", name: "React Development", icon: Atom, blurb: "Interactive web applications built with modern React architecture." },
      { slug: "website-design-development", name: "Website Design & Development", icon: Code2, blurb: "SEO-first, high-performance websites designed and built to convert visitors into customers." },
      { slug: "shopify-development", name: "Shopify Development", icon: Store, blurb: "High-converting Shopify stores, themes, and custom apps." },
      { slug: "website-maintenance", name: "Website Maintenance", icon: ShieldCheck, blurb: "Updates, security, backups, and performance monitoring — handled." },
    ],
  },
  {
    id: "ai", label: "AI & Automation", icon: Bot,
    items: [
      { slug: "ai-chatbot-development", name: "AI Chatbot Development", icon: Bot, blurb: "Custom AI assistants that qualify leads and support customers 24/7." },
      { slug: "marketing-automation", name: "Marketing Automation", icon: Workflow, blurb: "Lifecycle journeys and workflows that nurture leads while you sleep." },
      { slug: "content-marketing", name: "Content Marketing", icon: PenTool, blurb: "Editorial engines that build topical authority and inbound pipeline." },
      { slug: "email-marketing", name: "Email Marketing", icon: Mail, blurb: "Flows, campaigns, and deliverability that turn lists into revenue." },
      { slug: "analytics-tracking", name: "Analytics & Tracking", icon: BarChart3, blurb: "GA4, server-side tagging, and dashboards you can actually trust." },
    ],
  },
];

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap(c => c.items.map(i => ({ ...i, category: c.label, catId: c.id })));

export const AUDIENCE = (n) =>
  `We run ${n.toLowerCase()} programs for businesses across India, the USA, Canada, Australia, the UK, Italy and wider Europe, Africa, and Asia — adapting keywords, creative, and messaging to how buyers in your market actually search and shop, with reporting in your timezone and your currency.`;

export const CATEGORY_COPY = {
  seo: {
    intro: (n) => `Every day, people in your market type exactly what you sell into Google — and they either find you or they find a competitor. ${n} is how you make sure it's you. This isn't a bag of tricks: it's the steady discipline of making your website the clearest, fastest, most trustworthy answer to the questions your buyers are already asking. Done properly, it becomes the one marketing asset that keeps producing customers long after the work is paid for.`,
    benefits: [
      "High-intent traffic from people actively searching for what you sell — without paying for every click",
      "A compounding asset: rankings earned this quarter keep bringing customers next year",
      "Visibility in AI-powered search (Google AI results, ChatGPT, Perplexity) built into every program",
      "Technical, content, and authority work handled by one accountable team",
      "Keyword strategy mapped to buying intent in your specific market and language",
      "Reporting that connects rankings to enquiries and revenue — never vanity charts",
    ],
    features: [
      { t: "Full technical & content audit", d: "We benchmark your site's health, rankings, and content against the competitors actually beating you — and rank every fix by business impact." },
      { t: "Market-specific keyword mapping", d: "Buying-intent keywords researched for your country and language, not copied from a generic tool export." },
      { t: "On-page & content sprints", d: "Pages improved and published in weekly sprints, each targeting a query your buyers genuinely search." },
      { t: "Authority building", d: "Links and mentions earned through digital PR and genuinely useful content — never bought from link farms that get sites penalized." },
      { t: "Local & international SEO", d: "Google Business Profile, local landing pages, and hreflang done right for businesses serving multiple cities or countries." },
      { t: "Live dashboard & monthly review", d: "Watch rankings, traffic, and enquiries move in real time, with a plain-language strategy review every month." },
    ],
    faqs: [
      { q: "How long until SEO shows results?", a: "Expect early movement in 6–10 weeks and meaningful business impact within 3–4 months, compounding from there. Anyone promising page one in 30 days is planning to burn your domain. We set explicit milestones in your roadmap so progress is never a mystery." },
      { q: "Do you guarantee #1 rankings?", a: "No honest agency can — Google's results change daily and nobody controls them. What we do guarantee is senior work, full transparency, and accountability to the metrics that matter: qualified traffic, enquiries, and revenue." },
      { q: "Can you do SEO for my country and language?", a: "Yes. We work with clients across India, North America, Australia, Europe (including Italy), Africa, and Asia, researching keywords and search behaviour specific to each market rather than assuming everyone searches like Americans." },
      { q: "What's actually included each month?", a: "A fixed scope you approve in advance: technical fixes, content published or improved, authority work, and reporting. Every task is visible to you — no mystery retainers." },
      { q: "Will this also help us appear in AI search results?", a: "Yes — structured data, question-led content, and entity consistency (the pillars of AEO/GEO) are part of every SEO program we run, because a growing share of your buyers now start their research inside AI answers." },
    ],
  },
  ads: {
    intro: (n) => `${n} puts your offer in front of buyers at the exact moment they're ready to act — and tracks every rupee, dollar, or euro to the enquiry it produced. We build ad accounts around one number: what it costs you to acquire a customer, and how far disciplined testing can push it down. No spray-and-pray budgets, no screenshots of impressions — just a machine that turns ad spend into pipeline you can see.`,
    benefits: [
      "Leads this month, not next quarter — paid media is the fastest lever in marketing",
      "Conversion tracking wired to real enquiries and sales, not clicks",
      "Creative, targeting, and landing pages managed as one system, because they win or lose together",
      "Budget reallocated weekly toward the campaigns that are actually paying",
      "Zero waste on wrong geographies, wrong audiences, or search terms that never buy",
      "Full ownership: the ad account, pixels, and data are yours from day one",
    ],
    features: [
      { t: "Account & tracking audit", d: "We find where your current spend is leaking — wasted keywords, broken tracking, mis-targeted audiences — before a single new campaign launches." },
      { t: "Bulletproof conversion tracking", d: "Enquiries, calls, and purchases tracked accurately (server-side where needed), so optimization decisions rest on real data." },
      { t: "Campaign architecture per market", d: "Structures built for your geography and funnel — whether that's one city in Canada or five countries across Europe and Asia." },
      { t: "Creative & copy testing", d: "A steady cadence of new angles, hooks, and formats — because creative fatigue is the silent killer of ad performance." },
      { t: "Landing page optimization", d: "Pages built and tested alongside the ads, so the click you paid for actually converts." },
      { t: "Weekly optimization, monthly strategy", d: "Bids, budgets, and audiences tuned every week; strategy reviewed with you every month against cost-per-acquisition targets." },
    ],
    faqs: [
      { q: "What budget do we need to start?", a: "Enough to generate statistically meaningful data in your market — typically the equivalent of $600–1,000/month in smaller markets and more in competitive ones. On your strategy call we'll tell you honestly what your market requires, and if your budget can't win there yet, we'll say so." },
      { q: "How fast will we see leads?", a: "Campaigns typically start producing enquiries within the first 2–4 weeks. The bigger gains come over the following months as testing compounds: better creative, tighter audiences, lower acquisition costs." },
      { q: "Who owns the ad account?", a: "You do — always. Accounts, pixels, audiences, and creative are created under your ownership. If we ever part ways, everything stays with you." },
      { q: "Do you build the landing pages too?", a: "Yes, and we strongly recommend it. Sending paid traffic to a slow or generic page is the most common way businesses waste ad budget." },
      { q: "Can you run campaigns in multiple countries?", a: "Yes — we manage multi-market campaigns across India, North America, Australia, Europe, Africa, and Asia, with geo-specific budgets, creative, and reporting so you can see what each market returns." },
    ],
  },
  social: {
    intro: (n) => `Before anyone spends money with you, they check your social profiles — and what they find either builds confidence or quietly kills the sale. ${n} makes sure it builds confidence. We create content systems that show your real work, speak your customers' language, and post consistently without consuming your week — turning followers into enquiries, bookings, and repeat customers.`,
    benefits: [
      "A consistent, professional presence without the daily content burden on your team",
      "Content built on proof — real work, real results, real people — not recycled stock posts",
      "Creative made native to each platform instead of one post copied everywhere",
      "Community management that answers, engages, and protects your reputation",
      "Audience growth measured by enquiries and sales, not follower counts",
      "A content system your brand can sustain and scale for years",
    ],
    features: [
      { t: "Brand & audience research", d: "We study who your buyers are, what they engage with, and what competitors are doing — before designing your content strategy." },
      { t: "Content pillars & calendar", d: "A clear monthly plan balancing proof, education, personality, and offers — approved by you before anything goes live." },
      { t: "Creative production", d: "Scroll-stopping graphics, reels, and copy crafted in your brand voice, adapted to each platform's format and culture." },
      { t: "Publishing & community management", d: "Consistent posting, comment and DM responses, and engagement with the accounts that matter in your niche." },
      { t: "Strategic boosting", d: "Small, smart paid pushes behind proven content to reach beyond your followers — only where the numbers justify it." },
      { t: "Monthly analytics & iteration", d: "What worked, what didn't, and what changes next month — reported in plain language against your business goals." },
    ],
    faqs: [
      { q: "Which platforms should my business be on?", a: "Wherever your buyers actually are — which is usually one or two platforms done well, not five done poorly. A fashion brand lives on Instagram; a B2B firm on LinkedIn. We'll recommend the right mix on your strategy call." },
      { q: "How often will you post?", a: "Consistency beats volume. Most plans run 3–5 quality posts per week per platform, plus stories and community engagement — enough to stay present without diluting quality." },
      { q: "Do you need content from us?", a: "Raw material helps — photos of real work, team moments, customer wins convert better than anything staged. We handle the strategy, design, copy, and polish; you just share what's happening." },
      { q: "How do you measure success?", a: "Enquiries, bookings, and sales attributed to social — alongside leading indicators like reach, saves, and profile visits. Follower count alone is a vanity metric and we treat it that way." },
      { q: "Do you manage accounts for businesses outside India?", a: "Yes — we run social media for clients in Australia, Canada, the USA, Europe, Latin America, and beyond, adapting tone, timing, and cultural references to each market." },
    ],
  },
  dev: {
    intro: (n) => `Your website is the one salesperson who never sleeps, never takes a holiday, and meets every prospect before you do. ${n} makes it your best one. We design and build fast, mobile-first websites engineered for two outcomes: ranking on Google and turning visitors into enquiries — because a beautiful site that doesn't convert is just expensive decoration.`,
    benefits: [
      "Pages that load in under two seconds on a phone — where most of your visitors are",
      "SEO-ready architecture from day one: clean structure, schema, and metadata built in",
      "Conversion-first design: clear value, obvious next steps, trust signals at every decision point",
      "A site you can update yourself — no developer needed for everyday changes",
      "Built to scale: add services, locations, languages, or products without rebuilding",
      "Full ownership of your code, content, and hosting — no platform lock-in",
    ],
    features: [
      { t: "Discovery & structure", d: "We map your customers' journey and your business goals into a sitemap and wireframes before any pixels are drawn." },
      { t: "Custom design", d: "A distinctive, on-brand design system — not a template your competitors are also using." },
      { t: "Performance-first development", d: "Clean, modern code optimized for Core Web Vitals, because speed is both a ranking factor and a conversion factor." },
      { t: "On-page SEO & schema", d: "Titles, metadata, heading structure, and structured data implemented properly on every page from launch day." },
      { t: "Analytics & tracking", d: "Enquiry forms, calls, and key actions measured from day one, so you know exactly what your site produces." },
      { t: "Launch, training & support", d: "A smooth go-live, training for your team, and support that doesn't vanish after the invoice clears." },
    ],
    faqs: [
      { q: "How long does a website take to build?", a: "A focused business site typically takes 3–6 weeks from kickoff to launch; larger builds with custom features take longer. You'll get a concrete timeline with milestones in your proposal — and we hit our dates." },
      { q: "Will I be able to edit the site myself?", a: "Yes. We build with editing in mind and train your team, so text, images, and new pages don't require a developer." },
      { q: "Will the site be SEO-friendly?", a: "It's built in from the start — speed, structure, schema, and metadata are part of development, not an afterthought. Many clients pair the build with an ongoing SEO program to compound the advantage." },
      { q: "Do you redesign existing websites?", a: "Yes — much of our work is replacing slow or dated sites while preserving (and usually improving) existing search rankings through careful migration." },
      { q: "Do you build for businesses outside India?", a: "Yes — we've designed and built websites for clients in Canada, the USA, Australia, Europe, and Latin America, with content, currencies, and conventions localized to each market." },
    ],
  },
  ai: {
    intro: (n) => `${n} puts AI to work where it actually pays: answering enquiries in seconds instead of hours, qualifying leads while your team sleeps, automating the busywork that eats your week, and making your brand visible inside AI-powered search. No hype, no science projects — just practical automation with a measurable return, built around how your business already works.`,
    benefits: [
      "Enquiries answered instantly, 24/7 — including nights, weekends, and every timezone you serve",
      "Leads qualified and routed automatically, so your team talks only to serious prospects",
      "Hours of repetitive work reclaimed every week through smart workflow automation",
      "Visibility inside AI search (ChatGPT, Perplexity, Google AI) where buyers increasingly start",
      "Systems integrated with the tools you already use — CRM, WhatsApp, email, calendars",
      "Human handoff built in: AI handles the routine, people handle what matters",
    ],
    features: [
      { t: "Opportunity audit", d: "We map where AI genuinely saves money or wins revenue in your operation — and tell you honestly where it wouldn't." },
      { t: "Custom AI chatbots", d: "Trained on your services, prices, and FAQs; capturing leads, booking appointments, and escalating to humans gracefully." },
      { t: "Workflow automation", d: "Enquiry routing, follow-ups, reporting, and data entry automated across your existing tools." },
      { t: "AI search optimization", d: "Structured content and entity work so AI assistants cite your brand when buyers ask for recommendations." },
      { t: "Integration & testing", d: "Everything wired into your CRM, site, and channels — tested against real conversations before launch." },
      { t: "Monitoring & improvement", d: "Conversations reviewed, answers refined, and new automations added as your business evolves." },
    ],
    faqs: [
      { q: "Will an AI chatbot sound robotic to my customers?", a: "Not the way we build them. Your bot is trained on your actual services, tone, and FAQs — and it's honest about being an assistant, escalating smoothly to your team when a conversation needs a human." },
      { q: "What's the real ROI of AI automation?", a: "It's measured in two numbers: hours of staff time recovered and enquiries captured that would otherwise be lost (especially after-hours). We baseline both before we build, so the return is visible, not vibes." },
      { q: "Do we need technical staff to maintain it?", a: "No — we handle setup, monitoring, and refinement. Your team just gets cleaner leads and fewer repetitive tasks." },
      { q: "Which tools and platforms do you work with?", a: "Your website, WhatsApp, Instagram, email, and mainstream CRMs and calendars. If your stack is unusual, we'll confirm compatibility in the discovery call before you commit." },
      { q: "Can this work across languages and timezones?", a: "Yes — that's where it shines. AI assistants serve customers in multiple languages around the clock, which matters when your buyers are spread across India, Europe, North America, Africa, and Asia." },
    ],
  },
};

export const DEEP_CONTENT = {
  "search-engine-optimization": {
    intro: "Search engine optimization is the highest-leverage marketing investment most businesses will ever make — because it targets people who are already looking for you. At Qulift Technologies, SEO isn't a checklist of meta tags; it's a complete system spanning technical health, content that genuinely answers your buyers' questions, authority your competitors can't copy, and — increasingly — visibility inside AI-generated answers. The result is a channel that gets cheaper per customer every quarter it runs.",
    sections: [
      { h: "SEO in 2026: Google rankings and AI answers together", ps: [
        "Search has split into two battlegrounds. The first is the classic Google results page, where rankings still drive the majority of high-intent traffic worldwide. The second is AI-generated answers — Google's AI Overviews, ChatGPT, Perplexity — where assistants cite a handful of trusted sources instead of listing ten links. A modern SEO program has to win both, because your buyers now move between them without noticing.",
        "Our programs treat this as one discipline. The same foundations that earn Google rankings — clean technical structure, genuinely expert content, consistent entity signals — are what get brands cited in AI answers. We layer on structured data, question-led content formats, and answer-engine monitoring so you can see exactly where your brand appears when someone asks an AI for a recommendation in your category.",
      ]},
      { h: "Our SEO process, step by step", ps: [
        "Every engagement starts with a forensic audit: crawl health, page speed, index coverage, current rankings, content gaps, and a hard look at the competitors actually beating you. From that audit comes a prioritized 90-day roadmap — not a generic checklist, but a ranked list of moves ordered by expected business impact, agreed with you before work begins.",
        "Execution then runs in weekly sprints: technical fixes shipped, pages improved or published against mapped keywords, and authority earned through digital PR and genuinely useful content. Every month you get a plain-language review connecting the work to rankings, traffic, and — most importantly — enquiries. No forty-page PDF of screenshots; just what moved, why, and what's next.",
      ]},
      { h: "Local, national, and international SEO", ps: [
        "A clinic competing for one city, a brand competing nationally, and a company selling into five countries need three different playbooks. Local SEO lives and dies on your Google Business Profile, reviews, and genuinely local landing pages. National campaigns are won with topical authority — owning a subject so thoroughly that Google treats your site as the reference. International SEO adds hreflang, market-specific keyword research, and content adapted to how people in each country actually search.",
        "We run all three across India, the USA, Canada, Australia, the UK, Italy and wider Europe, Africa, and Asia. That matters more than it sounds: buyers in Mumbai, Toronto, and Milan don't phrase the same need the same way, and campaigns that ignore this quietly waste months targeting phrases nobody types.",
      ]},
      { h: "What makes Qulift's SEO different", ps: [
        "Most agencies sell SEO as a mysterious monthly retainer. We sell it as visible work: you see every task, every page shipped, every link earned. Our team includes the developers who build sites, which means technical recommendations don't sit in a document for six months — they get implemented, usually within the same sprint.",
        "And we're honest about timelines. SEO shows early movement in six to ten weeks and meaningful business impact within a quarter — anyone promising page one in thirty days is planning to burn your domain with shortcuts that get sites penalized. We'd rather set real expectations and beat them.",
      ]},
      { h: "SEO pricing and how to start", ps: [
        "SEO is scoped to three variables: how competitive your market is, how large your site is, and how fast you want to move. After a free audit you'll receive a fixed monthly proposal with named deliverables — never a vague retainer. Most clients see organic search become their cheapest acquisition channel within the first year.",
        "The free audit is genuinely free and genuinely useful: where you rank today, what competitors own, and the fastest wins available. You keep the roadmap whether or not we work together. Request one through the form below and we'll have it back to you within 48 hours.",
      ]},
    ],
  },
  "google-ads-management": {
    intro: "Paid advertising is the fastest lever in digital marketing — and the easiest place to burn money without noticing. Our paid media programs span Google Ads, Meta (Facebook & Instagram), LinkedIn, and Microsoft/Bing, all managed against one number: what it costs to acquire a customer in each market you serve. We build the tracking first, then the campaigns, so every optimization decision rests on real enquiry data instead of platform-reported guesses.",
    sections: [
      { h: "One paid strategy across Google, Meta, LinkedIn, and Bing", ps: [
        "Each platform answers a different question. Google and Bing capture people actively searching for what you sell — the highest-intent traffic money can buy. Meta creates demand, putting your offer in front of people who didn't know they wanted it yet, and excels at bringing back visitors who didn't convert. LinkedIn reaches decision-makers by job title and company, which makes it the B2B channel of record despite higher click costs.",
        "Running them separately creates blind spots; running them as one system creates compounding advantages. Search data tells us which messages convert; those messages become Meta creative; Meta audiences warm up prospects who later search your brand; LinkedIn fills the pipeline the others can't reach. We manage the budget across all of them and move money weekly toward whatever is producing customers cheapest.",
      ]},
      { h: "Tracking first: the unglamorous work that decides everything", ps: [
        "Most underperforming ad accounts share the same root cause: broken or shallow conversion tracking. If the platform can't see which clicks became enquiries and sales, its algorithms optimize toward noise — and so does whoever manages the account. Before we scale anything, we wire tracking properly: form fills, calls, WhatsApp messages, and purchases, with server-side tracking where browser limits get in the way.",
        "This is also what makes honest reporting possible. Our dashboards show spend against enquiries and revenue per market — India, the USA, Canada, Australia, Europe — so you can see what each country and campaign actually returns, in your currency, without decoding platform jargon.",
      ]},
      { h: "Creative and landing pages: where campaigns are really won", ps: [
        "Targeting has become table stakes; the platforms' algorithms are good enough that your competitors reach the same audiences you do. What separates winning accounts is the creative — the hooks, angles, and formats being tested every week — and the landing page the click arrives on. A brilliant ad pointed at a slow, generic page is the most expensive way to lose a customer.",
        "That's why our paid programs include creative production and landing page optimization as standard, not add-ons. New ad variations ship on a steady cadence, losers get killed quickly, and pages are tested alongside the ads so the whole funnel improves together.",
      ]},
      { h: "What to expect: timeline, budgets, and honesty", ps: [
        "Paid campaigns produce data immediately and enquiries typically within the first two to four weeks. The real gains compound over the following quarter as testing accumulates: acquisition costs in well-run accounts routinely fall 30–50% between month one and month four. We set explicit cost-per-enquiry targets in your proposal so progress is measurable, not anecdotal.",
        "On budget: you need enough spend to generate statistically meaningful data in your market — we'll tell you that number honestly on the strategy call, and if your budget can't win in your market yet, we'll say so and suggest what to do instead. Your accounts, pixels, and data remain yours from day one, always.",
      ]},
    ],
  },
  "website-design-development": {
    intro: "Your website is the one salesperson who meets every prospect before you do — and most business websites are quietly losing sales through slow load times, confusing layouts, and structures Google struggles to rank. We design and build websites engineered for two outcomes that most agencies treat separately: ranking in search and converting visitors into enquiries. Design, development, and SEO are one team here, which is precisely why it works.",
    sections: [
      { h: "Built for the two moments that matter", ps: [
        "Every website visit has two decisive moments. The first lasts about three seconds: does the page load fast, look credible, and answer 'what do you do?' at a glance. The second comes when interest peaks: is the next step — call, form, WhatsApp, booking — obvious and effortless. Everything we design serves those two moments, on the phone screens where most of your visitors actually are.",
        "This is why our builds obsess over performance. Sub-two-second loads aren't vanity; they're a conversion factor and a Google ranking factor at once. Clean code, optimized images, and disciplined design choices mean your site feels instant in Mumbai, Toronto, Sydney, and Milan alike.",
      ]},
      { h: "SEO built in, not bolted on", ps: [
        "Most websites get built first and 'SEO'd' later — an expensive way to do things twice. Ours ship search-ready from day one: logical site architecture mapped to what your buyers search, proper heading structure, schema markup, clean URLs, fast Core Web Vitals, and metadata on every page. When a marketing program starts, it builds on a foundation instead of repairing one.",
        "For businesses serving multiple cities or countries, we structure for growth: location pages, language-ready architecture, and analytics that report each market separately. Adding your next city or country becomes an afternoon's work, not a rebuild.",
      ]},
      { h: "Platforms: WordPress, React, Shopify — chosen for you, not us", ps: [
        "The right platform depends on your business, not our preferences. WordPress remains the pragmatic choice for content-led service businesses that want easy self-editing. React and modern frameworks power fast, custom experiences where performance and flexibility rule. Shopify and WooCommerce run serious ecommerce without reinventing checkout. We build on all of them and will recommend honestly — including telling you when the cheaper option is the right one.",
        "Whatever the platform, you own everything: code, content, hosting, and accounts. No proprietary lock-in, no hostage situations if we ever part ways. We also train your team so everyday updates never require a developer.",
      ]},
      { h: "Redesigns and migrations without losing your rankings", ps: [
        "The most dangerous moment in a website's life is a redesign — done carelessly, it can erase years of accumulated search equity overnight. Our migration process maps every existing URL, preserves what ranks, redirects what changes, and monitors closely after launch. Most of our redesign clients see rankings improve within weeks of going live, not recover.",
        "A typical business site takes three to six weeks from kickoff to launch, with a milestone schedule you can hold us to. You'll see designs before development, staging links before launch, and analytics from the first day live — so the site's performance is never a mystery.",
      ]},
    ],
  },
  "ai-chatbot-development": {
    intro: "AI and automation pay for themselves in two currencies: hours your team stops wasting, and enquiries you stop losing. Our AI programs cover intelligent chatbots that answer and qualify leads around the clock, workflow automation that removes the repetitive work between your tools, and AI search optimization that gets your brand cited when buyers ask ChatGPT or Google's AI for recommendations. No hype, no science projects — just automation with a visible return.",
    sections: [
      { h: "Chatbots that sell, not frustrate", ps: [
        "Everyone has met a terrible chatbot — the looping menu that answers nothing and hides the phone number. Ours are the opposite: trained on your actual services, prices, and FAQs, honest about being an assistant, and designed around one job — capturing and qualifying the enquiry. They answer in seconds at 2 a.m., collect the details your sales process needs, book appointments directly into calendars, and hand off to a human the moment a conversation deserves one.",
        "For businesses serving multiple countries, this is quietly transformative: an assistant that speaks your customers' languages and never sleeps means an enquiry from Toronto at midnight IST gets answered instantly instead of joining tomorrow's backlog — where a competitor would have reached them first.",
      ]},
      { h: "Workflow automation: reclaiming your team's week", ps: [
        "Most growing businesses run on invisible manual labor: copying enquiries into spreadsheets, sending the same follow-up emails, chasing documents, assembling reports. Each task is small; together they consume days every week. We map these workflows and automate them across the tools you already use — CRM, email, WhatsApp, calendars, accounting — so information moves itself and people do the work only people can do.",
        "We start with an honest audit that prices each automation in hours saved and enquiries captured, then build the ones with clear returns first. You'll know before we build anything what it should save — and afterward, whether it did.",
      ]},
      { h: "AI search optimization: being the answer, not just a result", ps: [
        "A growing share of buying research now ends inside an AI answer — someone asks ChatGPT or Google's AI for 'the best option for X' and acts on the two or three names cited. Brands invisible in those answers lose deals they never knew existed. AI search optimization (AEO/GEO) is the discipline of earning those citations: structured data, question-led content, authoritative sources, and consistent entity signals across the web.",
        "We monitor how AI assistants answer the questions that matter in your category and work systematically to make your brand the recommendation. Early movers here are compounding an advantage that will be far harder to claim once your competitors notice.",
      ]},
      { h: "Getting started: the practical path", ps: [
        "Every engagement starts with a discovery call and an opportunity audit — where AI genuinely saves money or wins revenue in your operation, and where it honestly wouldn't. From there we build in small, measurable steps: usually a chatbot or one high-value automation first, live within weeks, with its return visible before we expand.",
        "Everything integrates with your existing stack and everything remains yours. Your team doesn't need technical staff to benefit — they just get cleaner leads, faster responses, and fewer hours lost to busywork.",
      ]},
    ],
  },
  "graphic-design": {
    intro: "People judge your business visually before they read a single word — on your website, in their feed, on a brochure in their hands. Our graphic design services give your brand a consistent, professional face across every touchpoint: logo and identity design, social media creatives, brochures and print collateral, and website UI design. Not decoration — recognition, trust, and the quiet signal that says this business is serious.",
    sections: [
      { h: "Brand identity: more than a logo", ps: [
        "A logo is a mark; a brand identity is a system — colors, typography, spacing, iconography, and rules for how they combine — that makes everything you publish recognizably yours. We design identities built to work everywhere they'll actually live: a favicon at 16 pixels, a signboard at 3 meters, a WhatsApp display picture, an invoice header.",
        "You receive the complete kit: logo variations, color codes, font choices, and a simple brand guide your team (or any future designer) can follow. Consistency is what turns a small business into a memorable one, and it's impossible without the system.",
      ]},
      { h: "Social media creatives that stop the scroll", ps: [
        "Social feeds are the most competitive visual environment your brand will ever appear in — you get a fraction of a second to earn a pause. We design platform-native creatives: carousels, reels covers, story templates, and post graphics built for how each platform actually displays them, in a visual language consistent with your brand.",
        "For ongoing clients we build template systems, so your team can produce on-brand posts quickly without starting from a blank canvas each time. The brands that win on social aren't the ones that post the most; they're the ones you recognize instantly in the feed.",
      ]},
      { h: "Print, brochures, and collateral that close deals", ps: [
        "Digital gets the attention, but deals still close in rooms — and what you leave behind matters. Brochures, company profiles, pitch decks, business cards, packaging, and signage carry your brand into moments no ad can reach. We design print-ready collateral with the same discipline as everything else: clear hierarchy, honest copy support, and files prepared correctly so what comes off the press matches what you approved.",
        "For clients across different markets, we adapt collateral to local conventions — paper sizes, languages, cultural color associations — so a brochure that works in Mumbai also works in Milan.",
      ]},
      { h: "Website UI and design systems", ps: [
        "Website design is where graphic design meets conversion psychology. We design interfaces — full sites, landing pages, and reusable UI templates — that look premium and guide visitors toward action. Because our designers work alongside our developers, designs are always technically realistic: what you approve is what gets built, pixel for pixel.",
        "Every design engagement follows the same rhythm: discovery, concepts, refinement with your feedback, and final delivery in organized, editable files you own outright. Most identity projects complete in two to three weeks; ongoing creative retainers run monthly with an agreed volume. Request a proposal below and we'll scope yours precisely.",
      ]},
    ],
  },
};

export function serviceContent(s) {
  const n = s.name;
  const copy = CATEGORY_COPY[s.catId] || CATEGORY_COPY.seo;
  const base = {
    intro: copy.intro(n),
    audience: AUDIENCE(n),
    benefits: copy.benefits,
    features: copy.features,
    faqs: copy.faqs,
    sections: [],
  };
  const deep = DEEP_CONTENT[s.slug];
  return deep ? { ...base, ...deep } : base;
}

export const PRICING_TIERS = [
  { name: "Starter", price: "$799", per: "/month", pop: false, feats: ["Single-channel focus", "Monthly strategy sprint", "Standard reporting dashboard", "Email support"] },
  { name: "Growth", price: "$1,899", per: "/month", pop: true, feats: ["Everything in Starter", "Multi-channel coordination", "Weekly sprints & experiments", "Dedicated senior strategist", "Live revenue dashboard"] },
  { name: "Scale", price: "Custom", per: "", pop: false, feats: ["Everything in Growth", "Full-funnel program", "Priority engineering support", "Quarterly onsite/virtual workshops", "SLA-backed response times"] },
];

export const FEATURED_SERVICES = [
  { slug: "search-engine-optimization", name: "Search Engine Optimization", desc: "Rank for the searches your buyers make — on Google and inside AI answers.", grad: "linear-gradient(135deg,#2453F5,#7A3CFF)" },
  { slug: "google-ads-management", name: "Paid Advertising", desc: "Google, Meta, LinkedIn & Microsoft ads accountable to one number: cost per customer.", grad: "linear-gradient(135deg,#3B82F6,#2453F5)" },
  { slug: "social-media-marketing", name: "Social Media Marketing", desc: "Instagram, Facebook, LinkedIn & YouTube content and community that build brand and pipeline.", grad: "linear-gradient(135deg,#7A3CFF,#2453F5)" },
  { slug: "website-design-development", name: "Website Design & Development", desc: "Fast, conversion-first websites engineered to rank from day one.", grad: "linear-gradient(135deg,#7A3CFF,#F5A524)" },
  { slug: "ai-chatbot-development", name: "AI & Automation", desc: "Chatbots, workflows, and AI search visibility with measurable ROI.", grad: "linear-gradient(135deg,#F5A524,#3B82F6)" },
  { slug: "graphic-design", name: "Graphic Design", desc: "Logos, branding, social creatives, and collateral that build recognition.", grad: "linear-gradient(135deg,#2453F5,#3B82F6)" },
];
