// Email Marketing: service page content
export const slug = "email-marketing";

export const content = {
  blurb: "Klaviyo flows and newsletters that reach the inbox and bring past customers back to buy again.",
  intro: "Email marketing is sending useful messages and offers to people who agreed to hear from you, so they buy, return or refer. An email marketing agency handles strategy, design, automation and deliverability. Qulift treats the inbox as the first hurdle. The best-written campaign earns nothing from the spam folder, so we check your sending setup before writing a subject line.",
  audience: "Works well for online stores with repeat purchases, clinics, restaurants, course sellers, charities and B2B firms with long decisions. You need a list that opted in. We don't send to bought lists, and a brand with a few dozen contacts should grow that number first.",
  takeaways: [
    "Automated flows usually earn more per message than campaigns, so build them first.",
    "Gmail wants spam complaints below 0.1% and warns senders never to reach 0.3%.",
    "Open rates are unreliable because some apps load images without a reader. Trust clicks and orders.",
    "Removing people who never engage helps your mail reach everyone else."
  ],
  benefits: [
    "Abandoned carts recovered while the shopper still wants the item",
    "First-time buyers guided toward a sensible second purchase",
    "Messages that land in the inbox, with authentication set up properly",
    "Newsletters people read because they learn something each time",
    "Less dependence on discounts, since timing does the selling",
    "A contact list you own, whatever social platforms decide"
  ],
  features: [
    { t: "Klaviyo setup", d: "Account, store connection, consent settings, a preference page and tidy segments. We also work in Mailchimp, HubSpot, ActiveCampaign and Brevo." },
    { t: "Email automation flows", d: "Welcome, browse, cart, post-purchase, replenishment and win-back sequences written for your products, with rules so nobody gets two at once." },
    { t: "Newsletter management", d: "A calendar agreed a month ahead, then copy, design, testing and sending. You approve each issue from a preview on your phone." },
    { t: "Deliverability repair", d: "SPF, DKIM and DMARC records, a branded sending domain, list cleaning, and a gradual return to volume if your reputation has suffered." },
    { t: "List growth", d: "Sign-up forms with a reason to join, such as a fit guide or early access, timed so they don't cover the product." },
    { t: "Customer segmentation", d: "Groups based on what people bought, viewed and how recently, so loyal customers aren't sent a discount meant for first orders." }
  ],
  steps: [
    { t: "Inbox check", d: "We review your authentication, complaint rates, list sources and past sends, then send test messages to accounts at each main inbox provider." },
    { t: "Core flows", d: "Welcome, cart and post-purchase are written, designed and switched on first, because they run every day without a calendar." },
    { t: "Campaign rhythm", d: "A steady schedule mixes teaching, stories and offers. We find the frequency your list tolerates by watching clicks and unsubscribes." },
    { t: "Test and prune", d: "We test offers, timing and layout one at a time, retire weak emails, and remove sleeping contacts once every quarter." }
  ],
  sections: [
    {
      h: "Which email flows should you set up first?",
      ps: ["Begin with the welcome series and the abandoned cart, then follow the customer forward. A skincare shop in Sydney with those two and a timely refill reminder has the core of a program. Service firms can swap cart for quote."],
      table: {
        head: ["Flow", "Sent when", "What it should say", "Judge it by"],
        rows: [
          ["Welcome", "Someone joins the list", "Who you are, best sellers, how to choose", "First orders"],
          ["Cart or quote", "They leave without finishing", "What's waiting, delivery terms, common doubts", "Recovered orders"],
          ["Post-purchase", "Order ships or job ends", "How to use it, care tips, review request", "Reviews, repeat rate"],
          ["Refill or rebook", "Typical usage period passes", "A simple reminder with one button", "Second orders"],
          ["Win-back", "Longer gap than normal", "What's new, or a polite goodbye", "Returns and clean-ups"]
        ]
      }
    },
    {
      h: "Why do your emails go to spam?",
      ps: ["Mailbox providers decide mostly on identity and behavior, and only a little on words like 'free'. If your messages are missing the inbox, work through these in order. Google's [sender rules](https://support.google.com/a/answer/81126) explain the requirements in full."],
      list: [
        "**Missing authentication.** Everyone needs SPF or DKIM. Anyone sending over 5,000 messages a day to Gmail needs both, plus DMARC.",
        "**Hard-to-find unsubscribe.** Bulk marketing mail must allow one-click opt-out. A trapped reader presses 'spam' instead.",
        "**Old or bought contacts.** Dead addresses and strangers are the fastest way to lose a reputation.",
        "**Sudden volume.** Going silent for a year, then mailing everyone for Black Friday, looks like a hijacked account."
      ]
    },
    {
      h: "What should an email program focus on in 2027?",
      ps: [
        "Focus on being clear in the first two lines. Inboxes increasingly sort, summarize and group messages before a person sees them, so a message built as one large image gives those systems nothing to read. For 2027, use live text, a descriptive subject, and one purpose per email.",
        "Collect preferences directly too. Ask about skin type, pet age or project date at sign-up, then use the answer in the next message. Customers tell you more than tracking does, and they notice when you listen. Keep a dated consent record as well. Rules differ across the US, Canada, the UK, the EU and Australia, so we default to clear opt-in everywhere.",
        "Finally, write for the reply. An email that asks one real question, such as which of two designs to stock, gets answers you can use and tells mailbox providers that people want to hear from you. It also works as market research, from customers who already pay."
      ]
    },
    {
      h: "How is email marketing measured?",
      ps: [
        "We report revenue per recipient, click rate, placed orders, unsubscribes, complaints and list growth. Platform revenue figures can be generous, since Klaviyo may credit an email for a sale that was already coming. Where the list is large enough, we keep a small group that receives nothing and compare what they buy.",
        "Judge campaigns and flows separately. A campaign is a single event, so compare it with earlier sends to the same segment. A flow runs all the time, so check it by quarter and look at each message in turn. In a typical cart series the first reminder does most of the work. If the third email brings complaints and no orders, delete it. Shorter sequences are easier to maintain, and your readers will never miss what you removed.",
        "For B2B, replies and booked calls matter most, and long sales cycles call for [CRM automation](/services/marketing-automation/) alongside the newsletter."
      ]
    },
    {
      h: "How often should you email your customers?",
      ps: [
        "Weekly suits many stores, and monthly suits many service firms, but your own numbers should decide. Falling clicks with rising unsubscribes mean too often or too dull. Let people choose fewer emails instead of none.",
        "What you send matters more. A bakery can write about what is in season. An accountant can warn about a deadline. If you struggle for ideas, our [content marketing](/services/content-marketing/) team turns one article into several issues, and [Shopify](/services/shopify-development/) data suggests the rest.",
        "Seasonal businesses need a different rhythm. A ski school or a tax adviser should send a short note once a month through the quiet season, then build up gradually as demand returns. That keeps addresses fresh and avoids the sudden burst that makes inbox providers suspicious at the worst possible time."
      ]
    }
  ],
  faqs: [
    { q: "Is Klaviyo better than Mailchimp?", a: "For an online store, usually yes, because Klaviyo uses order and browsing data in flows and segments. Mailchimp is easier for a simple newsletter from a café, charity or consultant. B2B firms may be happier in HubSpot. We suggest staying put unless a missing feature is holding you back." },
    { q: "How long does it take to set up email automation?", a: "Three core flows often take three to four weeks, including copy, design and testing. A damaged sending reputation adds time, since volume must be rebuilt slowly with your most active readers first. Moving platforms adds a little more. Cart emails are normally live before anything else." },
    { q: "Can I email people who bought from me before?", a: "Often, but it depends on the country. Some laws allow messages about similar products if people were offered an opt-out when they bought. Others want clear permission. Check where your customers live, record the basis, and always include an unsubscribe link. We can't give legal advice." },
    { q: "Should I send plain or designed emails?", a: "Use designed emails for products people need to see, and plain ones for advice, founders' notes and B2B follow-up. Many good programs mix both. Whatever the style, use real text, keep one main button, check dark mode, and make sure it reads well with images switched off." },
    { q: "Do you offer SMS marketing too?", a: "Yes, as a companion to email where you have separate consent. Text messages suit delivery news, appointment reminders and short sales. They irritate people when used like a newsletter. We set quiet hours, cap the frequency, and stop a text if the email already produced the order." },
    { q: "Will we keep our list if we leave?", a: "Yes. Contacts, templates, flows and results live in your own Klaviyo or Mailchimp account. We work as invited users. When we finish, remove our access and the flows continue running. We also hand over a map of every flow with its trigger and purpose." }
  ]
};
