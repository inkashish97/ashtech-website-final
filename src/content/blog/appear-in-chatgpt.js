// Blog post: How to appear in ChatGPT
export const post = {
  slug: "appear-in-chatgpt",
  tag: "AI SEO",
  title: "How to appear in ChatGPT answers in 2027",
  date: "Dec 11, 2026",
  modified: "2026-12-11",
  mins: 8,
  author: "Qulift Editorial Team",
  grad: "linear-gradient(135deg,#F5A524,#7A3CFF)",
  excerpt: "How to get your business mentioned in ChatGPT: let the right crawler in, publish pages worth citing, fix wrong facts, and track what happens.",
  answer: "To appear in ChatGPT, let OpenAI's search crawler, OAI-SearchBot, reach your site, publish pages that answer buyer questions clearly, and keep facts about your business consistent across the web. Earn real reviews and mentions, since ChatGPT can draw on other sites too. Nobody can guarantee a place, so test monthly and correct what is wrong.",
  takeaways: [
    "OAI-SearchBot controls ChatGPT search visibility. GPTBot is for training, and you can block one without the other.",
    "Changes to robots.txt for ChatGPT search take about a day to register, according to OpenAI.",
    "A firewall can block the crawler even when robots.txt allows it.",
    "Specific pages on who you suit, where you work and how you work get cited more easily than slogans.",
    "Answers vary, so run the same questions several times and watch the pattern."
  ],
  sections: [
    {
      id: "how-chatgpt-finds",
      h: "How does ChatGPT find and choose businesses?",
      ps: [
        "To appear in ChatGPT, it helps to know that it has two sources of knowledge. One is **training**: what the model absorbed from text in the past. That can be out of date, and you can't edit it. The other is **search**: when a question needs current or local information, ChatGPT can look at live web pages and link to them.",
        "Nearly everything you can do concerns the second. Ask \"What is an escrow account?\" and it may reply from training with no links. Ask \"Which firms in Austin handle escrow for small landlords?\" and it has a reason to search. Your opportunity is in questions with a place, a date, a comparison or a supplier in them.",
        "OpenAI doesn't publish a ranking formula. Anyone who claims to know the exact recipe is guessing, so this guide sticks to what's documented, plus what is sensible for human readers anyway."
      ]
    },
    {
      id: "crawlers",
      h: "Which crawlers should you allow?",
      ps: [
        "Many sites block AI bots without knowing it, because a security plugin or hosting company did it for them. Here is what each OpenAI visitor does, alongside its nearest equivalents elsewhere."
      ],
      table: {
        head: ["Crawler", "What it's for", "If you block it"],
        rows: [
          ["OAI-SearchBot", "Showing sites in ChatGPT search", "You won't be shown in ChatGPT search answers, though a plain navigation link may still appear"],
          ["GPTBot", "Training OpenAI's models", "Your pages shouldn't be used for training; search isn't affected"],
          ["ChatGPT-User", "Opening a page when a user asks for it", "Robots.txt rules may not apply, because a person started the visit"],
          ["PerplexityBot", "Perplexity's search results", "You're less likely to be surfaced in Perplexity"],
          ["Claude-SearchBot", "Improving search results for Claude users", "You may be less visible in Claude's search answers"]
        ]
      },
      tip: "If you want visibility but not training, allow OAI-SearchBot and disallow GPTBot. OpenAI treats the two settings independently."
    },
    {
      id: "check-access",
      h: "How do you check that ChatGPT can read your site?",
      ps: [
        "Do these in order. The first failure you hit is your answer."
      ],
      ordered: true,
      list: [
        "Open yoursite.com/robots.txt in a browser. Look for \"Disallow: /\" under OAI-SearchBot or under the star that covers all bots.",
        "Ask your host or developer whether the firewall or content delivery network blocks AI bots. OpenAI publishes the addresses its crawlers use, so they can be allowed.",
        "Right-click an important page, choose \"View page source\" and search for a sentence from it. If the sentence is missing, your content depends on a script, and some crawlers may not see it.",
        "Check that the page has no noindex tag and sits in your sitemap.",
        "Run the [AI visibility checker](/ai-visibility-checker/), which tests several of these points for you.",
        "Submit your sitemap in Google Search Console and Bing Webmaster Tools, which helps general discovery."
      ]
    },
    {
      id: "pages-worth-citing",
      h: "What content does ChatGPT cite?",
      ps: [
        "Think about what the assistant is trying to do. A person asks for a recommendation with conditions attached: near me, open Sunday, good with nervous children, works with small companies. The assistant needs a page that states those conditions. Most business sites don't. They say \"tailored solutions\" and leave the machine, and the customer, guessing.",
        "Four kinds of page do this job well:"
      ],
      list: [
        "**A \"who we're for\" page or section.** Say who you suit and who you don't. \"We work with landlords who own one to ten properties\" is usable.",
        "**Honest comparisons.** Repair or replace, agency or employee, your method against the alternative, including when the alternative wins.",
        "**Complete service pages.** Area, hours, process, waiting times, what's included and who does the work.",
        "**Answers to awkward questions.** What goes wrong, who shouldn't buy, what happens if you cancel."
      ],
      tip: "Put your service, place and customer type in one plain sentence near the top of the homepage: \"Harbour Dental is a dental practice in Leeds for families and nervous adults.\" It's the sentence you would like quoted."
    },
    {
      id: "reputation",
      h: "Why do other websites matter so much?",
      ps: [
        "An assistant asked for the best of something has good reason not to rely on your own claim. It may look at review sites, local lists, trade associations, news and forum threads. If you're absent from all of them, your own site is the only witness, and it's biased.",
        "Search your service and city yourself and note which lists and directories come up. Those are candidates for what an assistant will read. Make sure you're in the ones that accept businesses like yours, with correct details. Ask customers for honest reviews where they naturally leave them. Offer a local journalist or trade body something useful, such as data from your own jobs or a clear opinion on a new rule.",
        "Don't buy mentions or post fake praise on forums. It breaks most platforms' rules, and once found it becomes the thing people read about you."
      ]
    },
    {
      id: "worked-example",
      h: "A worked example: an accountant in Manchester",
      ps: [
        "Suppose a small accountancy firm asks ChatGPT, \"Can you recommend an accountant in Manchester for freelance designers?\" It isn't mentioned, although a third of its clients are designers.",
        "It finds three causes. The firewall challenges all bots. The site says \"we serve businesses of every size\". And the firm's main directory profile still shows an old address.",
        "So it allows OAI-SearchBot, builds a page called \"Accountants for freelance designers\", and fixes the directory. The page covers equipment claims, irregular income, the records designers forget to keep, and a checklist written by the partner who handles those clients. Several designer clients leave reviews in their own words.",
        "Two months on, the firm asks the same question ten times. Say it appears in some of those replies and not in others. That's normal. The page also ranks in Google for the same phrase, so the work pays for itself even if ChatGPT changes its mind."
      ]
    },
    {
      id: "wrong-facts",
      h: "What if ChatGPT says something wrong about you?",
      ps: [
        "Find the source. Ask the assistant where it got the detail and open each link. Often it's an old directory listing, a page you forgot, or another business with a similar name. Correct it there, then state the right fact in plain text on your own site, with a date.",
        "If there's no source, the error probably came from training. You can't edit that directly, but a clear, findable page gives search something better to use. You can also report a bad reply inside ChatGPT using its feedback option."
      ]
    },
    {
      id: "measure",
      h: "How do you track visibility in ChatGPT?",
      ps: [
        "Keep a small log. Choose ten buyer questions, ask each three times in a fresh chat on the first Monday of the month, and note mentions, accuracy, links and rivals. Turn off memory or use a temporary chat, so your own history doesn't flatter the result.",
        "In Google Analytics, look at sessions where the source is chatgpt.com, and whether those visitors enquire. Expect undercounting, since plenty of people read a name and search for it later. A \"How did you hear about us?\" field helps fill the gap. Our [generative engine optimization](/services/generative-engine-optimization/) team uses this kind of log as its starting point."
      ]
    },
    {
      id: "plan-for-2027",
      h: "What should you plan for in 2027?",
      ps: [
        "Budget time for upkeep in 2027, because a page that was right in spring can be wrong by autumn. Review your main pages, crawler rules and listings every quarter. Remember that ads now exist in ChatGPT too, with a separate crawler checking landing pages, so be clear in your reports about which mentions were earned and which were bought.",
        "Keep some proportion as well. For most local firms, Google Search and Maps remain the first place to get right, so treat ChatGPT as an extra door to the same shop. [SEO vs AEO vs GEO](/blog/seo-vs-aeo-vs-geo/) helps you split the effort, and the [website SEO checklist](/blog/website-seo-checklist/) covers the groundwork."
      ]
    }
  ],
  faqs: [
    { q: "Can I pay to appear in ChatGPT?", a: "You can't pay to be recommended in ordinary answers. OpenAI does run ads in ChatGPT, and those are a separate paid placement. Any agency selling guaranteed organic mentions is promising something it doesn't control. Spend on making your site readable and your reputation stronger, which also helps in Google." },
    { q: "How long does it take to show up in ChatGPT?", a: "OpenAI says robots.txt changes take about 24 hours to affect ChatGPT search. Being chosen for an answer takes longer, as new pages need to be discovered and other sites need to back you up. Allow two to three months before judging, and compare several tries at each question." },
    { q: "Should I block GPTBot?", a: "That's a business decision about training data. Blocking GPTBot tells OpenAI not to use your pages to train its models, and doesn't remove you from ChatGPT search, which uses OAI-SearchBot. Publishers selling content often block it. Most service businesses have little to lose by leaving it open." },
    { q: "Why does ChatGPT recommend my competitor and not me?", a: "Usually because more clear information about them exists. They may have a page that matches the question, more reviews, or places on lists the assistant read. Open the links under the answer, see what they cover that you don't, and fill the gap with something better and true." },
    { q: "Does ranking on Google help me appear in ChatGPT?", a: "It often helps indirectly. The same qualities, such as crawlable pages, clear answers and respected mentions, serve both. They're still separate systems, so a first place on Google doesn't carry over. Check the OAI-SearchBot rule as well, since a site open to Google may be closed to OpenAI." }
  ],
  sources: [
    { t: "OpenAI: Overview of OpenAI crawlers", url: "https://developers.openai.com/api/docs/bots" },
    { t: "Perplexity: Perplexity crawlers", url: "https://docs.perplexity.ai/guides/bots" },
    { t: "Anthropic: Web crawling and how site owners can block it", url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" }
  ]
};
