// WordPress Development: service page content
export const slug = "wordpress-development";

export const content = {
  blurb: "Custom WordPress sites with few plugins, quick pages and an editor your staff can use without breaking things.",
  intro: "WordPress development is the design, coding and setup of a website on WordPress, the open-source system that lets staff edit pages without a developer. As a WordPress development company, Qulift builds lightweight custom themes and WooCommerce stores. Most slow WordPress sites suffer from too many plugins and a heavy page builder, so we start by leaving those out.",
  audience: "Best for businesses that publish often: clinics, law firms, trades, schools, publishers and shops that mix content with products. If you only sell products and want hosting handled for you, look at [Shopify](/services/shopify-development/). If users log in to a custom tool, consider [React](/services/react-development/).",
  takeaways: [
    "WordPress recommends PHP 8.3 or newer. Many older sites still run versions that get no fixes.",
    "Each plugin is code from another author, so every one adds updates and risk.",
    "The block editor can replace a page builder on most business sites.",
    "You own the domain, hosting account, theme code and database from the first day."
  ],
  benefits: [
    "Staff change prices, photos and team pages without risking the layout",
    "Pages load faster because unused builder code never ships",
    "Fewer plugins means fewer emergency updates on a Friday evening",
    "Search engines see clean headings, sensible URLs and valid structured data",
    "A site any competent WordPress agency could take over later",
    "Room to add bookings, courses, languages or a WooCommerce shop"
  ],
  features: [
    { t: "Custom block themes", d: "A theme written for your brand using native blocks and theme.json, with colors and fonts locked so editors can't wander off the design." },
    { t: "Editable content types", d: "Dedicated fields for services, staff, projects or locations. Staff fill in a form, and the page arranges itself the same way every time." },
    { t: "WooCommerce stores", d: "Catalog, checkout, tax, shipping and payment gateways set up and tested with real test orders, including refunds and failed cards." },
    { t: "Speed work", d: "Caching, image formats, font loading and script trimming aimed at Core Web Vitals, measured on a mid-range phone instead of an office laptop." },
    { t: "Hardening and backups", d: "Two-factor logins, limited admin accounts, file editing turned off, off-site backups and a restore we have actually tried on a spare copy." },
    { t: "Migrations and rescues", d: "Moves from Wix, Squarespace, Joomla or a neglected builder site, with every ranking URL listed and redirected before launch day." }
  ],
  steps: [
    { t: "Content inventory", d: "We list every page, form and integration you have, mark what earns traffic or leads, and decide what to keep, merge or drop." },
    { t: "Staging build", d: "The site is built on a private copy you can click through. Reusable blocks come first, then pages are assembled from them." },
    { t: "Load and break", d: "Your text goes in, then we test forms, speed, screen readers, bad inputs and a full round of plugin updates." },
    { t: "Switch over", d: "Redirects, DNS, analytics and backups go live in one planned window. Your editors get a recorded lesson using their own pages." }
  ],
  sections: [
    {
      h: "Page builder or custom theme: which is better?",
      ps: ["A custom block theme is better for a site you plan to keep for years. A page builder is fine for a campaign page or a tight launch date. Here is how the common options compare on the things owners ask about."],
      table: {
        head: ["Option", "Strong at", "Watch out for", "Choose it when"],
        rows: [
          ["Custom block theme", "Speed, clean code, locked branding", "Needs a developer at the start", "The site is a main source of leads"],
          ["Premium theme", "Quick start, many demos", "Bundled features you never use", "Design needs are ordinary"],
          ["Page builder", "Drag-and-drop freedom", "Heavy pages, hard to leave later", "Marketing builds many one-off pages"],
          ["Headless WordPress", "Very fast custom front end", "Two systems to look after", "An app and a site share content"]
        ]
      }
    },
    {
      h: "Why do WordPress sites get slow or hacked?",
      ps: ["Both problems usually trace back to neglect and extra code. The WordPress core itself is maintained by a large team and patched often. The weak points sit around it, and these are the ones we check when a business asks us to rescue a site."],
      list: [
        "**Abandoned plugins.** A slider last updated years ago still runs on every page.",
        "**Nulled themes.** Pirated copies of paid themes often hide malware.",
        "**Shared admin logins.** A former freelancer's password still opens the door.",
        "**Cheap hosting.** Old PHP and crowded servers slow the first response before your page begins.",
        "**Oversized photos.** A phone downloads a camera-sized image to fill a thumbnail."
      ]
    },
    {
      h: "What should a WordPress site be ready for in 2027?",
      ps: [
        "Be ready for AI inside the dashboard. WordPress 7.0 added a built-in way for plugins to connect to AI models and carry out actions. That will help editors, and it gives plugins more power, so for 2027 we recommend deciding who may connect a model and which roles can let it publish.",
        "Keep the software underneath current too. [WordPress recommends PHP 8.3 or newer](https://wordpress.org/about/requirements/), and hosts are retiring old versions. Finally, look at your robots file. Some security plugins block AI crawlers by default, which can keep you out of ChatGPT search. Our [AI visibility checker](/ai-visibility-checker/) shows whether yours does.",
        "Plan content the same way. Give each service its own structured entry, with fields for area covered, duration and common questions. The theme can then print that information as clear text and matching schema on every page, and you can change it once instead of hunting through twenty layouts."
      ]
    },
    {
      h: "How do we measure a WordPress build?",
      ps: [
        "We record the old site's figures before touching it, then report the same ones afterward: Core Web Vitals from real visitors, indexed pages, search clicks and enquiries. Google grades three vitals. Largest Contentful Paint should be within 2.5 seconds, Interaction to Next Paint within 200 milliseconds, and layout shift at 0.1 or less.",
        "Editor time counts as well. If adding a team member took your office manager forty minutes and now takes five, the project paid off in a way no speed test shows. Run the [free SEO audit](/seo-audit-tool/) on your current site for a starting point.",
        "Expect the numbers to settle over several weeks. Google's field data covers a rolling 28-day period, so a speed improvement made on launch day won't show in full until about a month later. We check lab scores in the meantime, to catch anything broken, and wait for real visitors before calling it finished."
      ]
    },
    {
      h: "Should you repair the site you have or rebuild it?",
      ps: [
        "Repair it when the design still suits you and the trouble is speed, security or a few missing features. Rebuild when you can't edit pages without help, the theme's author has gone, or the builder fights every change.",
        "Contractor [Urban Craft Renovation](/case-studies/urban-craft-renovation/) shows what a clear purpose does for a build. Project galleries are the strongest proof a renovator has, so its WordPress site was structured around them. After launch, [website maintenance](/services/website-maintenance/) keeps the updates from piling up.",
        "If you're undecided, try a simple test. Ask a colleague to add a photo and change a paragraph on the live site. If they manage it in ten minutes, repair is probably sensible. If they need to ring someone, the way the site is built is wasting staff time every week."
      ]
    }
  ],
  faqs: [
    { q: "Is WordPress still a good choice for a business website?", a: "Yes, for sites built around content. It is open source, you can move it between hosts, and developers who know it are easy to find in every country we serve. It is a weaker choice for complex web applications, or for owners who never want to think about updates or hosting." },
    { q: "How long does a custom WordPress site take?", a: "A small business site often takes four to eight weeks, and a WooCommerce store with many products usually takes longer. Waiting for text and photos is the most common delay. We ask for content early, and can write it with you if nobody on your side has time." },
    { q: "Will I lose rankings if I move to WordPress?", a: "You shouldn't lose them for long if old URLs are redirected and the content survives. Some movement in the first weeks is normal while Google recrawls. We export every indexed address, map each to its new home, then watch Search Console for missing pages after the switch." },
    { q: "Can you fix a WordPress site someone else built?", a: "Yes. We begin with a backup and a health check covering plugins, theme code, PHP version, user accounts and errors. You get a short list sorted into urgent, worthwhile and optional. If the theme is so tangled that repairs would cost more effort than replacing it, we say so." },
    { q: "How many plugins is too many?", a: "There is no magic number. Ten heavy plugins can be worse than thirty small ones. Ask what each does, when it was last updated, and whether it loads on pages that don't use it. We remove duplicates, replace trivial ones with a few lines of code, and keep the rest maintained." },
    { q: "Should I use WooCommerce or Shopify?", a: "Pick WooCommerce if you want control of the code, unusual product rules, or a shop beside a large content site. Pick Shopify if you want hosting, security and checkout handled for you. Both can rank well. The deciding factor is usually who will look after the store each week." }
  ]
};
