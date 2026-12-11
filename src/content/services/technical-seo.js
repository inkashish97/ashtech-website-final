// Technical SEO: service page content
export const slug = "technical-seo";

export const content = {
  blurb: "Find and fix the code, speed and indexing faults that keep good pages out of search results.",
  intro: "Technical SEO services fix the parts of a website that decide whether search engines can crawl, render, index and load its pages properly. Typical work includes redirects, duplicate URLs, JavaScript rendering, structured data and Core Web Vitals. If Google cannot read a page, the quality of its content makes no difference.",
  audience: "Best for sites that have been redesigned, migrated, built in React or Next.js, or grown past a few hundred pages, and for anyone whose traffic dropped without a clear reason. A ten-page brochure site that already loads quickly and is indexed needs better content first.",
  takeaways: [
    "Crawling, rendering and indexing are separate stages, and a page can fail at any one of them.",
    "Good Core Web Vitals mean LCP within 2.5 seconds, INP within 200 milliseconds, CLS within 0.1.",
    "Blocking a URL in robots.txt does not reliably remove it from Google's index.",
    "Most audit tools list hundreds of warnings, and only a few usually affect revenue.",
  ],
  benefits: [
    "Money pages indexed and eligible to rank, with the reason documented when not",
    "Faster pages for real visitors on mid-range phones and mobile data",
    "Site moves and redesigns that keep the rankings you already earned",
    "JavaScript content visible to Google and to simpler AI crawlers",
    "A ranked fix list developers can act on without a translator",
    "Alerts when a release adds a noindex tag or breaks redirects",
  ],
  features: [
    { t: "Full technical SEO audit", d: "We crawl every URL, compare it with your sitemap, Search Console and analytics, and sort each issue by the revenue pages it touches." },
    { t: "Core Web Vitals engineering", d: "We trace slow loading, sluggish taps and layout jumps to specific images, scripts and fonts, then change the code and retest." },
    { t: "Rendering checks", d: "We compare raw HTML with the rendered page to find text, links and tags that exist only after JavaScript runs." },
    { t: "Redirect and canonical repair", d: "We untangle redirect chains, conflicting canonicals, parameter URLs and HTTP duplicates so each piece of content has one clear address." },
    { t: "Structured data", d: "We add and validate markup that Google still supports, such as Product, Organization, Breadcrumb and LocalBusiness, matched to visible page content." },
    { t: "Migration support", d: "We map every old URL, test redirects on staging, watch launch day, and keep checking index coverage until traffic settles." },
  ],
  steps: [
    { t: "Collect evidence", d: "We pull crawl data, Search Console exports, field speed data and server logs where you have them, before forming an opinion." },
    { t: "Separate cause and noise", d: "Each finding gets a severity, the template it affects and a test that proves the fix. Cosmetic warnings go to the bottom." },
    { t: "Write the code", d: "Our developers ship the change, or we hand yours a ticket with the file, the expected output and acceptance criteria." },
    { t: "Verify and monitor", d: "We confirm Google has recrawled the pages, compare before and after, and set checks to catch the same fault returning." },
  ],
  sections: [
    { h: "What does a technical SEO audit look for?", ps: [
      "A technical SEO audit looks for anything that stops a page being found, read, stored or used. We start with pages that earn money and work outward. For a Toronto law firm that might mean nine practice pages. For a store it could mean three templates that control ten thousand URLs.",
      "These are the faults we expect to find most often. The [free audit tool](/seo-audit-tool/) will spot several of them on a single page.",
      "The audit you receive is short. Each issue shows an example URL, how many pages share it, what it probably costs you, and who needs to act. Anything that cannot be tied to crawling, users or revenue is left in an appendix.",
    ], table: { head: ["Symptom", "Common cause", "Fix"], rows: [
      ["Crawled, currently not indexed", "Thin, duplicate or weakly linked page", "Improve, merge, or link to it from strong pages"],
      ["Traffic fell after launch", "Missing redirects or leftover noindex", "Restore one-to-one 301s and remove staging tags"],
      ["Wrong URL ranks", "Canonical, sitemap and links disagree", "Point all three at the same address"],
      ["Slow LCP on mobile", "Heavy hero image or slow server", "Compress, preload and cache; remove blocking scripts"],
      ["Page looks empty to crawlers", "Content loads only in the browser", "Use server rendering or static generation"],
    ] } },
    { h: "Core Web Vitals: what is worth fixing?", ps: [
      "Fix the templates where real visitors fail, and stop once they pass. [Core Web Vitals](https://web.dev/articles/vitals) are judged on field data from actual Chrome users, so a lab score of 100 does not mean you pass and a score of 70 does not mean you fail. Interaction to Next Paint, which replaced First Input Delay, measures how quickly a page reacts to taps and clicks.",
      "The usual culprits are chat widgets, tag managers loaded with old pixels, and image sliders. Removing three forgotten scripts often does more than a rebuild. Speed will not rescue a page that answers the wrong question, but it does help people stay long enough to enquire.",
      "New sites and quiet pages may have no field data at all. In that case we test on a throttled mid-range phone profile, fix the obvious faults, and wait for real visits before declaring success. Chrome's field data covers a rolling 28 days, so improvements appear gradually.",
    ] },
    { h: "Technical SEO priorities for 2027", ps: [
      "In 2027 your site has more kinds of readers: Googlebot, AI search crawlers and, increasingly, browser agents acting for a customer. Each needs clean HTML. Google's guidance notes that agents may read the page's accessibility tree, so real buttons, labeled forms and proper headings now serve people and machines alike.",
      "Check your firewall as well. Some hosts and CDNs block AI crawlers by default, which can keep you out of ChatGPT search without anyone deciding to. OpenAI lists [OAI-SearchBot for search and GPTBot for training](https://developers.openai.com/api/docs/bots), and you can allow one while refusing the other. Whether to appear in AI tools belongs in your [GEO plan](/services/generative-engine-optimization/) for 2027.",
      "Keep the main content in the server's first response. Google can run JavaScript, but you should not assume every other crawler does. If prices or reviews arrive only after a script finishes, some systems will read your page as blank.",
    ] },
    { h: "How we prove a technical fix worked", ps: [
      "Every fix has a test agreed before the code changes. We record the starting point, ship, and wait for a recrawl. Where possible we fix one template at a time. Shipping a speed update, new navigation and rewritten copy on the same day makes it impossible to say which helped, or which one caused a drop.",
      "Our monthly report shows:",
    ], list: [
      "Valuable pages indexed, compared with valuable pages published",
      "Share of real visits with good LCP, INP and CLS, by template",
      "Server errors, redirect chains and broken internal links",
      "Clicks and enquiries on repaired pages against similar untouched pages",
    ] },
    { h: "When should you get technical SEO help?", ps: [
      "Get help before you redesign, change domain, switch platform or add a JavaScript framework. Planning redirects ahead of launch takes days. Recovering lost rankings can take months, and some never return. A [React build](/services/react-development/) in particular needs its rendering method settled early.",
      "Call sooner if indexed pages drop suddenly in Search Console, or your brand name shows an odd URL. If the audit finds little wrong, we will say so and suggest [on-page SEO](/services/on-page-seo/) as the better use of your time.",
    ] },
  ],
  faqs: [
    { q: "What is the difference between technical SEO and on-page SEO?", a: "Technical SEO makes pages reachable, readable and fast. On-page SEO makes them the best answer to a search. A noindex tag left over from staging is a technical problem; a title nobody would click is an on-page problem. Most sites need both, and technical blockers should be cleared first." },
    { q: "Why are my pages not indexed by Google?", a: "Usually because they are blocked, duplicated, poorly linked or judged not useful enough. Open the Page indexing report in Search Console and read the stated reason. Discovered means Google has not crawled it yet. Crawled but not indexed means it looked and passed, which normally points to quality or duplication." },
    { q: "Does page speed affect Google rankings?", a: "Yes, modestly. Google uses Core Web Vitals in ranking, but relevance and quality matter more, so a fast page with weak content will not beat a useful one. The larger gain is often commercial: visitors on phones abandon slow pages before they read your offer." },
    { q: "Will fixing every audit warning improve my SEO?", a: "No. Automated tools flag missing alt text on a spacer image as loudly as a blocked checkout page. We group warnings by cause and ignore those with no effect on users, crawling or revenue. Fixing one faulty template often clears hundreds of warnings at once." },
    { q: "Can you work with our in-house developers?", a: "Yes. We can write tickets in your Jira, Linear or GitHub, join sprint planning, review pull requests and test on staging. Each ticket explains the fault, the affected URLs and how to check the fix. If your team is full, our own developers can do the work in your repository." },
    { q: "How often should a site have a technical audit?", a: "Once a year suits most small sites, plus a check before and after any major release. Stores and publishers that change daily need ongoing monitoring, since one template edit can affect thousands of URLs. We run automated crawls between audits so a problem surfaces in days." },
  ],
};
