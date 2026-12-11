import { Search, MapPin, ShoppingCart, Wrench, Building2, Sparkles, Bot, Globe, Megaphone, Target, Linkedin, MonitorPlay, TrendingUp, MousePointerClick, Palette, Code2, Atom, Layers, Store, ShieldCheck, PenTool, Mail, Workflow, BarChart3, Users } from "lucide-react";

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
