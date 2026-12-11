// Blog post: Website SEO checklist
export const post = {
  slug: "website-seo-checklist",
  tag: "SEO",
  title: "Website SEO checklist for 2027: 30 checks in order",
  date: "Dec 11, 2026",
  modified: "2026-12-11",
  mins: 8,
  author: "Qulift Editorial Team",
  grad: "linear-gradient(135deg,#3B82F6,#F5A524)",
  excerpt: "A website SEO checklist you can finish in an afternoon: 30 checks in priority order, how to test each one, and what to fix first.",
  answer: "A website SEO checklist should run in this order: confirm Google can index your key pages, fix speed and mobile problems, match each page to one search, improve titles and opening answers, add internal links, strengthen trust and local details, then set up tracking. Start with indexing, since no other fix matters on a page Google can't show.",
  takeaways: [
    "Work from the top: access, speed, pages, links, trust, AI access, tracking.",
    "Check your five most valuable pages by hand before auditing hundreds automatically.",
    "Robots.txt controls crawling and noindex controls indexing. Mixing them up is a common fault.",
    "You can ignore meta keywords, word count targets and perfect speed scores.",
    "Repeat the short version monthly and the full list every quarter."
  ],
  sections: [
    {
      id: "before-you-start",
      h: "What do you need before you start?",
      ps: [
        "This website SEO checklist is built for an owner or office manager, with no technical background assumed. Set aside an afternoon. You'll need a login for your website, a free Google Search Console account, your phone and a spreadsheet with four columns: check, page, pass or fail, who fixes it.",
        "Then choose five pages: the homepage, your two best-selling services, your contact page, and the page that gets most visits. Run every check on those five first. Most templates repeat the same fault everywhere, so five pages will show you nearly everything that's wrong.",
        "Resist fixing as you go. Finish the list, then use the priority table further down to decide the order."
      ]
    },
    {
      id: "indexing",
      h: "Checks 1 to 6: can Google find and show your pages?",
      ps: [
        "If a page fails here, stop and fix it before anything else."
      ],
      list: [
        "**1. Indexed.** Paste each address into URL Inspection in Search Console. You want \"URL is on Google\".",
        "**2. No stray noindex.** If it isn't indexed, look for a noindex tag left over from when the site was being built.",
        "**3. Robots.txt is sensible.** Visit yoursite.com/robots.txt. A line reading \"Disallow: /\" under all user agents blocks everything.",
        "**4. One version of the site.** Type your address with and without www, and with http. All should land on the same https page.",
        "**5. Sitemap submitted.** It should list the pages you want found and leave out old or test pages.",
        "**6. No dead ends.** Open the Pages report and review addresses marked \"not found\". Redirect any that had a purpose to the closest live page."
      ],
      tip: "Don't use robots.txt to hide a page from Google. A blocked address can still appear in results if others link to it. To keep a page out, use noindex and let Google crawl it so the instruction can be read."
    },
    {
      id: "speed-mobile",
      h: "Checks 7 to 11: is it quick and usable on a phone?",
      ps: [
        "Test your busiest page in PageSpeed Insights, then use it on your own phone with Wi-Fi off. Trust the real-visitor numbers at the top of the report over the lab score."
      ],
      list: [
        "**7. Loading.** Largest Contentful Paint at 2.5 seconds or less for at least 75 percent of visits.",
        "**8. Response.** Interaction to Next Paint at 200 milliseconds or less. This replaced the older FID measure.",
        "**9. Stability.** Cumulative Layout Shift at 0.1 or less, so buttons don't jump as you reach for them.",
        "**10. Main image.** Compressed, correctly sized and not lazy-loaded.",
        "**11. Usable by thumb.** Tap the phone number, open the menu, complete the form. Close any pop-up without a struggle."
      ]
    },
    {
      id: "pages",
      h: "Checks 12 to 18: does each page deserve to rank?",
      ps: [
        "This part takes longest and usually repays it best. For each page, finish the sentence \"Somebody should land here when they search for...\". If you can't, the page has no job."
      ],
      list: [
        "**12. One page, one need.** Two pages chasing the same search should be merged, with a redirect from the weaker.",
        "**13. Unique title.** It names the service and, if you're local, the place. \"Home\" isn't a title.",
        "**14. Useful description.** Two lines that make a person want to click. Google may rewrite it, so keep it accurate.",
        "**15. A clear main heading** that agrees with the title.",
        "**16. Answer first.** The opening two sentences tell the reader they're in the right place.",
        "**17. Something original.** Your photos, process, examples or opinion. Remove copied supplier text.",
        "**18. Image descriptions.** Alt text says what's in the picture, for people who can't see it."
      ],
      tip: "Read each page aloud to someone outside your trade. Wherever they ask \"meaning what?\", rewrite the sentence."
    },
    {
      id: "links-trust",
      h: "Checks 19 to 24: do links and proof support the page?",
      ps: [
        "Search engines find pages by following links, and customers decide by looking for proof. Check both together."
      ],
      list: [
        "**19. Important pages are linked** from the menu or homepage, within three clicks.",
        "**20. Link text says where it goes.** \"Emergency boiler repair\" beats \"click here\".",
        "**21. Guides point to services.** Every article leads to the page where a reader could act.",
        "**22. Real people are named.** Authors, owners and contact details are easy to find.",
        "**23. Business Profile matches.** Name, address, phone, hours and services agree with the site.",
        "**24. Links from others are real.** Suppliers, associations, press and partners. No bought links, which fall under Google's link spam policy."
      ]
    },
    {
      id: "ai-tracking",
      h: "Checks 25 to 30: AI access and tracking for 2027",
      ps: [
        "These are the checks most older lists leave out. Google says its AI features need no special files or markup, so the AI checks are mainly about access."
      ],
      list: [
        "**25. AI search setting.** In Search Console, open Settings, then Search generative AI. Unless you chose otherwise, it should say included.",
        "**26. ChatGPT's crawler is allowed.** Make sure robots.txt and your firewall don't block OAI-SearchBot. The [AI visibility checker](/ai-visibility-checker/) tests this.",
        "**27. Text is in the page.** View the source and find your main sentence. Content that only appears after a script runs can be missed.",
        "**28. Facts are written as text.** Hours, areas and services shouldn't exist only inside images or PDFs.",
        "**29. Enquiries are counted.** Send a test form and make a test call, then check that both show up in analytics.",
        "**30. Baseline saved.** Export twelve weeks of Search Console data today, so you can compare later."
      ]
    },
    {
      id: "prioritize",
      h: "Which problems should you fix first?",
      ps: [
        "A long list of failures is normal. Sort it by what it costs you, then by how easy it is to fix."
      ],
      table: {
        head: ["Problem found", "Priority", "Who can fix it", "How soon you may see a change"],
        rows: [
          ["Key page blocked or noindexed", "Today", "Developer, minutes", "Days to weeks"],
          ["Contact form or calls not working", "Today", "Developer or phone provider", "Immediately"],
          ["Service has no page of its own", "This week", "You, with a writer", "Weeks to months"],
          ["Weak or repeated titles", "This week", "You", "Weeks"],
          ["Slow main image or heavy theme", "This month", "Developer", "A month or so in field data"],
          ["Few reviews, mismatched details", "This month", "You and your team", "Weeks to months"],
          ["Few links from other sites", "Ongoing", "You or a specialist", "Months"]
        ]
      }
    },
    {
      id: "worked-example",
      h: "A worked example: a five-page moving company site",
      ps: [
        "Here's how it might go for a removals firm in Brisbane. The afternoon turns up eleven failures. Three stand out: the \"Interstate moves\" page has a noindex tag, the homepage title is \"Home\", and office moves are buried in one line on a general page.",
        "Day one: the developer removes the noindex tag and the owner requests indexing. Same day, the title becomes \"Removalists in Brisbane for home and office moves\". By Friday, office moves have a page with a timeline, photos of a real job, after-hours options and an enquiry button.",
        "The slow homepage slider waits until next month. It matters less than a missing page, and a small firm can only do so much in a week. After eight weeks the owner compares the saved export with new data, looking at three things: whether the interstate page now gets impressions, whether more people click the homepage, and whether office-move enquiries have arrived."
      ]
    },
    {
      id: "ignore",
      h: "What can you leave off the list?",
      ps: [
        "Plenty of checklists pad themselves with jobs that do nothing. Google says it doesn't use the keywords meta tag, has no ideal word count, and doesn't rank pages on whether headings run in perfect order. A speed score of 100 is pleasant but unnecessary. FAQ schema mostly no longer produces an expanded result on Google, so add questions because they help readers.",
        "Spend the saved hours on check 12 or 17. And put a date in the calendar: a fifteen-minute monthly look at indexing, forms and Search Console, plus the full list every quarter through 2027. If you want the technical half done for you, start with the [free SEO audit](/seo-audit-tool/), or see our [technical SEO](/services/technical-seo/) and [on-page SEO](/services/on-page-seo/) services. New to the subject? Read [what SEO is](/blog/what-is-seo/) first."
      ]
    }
  ],
  faqs: [
    { q: "What should I check first in an SEO audit?", a: "Check whether your important pages are indexed. Use URL Inspection in Google Search Console and look for \"URL is on Google\". A blocked or noindexed page can't benefit from better titles, faster loading or new links, so this five-minute test can save weeks of wasted effort." },
    { q: "How often should I do an SEO check?", a: "Do a quick check monthly and a full one each quarter. The monthly check covers indexing errors, broken forms and sudden drops in Search Console. Run the full list straight after a redesign, a platform move or a change of domain, because that's when serious faults usually appear." },
    { q: "Can I do this checklist without a developer?", a: "Mostly, yes. You can do all the checking yourself and fix titles, text, links, reviews and business details. Ask a developer for indexing blocks, redirects, speed work and firewall rules. Handing over a spreadsheet that names each page and fault makes the job quicker." },
    { q: "Which free SEO tools do I need?", a: "Google Search Console is the essential one, since it shows how Google sees your site. Add PageSpeed Insights for loading, Google Analytics for enquiries and Bing Webmaster Tools for Bing and Copilot. Our own free SEO audit and AI visibility checker need only your website address." },
    { q: "How long until SEO fixes show results?", a: "It varies by fix. Google says changes may register within hours or take several months, and recommends waiting a few weeks before judging. Unblocking a page can work quickly. New pages, reviews and links are slower. Note the date of each change so you can link cause and effect." }
  ],
  sources: [
    { t: "Google Search Central: SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
    { t: "Search Console Help: URL Inspection tool", url: "https://support.google.com/webmasters/answer/9012289" },
    { t: "Google Search Central: Introduction to robots.txt", url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro" },
    { t: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals" },
    { t: "OpenAI: Overview of OpenAI crawlers", url: "https://developers.openai.com/api/docs/bots" }
  ]
};
