// Analytics and Tracking: service page content
export const slug = "analytics-tracking";

export const content = {
  blurb: "GA4, Tag Manager and conversion tracking you can trust, so you know which marketing brings real leads.",
  intro: "Analytics and conversion tracking record which visits become calls, forms, bookings and sales, and where those visitors came from. Our GA4 setup services cover Google Analytics, Google Tag Manager, ad platform tags and consent. Ad systems bid toward whatever you count. If yours counts a page view as a lead, you are paying it to find more page views.",
  audience: "Essential for anyone buying ads, and useful for every business that has changed website, agency or cookie banner recently. If you get a handful of enquiries from one source, a call log and a spreadsheet may be plenty for now.",
  takeaways: [
    "Standard GA4 keeps detailed data for at most 14 months, so check your setting today.",
    "GA4 now groups visits from ChatGPT and similar tools into an AI Assistant channel.",
    "Visits from Google's AI Overviews and AI Mode are not counted in that channel.",
    "GA4, Google Ads and your CRM will never match exactly, because each counts differently."
  ],
  benefits: [
    "Know which campaign, page and keyword produced each enquiry",
    "Ad bidding trained on real leads instead of button clicks",
    "Phone calls and WhatsApp taps counted along with forms",
    "Duplicate and phantom conversions found, explained and removed",
    "Cookie choices respected, with tags that wait for permission",
    "A monthly report a busy owner can read in five minutes"
  ],
  features: [
    { t: "Tracking audit", d: "We test every form, button and purchase, then list what fires twice, never fires, or fires for the wrong thing, with screenshots." },
    { t: "GA4 setup", d: "Property settings, data retention, internal traffic filters, cross-domain links, key events and channel groups arranged around what your business sells." },
    { t: "Google Tag Manager setup", d: "One tidy container with named tags, a tested data layer and version notes, replacing scripts pasted into the site over the years." },
    { t: "Ad conversion tracking", d: "Google Ads, Meta, LinkedIn and Microsoft conversions, including enhanced conversions and Conversions API, with duplicates removed and primary actions chosen." },
    { t: "Consent and privacy", d: "A cookie banner connected to Consent Mode, so tags obey each visitor's choice in the EU, UK and other regions." },
    { t: "Reports and lead quality", d: "A Looker Studio dashboard plus won and lost results sent back from your CRM, so ads learn which leads paid." }
  ],
  steps: [
    { t: "Decide what counts", d: "You name the actions worth money, such as a booked call. We write them in a one-page measurement plan before touching tags." },
    { t: "Test the truth", d: "We submit forms and place calls ourselves, then compare analytics with your inbox and CRM to see what's missing or invented." },
    { t: "Rebuild", d: "Tags, events and consent are set up in a test version, checked in debug mode on several devices, and then published together." },
    { t: "Verify and teach", d: "We recheck numbers after a couple of weeks, hand over the plan, and show your team the few reports that matter." }
  ],
  sections: [
    {
      h: "Why are your conversion numbers wrong?",
      ps: ["Most errors come from one of five faults, and each leaves a recognizable trace. Compare one ordinary week in GA4 with the enquiries you actually received. If the difference is large, find your symptom here."],
      table: {
        head: ["What you see", "Likely cause", "Fix"],
        rows: [
          ["Twice as many sales as orders", "Tag on the site and in Tag Manager", "Keep one, add a transaction ID"],
          ["Leads fell after a new cookie banner", "Consent signals not connected", "Link the banner to Consent Mode"],
          ["Your payment provider is a top source", "Checkout returns as a new visit", "Add it to unwanted referrals"],
          ["Lots of 'direct' traffic", "Emails and PDFs without tags", "Use consistent UTM links"],
          ["Many conversions, few real leads", "Clicks or page views counted", "Count the successful submission only"]
        ]
      }
    },
    {
      h: "What should you track on a business website?",
      ps: ["Track the few actions that lead to money, and ignore the rest. Forty events on a ten-page site make reports harder to read. A dental practice in Leeds needs about five."],
      list: [
        "**Completed forms**, fired after the server accepts them",
        "**Phone calls**, from the website and from ads, with a minimum length",
        "**Bookings or purchases**, with value and currency",
        "**WhatsApp and email taps**, as a lesser signal",
        "**Qualified lead and sale**, sent back from the CRM weeks later"
      ]
    },
    {
      h: "What should you fix in your tracking for 2027?",
      ps: [
        "Fix AI visibility, consent and history. First, look at the AI Assistant channel in GA4. [Google's definition](https://support.google.com/analytics/answer/9756891) covers tools such as ChatGPT, Gemini and Copilot but leaves out AI Overviews and AI Mode, and visits without a referrer are missed too. Treat the figure as a minimum, and add a 'how did you hear about us?' field.",
        "Second, check that your banner passes choices to Google through [Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode), particularly if you advertise in the EU or UK. Third, set retention to the longest option, or export to BigQuery, so that 2027 can be compared with this year.",
        "While you're there, check who has access. Former agencies and staff often still hold admin rights to Analytics and Tag Manager, and anyone with publishing rights in Tag Manager can put code on your website. Remove old users, and keep two trusted owners."
      ]
    },
    {
      h: "Do you need server-side tracking?",
      ps: [
        "You need it if ads are a serious source of sales and you want steadier data and more control over what each vendor receives. Server-side tracking sends events to a server you control, which forwards them to Google or Meta. It can also lighten the page.",
        "It doesn't let you ignore consent, and it can't repair a badly defined conversion. A small local firm usually gains more from enhanced conversions and call tracking. Get the browser setup right, then decide.",
        "A fair test is to look at your last hundred orders or leads in the CRM and count how many appear in your ad platform. If nearly all do, server-side work will change little. If a large share is missing, and those visitors had agreed to tracking, a server container is worth considering. It also needs an owner, since it runs on cloud hosting that someone must update."
      ]
    },
    {
      h: "How do you know your tracking is accurate?",
      ps: [
        "Reconcile it against something real. Each month we compare GA4 leads with the CRM or inbox, and online revenue with the shop system. We write down the gap and investigate when it changes. Perfect agreement is impossible once visitors can refuse cookies. A steady, explained difference is what you want.",
        "Keep a change log beside the report. Note the date of every new page, campaign, banner and plugin. When leads fall on a Thursday, the log will often show a Wednesday update, and you can check that first. Without it, teams spend weeks blaming Google. A shared document with three columns is enough: date, what changed, and who did it. New staff can read a year of history in minutes, and your agency can't hide an awkward dip behind vague talk of seasonality.",
        "Accurate numbers then improve everything that depends on them, from [Google Ads](/services/google-ads-management/) bidding to [conversion tests](/services/conversion-rate-optimization/). At salon brand [Mandalin Collective Beauty](/case-studies/mandalin-collective-beauty/), monthly reporting was tied to bookings. That is the standard to ask of any agency, including us."
      ]
    }
  ],
  faqs: [
    { q: "How long does it take to set up GA4?", a: "A standard GA4 and Tag Manager setup for a service business often takes one to two weeks, including testing. Online stores, several domains or CRM links take longer. Access causes most delays, so find out who owns your Google account, website login and ad accounts before starting." },
    { q: "What is the difference between a key event and a conversion?", a: "In GA4, a key event is any action you mark as important to the business. A conversion is the version used in Google Ads for reporting and bidding, and can be created from a key event. Both start from the same action, yet the totals can differ because of attribution settings." },
    { q: "Why don't GA4 and Google Ads numbers match?", a: "They answer different questions. Google Ads credits conversions to its own clicks, often on the date of the click. GA4 spreads credit across channels, usually on the date it happened. Time zones, consent and modeling add more difference. Look for a stable gap and investigate sudden changes." },
    { q: "Do I need a cookie banner for Google Analytics?", a: "If you have visitors in the EU or UK, generally yes, because analytics cookies usually need permission first. Other places vary. The banner must actually control the tags, and many only decorate the page. We handle the technical setup, and your lawyer should confirm what applies to you." },
    { q: "Can you track phone calls from my website?", a: "Yes. Google Ads can show a forwarding number to ad visitors, and a call tracking service can cover other channels. We count calls over a sensible minimum length, so wrong numbers don't qualify. Your public listings keep your real number, which protects your local search consistency." },
    { q: "Will I own my analytics account?", a: "Yes. GA4, Tag Manager, Search Console and dashboards are created under your Google account, and we join as users. If a past agency holds yours, we first ask them to transfer it. If they won't, we build a new property, though older history can't be moved over." }
  ]
};
