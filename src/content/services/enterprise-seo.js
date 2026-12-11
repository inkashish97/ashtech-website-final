// Enterprise SEO: service page content
export const slug = "enterprise-seo";

export const content = {
  blurb: "SEO for large, multi-country sites: template fixes, release checks and reports your board can read.",
  intro: "An enterprise SEO agency manages search visibility for websites with thousands of pages, several countries or many teams publishing at once. The work is less about single pages and more about templates, rules and approvals. One faulty release can affect a whole section overnight, so prevention matters as much as growth.",
  audience: "For marketplaces, retailers, publishers, banks, universities, hotel groups and software firms with big sites, several brands or regional teams. Not needed for a fifty-page company site, however large the company. If one person can review every page in a day, standard SEO is the better fit.",
  takeaways: [
    "On large sites, one template change can matter more than a hundred page edits.",
    "Getting approved work into a release is often harder than finding the problem.",
    "Crawl budget mainly concerns sites with very many or very fast-changing URLs.",
    "Hreflang works only when both language versions point to each other.",
  ],
  benefits: [
    "Fixes made once in a template and felt across thousands of pages",
    "SEO checks before release, so fewer surprises after deployment",
    "The right country page shown to the right customer",
    "Engineering tickets your developers will accept into a sprint",
    "Clear rules for who may publish, redirect or delete pages",
    "One report for executives and a detailed one for each team",
  ],
  features: [
    { t: "Template-level audits", d: "We group URLs by template, sample each group, and estimate how many valuable pages one fix would improve before anyone writes code." },
    { t: "Log file analysis", d: "We study server logs to see which sections Googlebot and AI crawlers visit, ignore or waste requests on, then correct the paths." },
    { t: "International SEO", d: "We set country and language structure, hreflang, local keyword research and selection rules so regional sites stop competing with each other." },
    { t: "Migration management", d: "We plan redirects, staging tests, rollback triggers and launch monitoring for replatforms, mergers, rebrands and domain consolidation." },
    { t: "Release monitoring", d: "We add automated tests for titles, canonicals, robots rules and status codes that can flag a harmful change before customers notice." },
    { t: "Team training", d: "We run short sessions for editors, product managers and engineers, with playbooks that match your CMS and approval process." },
  ],
  steps: [
    { t: "Learn the organization", d: "We meet marketing, product, engineering, legal and regional leads to learn who decides, who ships, and where earlier SEO requests stalled." },
    { t: "Build the case", d: "We size each opportunity by pages affected and commercial value, so your sponsor can defend it in a planning meeting." },
    { t: "Pilot one section", d: "We change one template or market, keep a comparable group untouched, and measure the difference before wider rollout." },
    { t: "Roll out and guard", d: "Proven changes become standards, with automated tests and named owners so the next release does not undo them." },
  ],
  sections: [
    { h: "What makes enterprise SEO different, and how do you choose an agency?", ps: [
      "Scale and people make it different. The ranking principles are the same as for a local shop, but the failure points change. A global retailer may have a perfect recommendation sitting in a backlog for a year because nobody explained its value to engineering.",
      "That is why our marketers and developers work as one team. The person who found the problem can speak to your engineers in terms of files, risk and test cases. Underneath sits ordinary [technical SEO](/services/technical-seo/), applied with version control and change management.",
      "Request a sample ticket before you sign with any agency, and ask how it got its last recommendation shipped. An audit is easy to buy; change is not. Look for people who can read your code, write a business case and work with regional staff without starting a turf war.",
    ] },
    { h: "How should a multi-country website be structured?", ps: [
      "For most companies, subfolders on one domain are the easiest structure to run, because every market shares the same platform and authority. Separate country domains make sense when you have local teams, laws or brands to support. Whichever you choose, changing later is expensive, so decide carefully.",
      "Avoid redirecting visitors automatically by IP address. Google mostly crawls from the United States, so forced redirects can hide your other markets from it, and they annoy a Canadian traveling in Singapore. A polite banner suggesting the local site works better.",
    ], table: { head: ["Structure", "Works well when", "Watch out for"], rows: [
      ["Subfolders: site.com/ca/", "One team and one platform serve all markets", "Weak local content copied from the main site"],
      ["Subdomains: ca.site.com", "Markets need separate hosting or systems", "Tracking and ownership become fragmented"],
      ["Country domains: site.ca", "Local brands, teams or legal needs", "Each domain must build its own authority"],
      ["URL parameters: ?loc=ca", "Almost never", "Hard for people and search engines to read"],
    ] } },
    { h: "Does crawl budget affect your site?", ps: [
      "Probably only if you have a very large or fast-moving site. [Google's guidance](https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget) aims at sites with over a million pages changing weekly, over ten thousand changing daily, or many URLs stuck as discovered but not indexed. Below that, waste is untidy but rarely the reason for poor results.",
      "Where it does apply, the remedy is subtraction. Remove expired listings with a 404 or 410, block infinite filters, fix soft errors and speed up server responses. Remember that noindex does not save crawling, since Google must fetch the page to see the tag.",
      "Internal links are the other half. If your best category sits six clicks deep while the footer links to forty policy pages, crawlers get the wrong message. Reworking navigation is usually the cheapest large-scale fix available.",
    ] },
    { h: "Enterprise SEO planning for 2027", ps: [
      "Budget season for 2027 is the right time to settle three policies that large companies tend to leave vague. Write each one on a single page, name an owner and review it quarterly. Long governance documents go unread, while a one-page rule attached to the CMS publishing screen gets followed.",
    ], list: [
      "**AI access:** decide which crawlers may read which sections. Search and training bots have separate controls, and Search Console now has a setting for Google's generative AI features.",
      "**AI-written content:** set review rules before departments publish thousands of unedited pages, which Google can treat as scaled content abuse.",
      "**Third-party sections:** review coupon, review and partner content, since hosting it mainly to borrow your domain's reputation breaks Google's policy.",
    ] },
    { h: "How do you measure SEO on a large site?", ps: [
      "Measure by template, market and controlled test, because a site-wide traffic line hides everything. The normal Search Console interface shows a limited number of rows, so we export the data to BigQuery and join it with your revenue figures. Executives see market trends and money. Product teams see their own templates.",
      "Tests are the most persuasive evidence. Change half of a comparable set of category pages, leave the rest, and watch the gap. A null result is useful too, since it saves a full rollout. [Analytics setup](/services/analytics-tracking/) comes first if numbers differ between departments.",
      "Agree on one definition of organic revenue before 2027 begins. If finance, marketing and regional teams each count it differently, every review turns into an argument about the numbers. Online retailers can pair this with our [ecommerce SEO](/services/ecommerce-seo/) reporting.",
    ] },
  ],
  faqs: [
    { q: "How many pages does a site need for enterprise SEO?", a: "There is no official number. A site of several thousand pages, multiple countries or more than one publishing team usually qualifies. Complexity matters more than count: a 500-page bank site across six legal jurisdictions can be harder to manage than a 20,000-page catalog built on one clean template." },
    { q: "Can you work alongside our in-house SEO team?", a: "Yes, and that is often the best arrangement. Your team knows the politics, products and history. We add developer time, log analysis, migration support or a second opinion. We agree in writing who owns each area, work in your tools, and hand over documentation so the knowledge stays with you." },
    { q: "What is hreflang and do we need it?", a: "Hreflang is code that tells Google which language or country version of a page to show. You need it if you have near-identical pages for different regions, such as English for the UK, Canada and Australia. Each version must reference the others and itself, or Google may ignore the tags." },
    { q: "How do we avoid losing traffic in a site migration?", a: "Redirect every valuable old URL to its closest new equivalent, test the list on staging, keep content largely the same at launch, and monitor errors hourly on day one. Some temporary movement is normal. Most serious losses come from missing redirects, removed content or blocking rules left over from staging." },
    { q: "Should we block AI crawlers from our website?", a: "Decide by section. Blocking training bots such as GPTBot does not remove you from ChatGPT search, which uses OAI-SearchBot. Publishers may restrict premium content, while a software firm usually wants its documentation read. Involve legal, commercial and marketing teams, then record the decision so nobody reverses it accidentally." },
    { q: "How do we get SEO work prioritized by engineering?", a: "Bring evidence and a small request. Show how many pages one template fix touches, what those pages earn, and how success will be tested. Write it as a normal ticket with acceptance criteria. A successful pilot on one section usually does more to win support than a long audit." },
  ],
};
