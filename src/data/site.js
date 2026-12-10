import { Search, ShoppingCart, Wrench, Building2, Sparkles, Globe, Store, ShieldCheck, Users, Briefcase, Rocket, LineChart, Zap, Award, Clock, HeartHandshake } from "lucide-react";

export const INDUSTRIES = [
  { name: "SaaS & Technology", icon: Rocket }, { name: "Ecommerce & Retail", icon: ShoppingCart },
  { name: "Healthcare & Clinics", icon: HeartHandshake }, { name: "Real Estate", icon: Building2 },
  { name: "Finance & Fintech", icon: LineChart }, { name: "Education & EdTech", icon: Award },
  { name: "Legal & Professional", icon: Briefcase }, { name: "Travel & Hospitality", icon: Globe },
  { name: "Manufacturing & B2B", icon: Wrench }, { name: "Home Services", icon: ShieldCheck },
  { name: "Automotive", icon: Zap }, { name: "Restaurants & Food", icon: Store },
];

export const PROCESS = [
  { t: "Discover & Audit", d: "Deep dive into your market, competitors, analytics, and current funnel to find the biggest growth levers." },
  { t: "Strategy & Roadmap", d: "A prioritized 90-day plan with channels, budgets, KPIs, and forecasted outcomes — before we spend a rupee." },
  { t: "Launch & Execute", d: "Campaigns, content, and builds go live fast, with weekly sprints and full transparency into every task." },
  { t: "Measure & Scale", d: "Live dashboards, monthly strategy reviews, and continuous testing to compound what's working." },
];

export const STATS = [
  // Only facts we can stand behind. Replace with verified client results when available.
  { n: 7, suffix: "", label: "Target markets served" },
  { n: 30, suffix: "+", label: "Specialist services" },
  { n: 8, suffix: "", label: "Published client case studies" },
  { n: 1, suffix: " day", label: "Proposal turnaround" },
];

export const FULL_FAQS = [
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

export const HOME_FAQS = FULL_FAQS.slice(0, 6);

export const WHY_US = [
  { icon: LineChart, t: "Revenue-first reporting", d: "Every dashboard ties channels to pipeline and sales — not impressions and likes." },
  { icon: Users, t: "Senior specialists only", d: "Your account is run by practitioners with 5+ years in their channel, not trainees." },
  { icon: Zap, t: "Marketing + engineering", d: "One team handles strategy, creative, and code — no hand-off gaps, no finger-pointing." },
  { icon: Sparkles, t: "AI-native workflows", d: "We use AI for research, testing velocity, and automation — and optimize your brand for AI search." },
  { icon: ShieldCheck, t: "Full transparency", d: "You own every account and asset. Live dashboards, weekly updates, no black boxes." },
  { icon: Clock, t: "Fast execution", d: "First campaigns and fixes ship within 14 days of kickoff. Momentum beats perfection." },
];

/* ============================ HOOKS & PRIMITIVES ============================ */

export const NAV_PAGES = [
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "case-studies", label: "Case Studies" },
  { id: "industries", label: "Industries" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export const KEYWORDS = ["best crm for startups", "shopify seo agency", "b2b lead generation", "ai chatbot for clinics"];

export const BUDGETS = ["Under $1,000 / mo", "$1,000 – $3,000 / mo", "$3,000 – $10,000 / mo", "$10,000 – $25,000 / mo", "$25,000+ / mo"];

export const COUNTRIES = ["United States", "United Kingdom", "Canada", "Australia", "Singapore", "Finland", "India", "UAE", "Other"];

/* Cloudflare Turnstile site key (public). Leave empty to hide the widget; the form then relies on its honeypot. */
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGo24I1O-8537yip";

export const BOT_REPLIES = {
  "Request an SEO audit": "Great choice! Our free SEO audit covers technical health, rankings, content gaps, and quick wins. Share your website URL in the contact form and select 'Search Engine Optimization' — we'll deliver the audit within 3 business days.",
  "Ask about pricing": "Our retainers are tailored to scope, but most SEO programs start around $1,000/mo, paid ads management from $800/mo + ad spend, and websites from $2,500 per project. Want an exact quote? Tap 'Get a proposal'.",
  "Get a proposal": "Perfect — I'll take you to our proposal form. Fill in your goals and budget and our strategists will send a custom plan within one business day.",
  "Schedule a consultation": "Our free 30-minute strategy calls cover your goals, competitors, and the channels we'd prioritize. Head to the contact page and hit 'Book Strategy Call' to pick a slot.",
  "Learn about services": "We offer 30 services across five areas: SEO (including AI SEO & GEO), Paid Advertising, Social Media, Web Development, and AI & Automation. Open the Services menu to explore any of them in detail.",
  "Connect with a human": "Of course! Email us at hello@qulift.com — a real strategist (not a bot) replies within business hours.",
};
