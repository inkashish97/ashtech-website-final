// Generative Engine Optimization: service page content
export const slug = "generative-engine-optimization";

export const content = {
  blurb: "Find out what ChatGPT, Gemini and Perplexity say about your brand, then earn more mentions and citations.",
  intro: "Generative engine optimization (GEO) is the work of getting your brand mentioned, described correctly and cited by AI tools such as ChatGPT, Gemini and Perplexity. These tools often name only a few companies. If a buyer asks for a shortlist and yours is missing, you may never learn that you were considered.",
  audience: "Strongest for firms people research before choosing: software, agencies, professional services, clinics, specialist manufacturers and premium products. Brands with some reviews and press have more to build on. A brand-new company with no customers or coverage should earn those first, since AI tools need something to read.",
  takeaways: [
    "AI tools give different answers to the same question, so one screenshot proves nothing.",
    "Blocking OAI-SearchBot keeps your pages out of ChatGPT search answers.",
    "What other sites say about you often matters more than your own claims.",
    "Nobody can guarantee a citation or pay for a place in the organic answer.",
  ],
  benefits: [
    "A record of which AI tools name you, and for which questions",
    "Wrong facts about your company traced to the page that caused them",
    "Search crawlers let in, without opening the door to training bots",
    "Presence on the review and comparison pages AI tools already cite",
    "Visitors from ChatGPT and Perplexity counted as their own source",
    "A fair comparison of your brand with the rivals AI recommends",
  ],
  features: [
    { t: "AI brand visibility audit", d: "We run a fixed set of buyer prompts several times in each tool and log mentions, citations, rivals, tone and errors." },
    { t: "Citation source mapping", d: "We list the pages each answer cites, so you know which directories, reviews and articles are shaping recommendations in your category." },
    { t: "Crawler access review", d: "We check robots.txt, firewall and CDN rules for AI search bots, then confirm in server logs that they get through." },
    { t: "Brand fact consistency", d: "We align your name, services, locations, leadership and product facts across your site, profiles and listings so machines stop guessing." },
    { t: "Comparison content", d: "We publish fair alternatives, use-case and who-it-is-for pages that answer shortlist questions with details an assistant can attribute to you." },
    { t: "Third-party reputation work", d: "We pursue genuine reviews, expert quotes, trade coverage and accurate listings on the sources AI tools repeatedly lean on." },
  ],
  steps: [
    { t: "Write the prompts", d: "We agree on questions a real buyer would ask, such as best payroll software for Finnish startups, across research, comparison and brand checks." },
    { t: "Record the baseline", d: "We repeat each prompt in clean sessions and save the answers, sources and competitors before changing anything." },
    { t: "Close the gaps", d: "We fix access, correct facts, build missing pages and approach the outside sources that rivals appear on and you do not." },
    { t: "Run it again", d: "We repeat the same prompts monthly and show the trend, including the ones where you lost ground." },
  ],
  sections: [
    { h: "How do ChatGPT and Perplexity choose which brands to mention?", ps: [
      "They combine what the model learned in training with pages found through live search, then write an answer that fits the question. The exact recipe is not public. In practice, brands that are described clearly and consistently across several trusted sources give the model more to work with.",
      "Picture a Toronto buyer asking for a CRM suited to small law firms. The assistant may read two comparison articles, a review site and a vendor page. If your site calls the product a relationship platform and no outside page connects you with law firms, you are unlikely to make the list. Saying plainly who you serve is half the job.",
      "Try it now. Ask an assistant for the best provider of your service, in your city, for your type of customer, then open every source it cites. Those pages are your real target list, and they are often places your marketing has never looked.",
    ] },
    { h: "Which AI crawlers should you allow?", ps: [
      "Allow the search crawlers if you want to be cited, and make a separate decision about training. [OpenAI](https://developers.openai.com/api/docs/bots) and [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) document theirs, and changes can take around a day to register.",
      "A robots file is only a request, and a firewall can overrule it without telling you. After any hosting move, ask for a log showing that the search bots received a normal page and not a challenge screen.",
    ], table: { head: ["AI tool", "Crawler or control", "What it does"], rows: [
      ["ChatGPT search", "OAI-SearchBot", "Lets your pages appear in ChatGPT's search answers"],
      ["ChatGPT training", "GPTBot", "May use content for training; controlled separately"],
      ["Perplexity", "PerplexityBot", "Lists and links your pages; not used for model training"],
      ["Gemini app", "Google-Extended", "Controls training and grounding; no effect on Google Search"],
      ["Google AI Mode", "Googlebot plus Search Console setting", "Uses the Search index; see [AEO](/services/ai-seo-aeo/)"],
    ] } },
    { h: "What gets a brand cited, and what is a waste of time?", ps: [
      "Being specific, checkable and present elsewhere helps. Tricks mostly do not, and Google's spam policies now cover its AI responses too. Documentation is the most underrated asset here. Help pages, specification sheets and plain policy pages answer exact questions, which is what an assistant goes looking for. Software firms that hide theirs behind a login give up that advantage.",
      "This is what we would do, and what we would leave alone:",
    ], list: [
      "**Do** publish original material: test results, process details, documentation, your own survey.",
      "**Do** say who you are wrong for. Honest limits make a comparison believable and easy to quote.",
      "**Do** keep review profiles and company listings current on sites your category uses.",
      "**Skip** lists that rank your own company first with no method shown.",
      "**Skip** fake forum posts, paid mentions dressed as opinion, and hidden text aimed at bots.",
      "**Skip** llms.txt as a priority. Google says it is not needed for Search.",
    ] },
    { h: "GEO strategy for 2027", ps: [
      "Plan 2027 around the questions that end in a shortlist. Start with ten prompts, fix wrong facts, then spend most of the effort on outside proof, because your own website is only one voice. Include the assistant your customers use at work, often Microsoft Copilot, as well as ChatGPT.",
      "Expect change. Models, sources and interfaces are updated often, so build assets that hold value anyway: genuine reviews, respected coverage and useful documentation also help your [link building](/services/off-page-seo/) and ordinary search. If AI tools shifted tomorrow, that work would still count.",
      "Choose prompts by value. Ten questions that precede a purchase are worth more than two hundred curiosities, and they are far cheaper to check every month.",
    ] },
    { h: "How do you measure GEO and choose an agency?", ps: [
      "Measure it as a rate across repeated prompts. We track how often you are mentioned, how often your site is cited, whether the description is accurate, and how you compare with named rivals. Because answers vary by person and session, we report trends and ranges and never a single rank.",
      "Then we look for business effect. Some AI referrals appear in analytics under sources such as chatgpt.com, and many do not, since people often read a recommendation and search for the name later. Watching branded searches and asking new customers how they heard of you fills the gap. You can start with the free [AI visibility checker](/ai-visibility-checker/).",
      "Pick a GEO agency that shows its prompts, admits uncertainty and can fix your website. Ask how many times each prompt is run, whether clean sessions are used, and what happens when an answer is wrong. Walk away from guaranteed placement. Our guide on [how to appear in ChatGPT](/blog/appear-in-chatgpt/) lists steps to try yourself before 2027 begins.",
    ] },
  ],
  faqs: [
    { q: "How do I get my business mentioned by ChatGPT?", a: "Let OAI-SearchBot read your site, describe plainly what you do and who for, and earn mentions on reviews, directories and articles ChatGPT can find. Then test realistic buyer questions several times. You cannot submit a business for guaranteed inclusion, but unclear positioning and missing third-party proof are problems you can fix." },
    { q: "Is GEO different from SEO?", a: "Yes, though they share foundations. SEO aims to rank your pages in a list of links. GEO aims to have an AI name and describe your brand inside its answer. Good pages help both, but GEO puts more weight on reputation elsewhere, factual consistency and how AI tools describe your category." },
    { q: "Why does ChatGPT recommend my competitors and not me?", a: "Usually because more sources connect them with that need. Look at the pages cited in the answer. Competitors may appear in comparison articles or review sites where you are absent, or their website may state the use case more clearly. Blocked crawlers are another cause worth ruling out early." },
    { q: "What can I do if AI gives wrong information about my company?", a: "Find the source first. Old directory listings, outdated pages and confusion with a similarly named firm are common causes. Correct your own site, update the outside pages, and publish a clear facts page. Use the tool's feedback option too. Search-based answers may update soon; trained knowledge changes slowly." },
    { q: "Will blocking GPTBot remove me from ChatGPT?", a: "No. GPTBot relates to training, while OAI-SearchBot determines whether your pages can appear in ChatGPT search answers. You can block the first and allow the second in robots.txt. Check your firewall too, because a security rule may stop both regardless of what robots.txt says." },
    { q: "How long does generative engine optimization take?", a: "Access fixes can take effect within days, and corrected facts on your site may show up once pages are read again. Building the reviews, coverage and comparisons that change recommendations usually takes months. Results also move on their own as models change, so we look at trends over a quarter." },
  ],
};
