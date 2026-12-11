import { Search, Building2, Sparkles, Globe, Megaphone, Rocket, HeartHandshake } from "lucide-react";

export const CLIENTS = [
  { name: "Mabel Immigration", logo: "/logos/mabel-immigration.png", logoType: "wordmark", img: "/portfolio/mabel-immigration.jpg", url: "https://www.mabelimmigration.com/", services: ["Website Development", "SEO", "Social Media Marketing"], tag: "Web + SEO + Social", desc: "Full digital presence for an immigration consultancy — a modern website, search visibility for high-intent visa queries, and a social pipeline that builds trust with applicants.", grad: "linear-gradient(135deg,#2453F5,#7A3CFF)", icon: Globe },
  { name: "Quiero Ser Italiano", logo: "/logos/quiero-ser-italiano.png", logoType: "mark", img: "/portfolio/quiero-ser-italiano.jpg", url: "https://quieroseritaliano.com/", services: ["Website Development", "SEO", "Social Media Marketing"], tag: "Web + SEO + Social", desc: "Website, organic search, and social growth for an Italian citizenship assistance service targeting Spanish-speaking audiences.", grad: "linear-gradient(135deg,#3B82F6,#2453F5)", icon: Globe },
  { name: "Dilvin Australia", logo: "/logos/dilvin-australia.png", logoType: "wordmark", img: "/portfolio/dilvin-australia.jpg", url: "https://www.instagram.com/dilvinaustralia/", services: ["Social Media Marketing"], tag: "Social Media", desc: "Social media management for a women's fashion label — content strategy, creative direction, and audience growth on Instagram.", grad: "linear-gradient(135deg,#7A3CFF,#F5A524)", icon: Megaphone },
  { name: "Sky Riders Transport", logo: "/logos/sky-riders-transport.png", logoType: "mark", img: "/portfolio/sky-riders-transport.jpg", url: "https://sky-riders.ca/", services: ["Website Design & Development"], tag: "Web Development", desc: "A clean, conversion-focused website for a Canadian transport company — built for quote requests and mobile-first booking.", grad: "linear-gradient(135deg,#F5A524,#2453F5)", icon: Rocket },
  { name: "Urban Craft Renovation", logo: "/logos/urban-craft-renovation.png", logoType: "wordmark", img: "/portfolio/urban-craft-renovation.jpg", url: "https://urbancraft-renovation.com/", services: ["Website Development"], tag: "Web Development", desc: "Portfolio-driven website for a renovation contractor, designed to turn project galleries into qualified enquiries.", grad: "linear-gradient(135deg,#2453F5,#3B82F6)", icon: Building2 },
  { name: "Luna De Miel", logo: "/logos/luna-de-miel.png", logoType: "mark", img: "/portfolio/luna-de-miel.jpg", url: "https://www.ldmhidromiel.com/", services: ["Website Development", "Social Media Marketing"], tag: "Web + Social", desc: "Brand website and social presence for an artisanal hidromiel (mead) producer — storytelling-led design with a growing community.", grad: "linear-gradient(135deg,#F5A524,#7A3CFF)", icon: Sparkles },
  { name: "Nexo Auto Glass", logo: "/logos/nexo-auto-glass.png", logoType: "wordmark", img: "/portfolio/nexo-auto-glass.jpg", url: "https://nexoautoglass.com/", services: ["SEO"], tag: "SEO", desc: "Local and organic SEO for an auto glass repair business — ranking for repair and replacement searches in its service areas.", grad: "linear-gradient(135deg,#3B82F6,#F5A524)", icon: Search },
  { name: "Mandalin Collective Beauty", logo: "/logos/mandalin-collective-beauty.png", logoType: "wordmark", img: "/portfolio/mandalin-collective-beauty.jpg", url: "https://mandalincollectivebeauty.com/", services: ["SEO", "Social Media Marketing"], tag: "SEO + Social", desc: "Search visibility and social content for a beauty collective — bringing bookings in through Google and Instagram alike.", grad: "linear-gradient(135deg,#7A3CFF,#3B82F6)", icon: HeartHandshake },
];

/* Client sites we should not link to for now. Remove an entry once that site is fixed.
   Urban Craft: the domain no longer loads. Luna De Miel: the site has been hacked and shows spam links. */
const UNLINKED = ["https://urbancraft-renovation.com/", "https://www.ldmhidromiel.com/"];
export const visitUrl = (url) => UNLINKED.includes(url) ? null : url;

export const CLIENT_LOGOS = CLIENTS.map(c => c.name);

export const REVIEWS = [
  { name: "Maria G.", role: "Business Owner", text: "Qulift Technologies rebuilt our website and took over our SEO. Within a few months we were getting consistent enquiries from Google that we simply never received before. Communication is clear and they explain everything in plain language." },
  { name: "Daniel R.", role: "Founder", text: "Professional, responsive, and genuinely invested in results. They designed our site exactly how we envisioned it and delivered on time. The ongoing social media work keeps bringing new followers who actually become customers." },
  { name: "Priya S.", role: "Marketing Manager", text: "We hired them for SEO after two disappointing agency experiences. The difference was obvious from the first report — real work, real rankings, no jargon. Highly recommend for any small business serious about growth." },
  { name: "Carlos M.", role: "Director", text: "From the first call they understood our audience better than we expected. The new website loads fast, looks premium, and the enquiry form finally converts. Five stars, well earned." },
  { name: "Amelia T.", role: "Salon Owner", text: "Our bookings from Google have grown steadily since Qulift took over our SEO and Instagram. They're patient, proactive, and always one step ahead with ideas." },
];

export const PORTFOLIO = CLIENTS.map(c => ({
  tag: c.tag, title: c.name, desc: c.desc, grad: c.grad, icon: c.icon,
  url: visitUrl(c.url), services: c.services, logo: c.logo, img: c.img,
}));
