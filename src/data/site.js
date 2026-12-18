import { ShoppingCart, Wrench, Building2, Globe, Store, ShieldCheck, Briefcase, Rocket, LineChart, Zap, Award, HeartHandshake } from "lucide-react";

export const INDUSTRIES = [
  { name: "SaaS & Technology", icon: Rocket }, { name: "Ecommerce & Retail", icon: ShoppingCart },
  { name: "Healthcare & Clinics", icon: HeartHandshake }, { name: "Real Estate", icon: Building2 },
  { name: "Finance & Fintech", icon: LineChart }, { name: "Education & EdTech", icon: Award },
  { name: "Legal & Professional", icon: Briefcase }, { name: "Travel & Hospitality", icon: Globe },
  { name: "Manufacturing & B2B", icon: Wrench }, { name: "Home Services", icon: ShieldCheck },
  { name: "Automotive", icon: Zap }, { name: "Restaurants & Food", icon: Store },
];

/* The three service groups on the homepage. Links are [label, service slug]. */
export const PILLARS = [
  { id: "found", title: "Get found", problem: "Customers can't find you on Google or in AI answers.",
    solution: "We fix your site, publish content that answers real searches, and make it easy for AI tools to cite you.",
    links: [["SEO", "search-engine-optimization"], ["Answer engine optimization (AEO)", "ai-seo-aeo"], ["Generative engine optimization (GEO)", "generative-engine-optimization"], ["Content marketing", "content-marketing"]] },
  { id: "customers", title: "Get customers", problem: "You're paying for clicks that don't become sales.",
    solution: "We run ads against one number, the cost of winning a customer, and move budget to what works.",
    links: [["Google Ads", "google-ads-management"], ["Meta Ads", "meta-ads-management"], ["LinkedIn Ads", "linkedin-ads"], ["Performance marketing", "performance-marketing"]] },
  { id: "build", title: "Build and automate", problem: "Your website is slow, and follow-up is all manual.",
    solution: "We build fast websites that turn visits into enquiries, then automate replies and follow-up.",
    links: [["Website development", "website-design-development"], ["AI chatbots", "ai-chatbot-development"], ["Marketing automation", "marketing-automation"], ["Analytics and tracking", "analytics-tracking"]] },
];

/* The industries on /industries/ and in the footer (the id is the page anchor). `example` is a case study slug. */
export const INDUSTRY_FOCUS = [
  { id: "professional-services", name: "Professional services", icon: Briefcase, challenge: "Clients research for weeks before they trust anyone enough to call.",
    help: "We publish answers to the questions people ask while they decide, and pages that make your experience easy to check.",
    services: [["SEO", "search-engine-optimization"], ["Content marketing", "content-marketing"]], example: ["Mabel Immigration", "mabel-immigration"] },
  { id: "home-services", name: "Home services and trades", icon: Wrench, challenge: "Jobs go to whoever shows up first in the local search results.",
    help: "We work on your map listing and service-area pages, and show your best projects where customers look.",
    services: [["Local SEO", "local-seo"], ["Website development", "website-design-development"]], example: ["Urban Craft Renovation", "urban-craft-renovation"] },
  { id: "ecommerce", name: "E-commerce and retail", icon: ShoppingCart, challenge: "Shoppers compare ten tabs, and ad costs eat into your margin.",
    help: "We improve category and product pages for search, then use social and shopping ads to reach buyers.",
    services: [["Ecommerce SEO", "ecommerce-seo"], ["Meta Ads", "meta-ads-management"]], example: ["Dilvin Australia", "dilvin-australia"] },
  { id: "b2b-saas", name: "B2B, SaaS and IT", icon: Rocket, challenge: "Long sales cycles make it hard to see which marketing works.",
    help: "We target comparison and problem searches, run LinkedIn campaigns, and track each lead through to a sale.",
    services: [["LinkedIn Ads", "linkedin-ads"], ["AI search optimization", "generative-engine-optimization"]] },
  { id: "healthcare", name: "Healthcare and clinics", icon: HeartHandshake, challenge: "Patients choose on trust, reviews and distance.",
    help: "We build clear treatment pages, improve local search and make booking simple on a phone.",
    services: [["Local SEO", "local-seo"], ["AI chatbots", "ai-chatbot-development"]] },
  { id: "real-estate", name: "Real estate", icon: Building2, challenge: "Big portals own the listings, so leads arrive shared and expensive.",
    help: "We rank your own area and project pages, and follow up every enquiry automatically.",
    services: [["SEO", "search-engine-optimization"], ["Marketing automation", "marketing-automation"]] },
];

export const PROCESS = [
  { t: "Discover and audit", d: "We study your business, website, competitors and the searches your customers make." },
  { t: "Build the strategy", d: "You get one plan across SEO, AEO, GEO and paid channels, with priorities and targets." },
  { t: "Execute and optimize", d: "We launch campaigns, publish content and fix technical problems, then keep improving them." },
  { t: "Measure and scale", d: "We track leads and sales, cut what isn't working and put more behind what is." },
];

export const STATS = [
  // Only facts we can stand behind. Replace with verified client results when available.
  { n: 8, suffix: "", label: "Client case studies", note: "Published in full on this site" },
  { n: 7, suffix: "", label: "Countries we focus on", note: "USA, UK, Canada, Australia, Singapore, Finland and India" },
  { n: 30, suffix: "+", label: "Specialist services", note: "Across SEO, ads, social, web and AI" },
  { n: 1, suffix: " day", label: "Reply time", note: "We answer every enquiry within one business day" },
];

export const HOME_FAQS = [
  { q: "How can SEO help my business generate qualified leads?", a: "SEO puts your pages in front of people already searching for what you sell. We target searches that show buying intent, build a page that answers each one, and give visitors a clear way to contact you. Because they came looking, these visitors tend to be better leads than people who were interrupted by an ad." },
  { q: "What is the difference between SEO, AEO and GEO?", a: "SEO helps your pages rank in search results such as Google. AEO (answer engine optimization) shapes your content so it can be used as a direct answer, for example in featured snippets and voice search. GEO (generative engine optimization) helps AI tools such as ChatGPT, Gemini and Perplexity understand, mention and cite you. They share the same base: clear, accurate and accessible pages." },
  { q: "How can my business appear in ChatGPT search results?", a: "Let ChatGPT's search crawler (OAI-SearchBot) read your site, publish clear answers to the questions your customers ask, keep your business details consistent across the web, and earn mentions on trusted sites. Nobody can guarantee a place in an AI answer. Our free AI Visibility Checker shows what may be holding your site back." },
  { q: "How long does SEO take to show results?", a: "Most sites see meaningful movement in three to four months, with stronger gains after six. New sites and competitive markets take longer. Technical fixes on an established site can show results sooner." },
  { q: "Do you provide SEO services for international businesses?", a: "Yes. We work with businesses in the USA, UK, Canada, Australia, Singapore, Finland, India and other countries. International work covers country and language targeting, hreflang tags, local keyword research and content written for each market. Calls are arranged around your time zone." },
  { q: "What is included in your SEO audit?", a: "The free SEO Audit Tool checks a page's titles, headings, content, keywords, links, technical setup, accessibility, social tags and AI visibility, then lists the fixes in priority order. A full audit by our team also covers your whole site, your competitors, your Search Console data and a plan for the work." },
  { q: "How do you measure digital marketing performance?", a: "We start with the results that matter to you: enquiries, sales, and what each one costs. GA4, Search Console and your ad accounts show which channel brought them in. You get a plain-language review every month covering what we did, what it produced and what comes next." },
];

const MORE_FAQS = [
  { q: "How soon will we see results?", a: "Paid campaigns generate data and leads within the first 2\u20134 weeks. SEO typically shows meaningful movement in 3\u20134 months, with compounding growth from month 6 onward. In your first strategy call we'll give you a realistic timeline for your specific market." },
  { q: "What services does Qulift Technologies offer?", a: "We're a full-service digital growth agency: SEO (including local, ecommerce, and AI SEO), Google and Meta advertising, social media marketing, website design & development, AI chatbots and automation, and content and email marketing \u2014 delivered as individual services or one integrated program." },
  { q: "How much does SEO cost?", a: "SEO is priced by scope: your market's competitiveness, the size of your site, and how fast you want to move. We offer monthly retainers with clear deliverables \u2014 request a free proposal and you'll get exact pricing for your situation, not a generic rate card." },
  { q: "Google Ads or Meta Ads \u2014 which is right for my business?", a: "Google Ads captures people actively searching for what you sell; Meta Ads creates demand by putting your offer in front of the right audiences. Service businesses usually start with Google, brand and ecommerce businesses often lean Meta \u2014 most growth plans eventually use both. We'll recommend the right starting point in your strategy call." },
  { q: "Do you build websites or just market them?", a: "Both \u2014 and that's the advantage. Our developers and marketers are one team, so your website is designed for conversion and built for SEO from day one, not retrofitted later." },
  { q: "What is AI SEO and do I need it?", a: "AI SEO (also called AEO/GEO) is optimizing your brand to be cited by AI-powered search \u2014 Google's AI results, ChatGPT, Perplexity, and similar tools. A growing share of research now happens in AI answers, so brands that structure their content for citation win visibility competitors miss." },
  { q: "How does social media marketing help a small business?", a: "Done properly, social media builds the trust that converts \u2014 consistent presence, real proof of work, and content your customers actually engage with. We focus on content systems that drive enquiries and bookings, not vanity follower counts." },
  { q: "Do you work with businesses outside India?", a: "Yes \u2014 we work with clients across India, the USA, Canada, Australia, the UK, Italy and wider Europe, Africa, Latin America, and Asia. All reporting, calls, and dashboards are set up around your timezone." },
  { q: "Do you require long-term contracts?", a: "No lock-ins. We work month-to-month after an initial 3-month commitment for strategy-heavy engagements \u2014 long enough to show real results, short enough to keep us accountable." },
  { q: "Will we own our accounts and data?", a: "Always. Ad accounts, analytics, content, website code, and social profiles are created under your ownership from day one. If we ever part ways, everything stays with you." },
  { q: "What makes Qulift Technologies different from other agencies?", a: "Three things: we tie every channel to revenue (not vanity metrics), you work directly with the specialists doing the work, and we combine marketing with engineering \u2014 the same team handles your growth strategy and your website performance." },
  { q: "How do you report on progress?", a: "You get a live dashboard plus a monthly plain-language review: what we did, what it produced, and what's next. No 40-page PDFs of screenshots \u2014 just the numbers that matter to your business." },
];

export const FULL_FAQS = [...HOME_FAQS, ...MORE_FAQS.filter(f => !/^(How soon will we see|What is AI SEO)/.test(f.q))];



export const WHY_US = [
  { t: "Strategy before execution", d: "We agree the goal, the audience and the numbers that matter before we spend your budget." },
  { t: "Data-backed decisions", d: "Search Console, GA4 and ad data decide what we do next. You own every account." },
  { t: "Continuous optimization", d: "Pages and campaigns are reviewed every month, so results build on each other." },
];

/* ============================ HOOKS & PRIMITIVES ============================ */

/* Main menu, shared by the header and the mobile drawer. Entries are [label, page, param?] or [label, "/static-url/"]. */
export const NAV_SERVICES = [
  ["SEO Services", "search-engine-optimization", "Rank higher and get found on Google"],
  ["AI Search Optimization", "generative-engine-optimization", "AEO and GEO for ChatGPT and Google AI"],
  ["Performance Marketing", "performance-marketing", "Google, Meta and LinkedIn ads"],
  ["Social Media Marketing", "social-media-marketing", "Content and community that sells"],
  ["Web Development", "website-design-development", "Fast websites built to convert"],
  ["AI Solutions & Automation", "ai-chatbot-development", "Chatbots and automated workflows"],
];
export const NAV_TOOLS = [
  ["SEO Audit Tool", "/seo-audit-tool/", "Score any page and see what to fix"],
  ["AI Visibility Checker", "/ai-visibility-checker/", "See if AI tools can find and cite you"],
  ["Screen Recorder", "/screen-recorder/", "Record your screen, voice and camera free"],
];
export const NAV_RESOURCES = [
  ["Blog", "blog", "Guides on SEO, AI search and ads"],
  ["Case Studies", "case-studies", "How we solved real client problems"],
  ["Portfolio", "portfolio", "Websites and campaigns we've made"],
  ["FAQ", "faq", "Straight answers to common questions"],
];

export const BUDGETS = ["Under $1,000 / mo", "$1,000 – $3,000 / mo", "$3,000 – $10,000 / mo", "$10,000 – $25,000 / mo", "$25,000+ / mo"];

export const COUNTRIES = ["United States", "United Kingdom", "Canada", "Australia", "Singapore", "Finland", "India", "UAE", "Other"];

/* Cloudflare Turnstile site key (public). Leave empty to hide the widget; the form then relies on its honeypot. */
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGo24I1O-8537yip";

export const BOT_REPLIES = {
  "Request an SEO audit": "Great choice! Our free SEO audit covers technical health, rankings, content gaps, and quick wins. Share your website URL in the contact form and select 'Search Engine Optimization' — we'll deliver the audit within 3 business days.",
  "Ask about pricing": "Every project is quoted for your goals, market and timeline. Tell us what you need in the proposal form and we'll send a clear quote within one business day.",
  "Get a proposal": "Perfect — I'll take you to our proposal form. Fill in your goals and budget and our strategists will send a custom plan within one business day.",
  "Schedule a consultation": "Our free 30-minute strategy calls cover your goals, competitors, and the channels we'd prioritize. Head to the contact page and hit 'Book Strategy Call' to pick a slot.",
  "Learn about services": "We offer 30 services across five areas: SEO (including AI SEO & GEO), Paid Advertising, Social Media, Web Development, and AI & Automation. Open the Services menu to explore any of them in detail.",
  "Connect with a human": "Of course! Email us at hello@qulift.com — a real strategist (not a bot) replies within business hours.",
};
