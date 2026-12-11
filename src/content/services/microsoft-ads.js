// Microsoft Ads: service page content
export const slug = "microsoft-ads";

export const content = {
  blurb: "Bing, Edge and Copilot ads set up properly, so you reach the searchers your Google campaigns miss.",
  intro: "Microsoft Ads management is running paid search and display ads across Bing, Microsoft Edge, Copilot, MSN, Outlook and partner sites such as Yahoo and DuckDuckGo. You may still know it as Bing Ads. Fewer advertisers compete there, so clicks often cost less. Many reach people on work computers, where Edge is the default browser.",
  audience: "Best for businesses with Google Ads that already make money, and for B2B, finance, insurance, travel, legal and higher-value home services. If you are starting from zero, set up [Google Ads](/services/google-ads-management/) first, unless your buyers sit at corporate desktops all day.",
  takeaways: [
    "Importing Google campaigns takes minutes; checking what the import broke takes an afternoon.",
    "Microsoft lets you adjust search bids using LinkedIn company, industry and job data.",
    "Bing volume is smaller, so treat it as extra profit and avoid splitting campaigns too thin.",
    "Search partner sites vary in quality and deserve their own report from week one."
  ],
  benefits: [
    "Reach searchers on Bing, Yahoo, DuckDuckGo and Edge that Google never shows you",
    "Often cheaper clicks on the keywords competitors fight over elsewhere",
    "Higher bids for the industries and seniorities that actually buy from you",
    "Ads eligible to appear beside Copilot answers as that use grows",
    "Less risk from relying on one search platform for every lead",
    "Reuse proven Google ads, so setup needs less writing from your team"
  ],
  features: [
    { t: "Clean Google import", d: "We import selected campaigns only, pause the rest, then correct bids, locations, schedules, negatives and tracking templates that rarely carry over as intended." },
    { t: "UET and consent setup", d: "Microsoft's UET tag installed and tested for forms, calls and purchases, with consent signals passed correctly for visitors in the UK and Europe." },
    { t: "LinkedIn profile bidding", d: "Bid adjustments by company, industry, job function and seniority, so a search from a hospital administrator can be worth more to you." },
    { t: "Network quality control", d: "We separate Bing from syndicated partner traffic, review publisher domains, and exclude sites that send clicks without calls or orders." },
    { t: "Shopping and store feeds", d: "Microsoft Merchant Center connected to your store, with rejected products fixed, feed schedules set and campaigns grouped by category or margin." },
    { t: "Audience and Performance Max", d: "Native image ads across MSN, Outlook and Edge, plus Performance Max, tested only after Search has proved which customers convert." }
  ],
  steps: [
    { t: "Size the opportunity", d: "We use Microsoft's keyword planner and your current analytics to estimate Bing demand, so you know whether the extra work is worthwhile." },
    { t: "Import and repair", d: "Your best Google campaigns come across first. We fix settings line by line and confirm that a test enquiry registers." },
    { t: "Add what Google lacks", d: "LinkedIn profile adjustments, device splits and partner exclusions go on once early data shows who is clicking and buying." },
    { t: "Balance the two", d: "Each month we compare cost per customer on both platforms and move spend toward whichever one brought the next customer cheaper." }
  ],
  sections: [
    {
      h: "Do you need Microsoft Ads if you already use Google?",
      ps: [
        "Probably yes, if Google is profitable and you have squeezed the obvious gains from it. Bing users are additional people, many with a work laptop where nobody changed the default search engine. Think of an office manager in Toronto looking for a cleaning contractor between meetings.",
        "Probably no, if your audience is mostly teenagers on phones, if your service covers one small town, or if your Google tracking is broken. Copying a broken account gives you two of them. Check your website analytics for existing Bing visits first. If they convert well without ads, that is a strong hint.",
        "A simple trial settles it. Bring across your two or three best Search campaigns, run them until they have had a fair number of clicks, then compare cost per customer against the same campaigns on Google."
      ]
    },
    {
      h: "How is Bing advertising different from Google Ads?",
      ps: ["The screens look alike, which is why people assume the strategy is identical. These differences matter most in daily management.",
        "The practical effect is that tactics need adjusting. Small ad groups that work on Google may starve on Bing, so we often combine them. Keywords you dropped as too expensive can be worth another try."],
      table: {
        head: ["Topic", "Google Ads", "Microsoft Ads"],
        rows: [
          ["Search volume", "Very large, mostly mobile", "Smaller, with a strong desktop share"],
          ["Competition", "Crowded in most trades", "Usually lighter, so clicks often cost less"],
          ["Job and company data", "Not available from LinkedIn", "LinkedIn profile targeting built in"],
          ["Partner sites", "Simple on or off switch", "Domains can be reviewed and excluded"],
          ["AI answers", "AI Overviews and AI Mode", "Copilot and Bing"],
          ["Speed of learning", "Faster with more data", "Slower, so judge over longer periods"]
        ]
      }
    },
    {
      h: "What an imported campaign usually gets wrong",
      ps: ["Automatic imports save typing, then hide problems. Consider a Vancouver accountant whose imported campaign looks healthy. It spends daily and shows clicks, yet the phone is quiet. Reports reveal most clicks came from partner sites, and the conversion goal was never created. Both faults were invisible until someone looked.",
        "Run through this list after every import, including scheduled ones:"],
      list: [
        "Scheduled sync switched on, so a Google edit overwrites your Bing fixes",
        "Targets copied from Google, which are too strict for the smaller volume",
        "Locations that reach people interested in your city, as well as people in it",
        "Audience Network delivery you did not ask for, mixed into search results",
        "Call numbers and sitelinks missing or pointing to retired pages",
        "Auto-apply recommendations changing ads without your approval"
      ]
    },
    {
      h: "What should you test on Microsoft Ads in 2027?",
      ps: [
        "Put LinkedIn seniority first on the 2027 test list. Microsoft's [August product update](https://about.ads.microsoft.com/en/blog/post/august-2026/ai-max-for-search-and-other-product-news-for-august-2026) says job seniority is generally available for Search and Audience ads. A payroll provider can raise bids for directors while still showing to everyone else.",
        "The same update opened AI Max for Search, which widens matching and adapts ad text. Try it on one non-brand campaign and read the search terms closely. Copilot is worth preparing for as well: ads there draw on your normal campaigns, so strong assets and accurate pages matter. To see whether AI assistants can read your pages at all, run our [AI visibility checker](/ai-visibility-checker/).",
        "Do not test all of this together. Give each change its own start date and a clear pass mark, such as cost per qualified lead."
      ]
    },
    {
      h: "How we report on Microsoft Ads",
      ps: [
        "We report Microsoft Ads as added profit: customers gained, cost per customer and how that compares with Google for the same service. Because volume is smaller, we look at rolling periods of several weeks. Five leads one week and two the next is usually noise.",
        "Partner traffic, brand searches and Performance Max each get a separate line, since a blended average can hide a bad corner. We also cross-check platform numbers against [GA4 and your CRM](/services/analytics-tracking/), so one customer is never claimed by two ad platforms.",
        "You also see what we stopped. Excluded domains, blocked searches and paused keywords go into the monthly report in plain words, because cutting waste is most of the job on a smaller network."
      ]
    }
  ],
  faqs: [
    { q: "Is Bing Ads the same as Microsoft Ads?", a: "Yes. Bing Ads was renamed Microsoft Advertising, often shortened to Microsoft Ads. The name changed because ads now appear well beyond Bing, including Edge, MSN, Outlook, Copilot and partner search engines. If you have an old Bing Ads login, it should open the same account." },
    { q: "Can I just copy my Google Ads campaigns to Microsoft?", a: "You can, using the built-in import, and it is a sensible start. Do not leave it untouched. Bids, locations, networks, tracking and sync settings need checking, because the two platforms handle them differently. Import your few best campaigns first, rather than every experiment you have ever run." },
    { q: "Are Microsoft Ads clicks really cheaper?", a: "Often, because fewer advertisers bid on the same searches. It varies by country and industry, and a cheap click is only good if it converts. We compare cost per customer, with partner sites reported separately, so a low click price cannot disguise poor traffic." },
    { q: "Do ads show up in Microsoft Copilot?", a: "Yes, ads can appear with Copilot answers in markets where Microsoft offers them. You do not buy a separate Copilot campaign. Eligible Search, Shopping, Performance Max and other campaigns can serve there. Nobody can promise a particular placement, so treat it as an extra rather than the plan." },
    { q: "What is LinkedIn profile targeting in Microsoft Ads?", a: "It lets you use LinkedIn details, such as company, industry, job function and seniority, when someone searches on Bing. On Search campaigns it works as a bid adjustment: everyone can still see the ad, but you bid more for the people you most want. Check availability in your country." },
    { q: "How long before we know whether it works?", a: "Most accounts need a couple of months for a fair reading, because Bing produces fewer clicks than Google. Tracking and search term problems show up much sooner. If a campaign has spent the equivalent of several customers on Google and produced none, we stop and look for the cause." }
  ]
};
