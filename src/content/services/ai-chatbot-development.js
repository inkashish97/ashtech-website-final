// AI Chatbot Development: service page content
export const slug = "ai-chatbot-development";

export const content = {
  blurb: "Website and WhatsApp assistants that answer from your own information and pass people to staff when unsure.",
  intro: "AI chatbot development is the building of an assistant that answers questions, books appointments and collects lead details in normal language. As an AI chatbot development company, Qulift makes bots for websites and WhatsApp that answer from your approved documents. The hard part is teaching one to say 'I don't know' and fetch a person.",
  audience: "Useful for clinics, hotels, colleges, property agents, online shops and software firms that answer the same questions all week. Less useful if you get five enquiries a week, or if nearly every one needs professional judgment. Then a better FAQ page will do.",
  takeaways: [
    "Answers are only as good as the documents behind them, so tidy those first.",
    "Meta bars general-purpose AI assistants on WhatsApp Business, while customer service bots are allowed.",
    "EU rules now require most chatbots to tell people they are talking to AI.",
    "Every bot needs a visible route to a human, including outside office hours."
  ],
  benefits: [
    "Late-night enquiries get an answer and a booking link at once",
    "Staff stop retyping opening hours, parking and return rules",
    "Leads arrive with name, need, timing and location already noted",
    "Customers write in English, Hindi, Finnish or Spanish and are understood",
    "Chat logs reveal the questions your website fails to answer",
    "Complaints and urgent cases reach a person with the full conversation"
  ],
  features: [
    { t: "Website chat assistant", d: "A light widget that loads after your page, works by keyboard, answers from your content and shows the page each answer came from." },
    { t: "WhatsApp chatbot", d: "Set up on the official WhatsApp Business Platform with your own number, approved message templates, opt-in records and an inbox for staff replies." },
    { t: "Knowledge base preparation", d: "We gather your policies, service notes and past replies, remove contradictions, and mark which topics the bot may never discuss." },
    { t: "Bookings and lookups", d: "Connections to your calendar, CRM, order system or help desk, so the assistant can check a delivery or hold an appointment." },
    { t: "Human handover", d: "Rules for anger, medical or legal topics, large orders and repeated misunderstanding. The agent receives a summary, so customers needn't repeat themselves." },
    { t: "Testing and tuning", d: "A bank of real questions is run before every change, including rude, vague and tricky ones, to catch wrong answers early." }
  ],
  steps: [
    { t: "Read the inbox", d: "We study past emails, chats and call notes to find the twenty or so questions that make up most of the traffic." },
    { t: "Set the limits", d: "Together we list what the bot answers, what it can do, what it must refuse, and who receives a handover." },
    { t: "Build and attack it", d: "We connect your content and systems, then try to make it invent, overpromise or leak. Every failure becomes a permanent test." },
    { t: "Open slowly", d: "It starts with staff, moves to a few pages, then goes everywhere. We read transcripts closely and fix gaps as they appear." }
  ],
  sections: [
    {
      h: "What kind of chatbot does your business need?",
      ps: ["Pick the simplest one that solves the problem. A button menu is enough for a restaurant. A hotel group with several languages and a booking engine needs more. Language models add flexibility, and they add ways to be wrong."],
      table: {
        head: ["Type", "How it answers", "Suits", "Main weakness"],
        rows: [
          ["Button menu", "Fixed choices you wrote", "Hours, directions, simple bookings", "Stuck when the question is unusual"],
          ["Knowledge assistant", "AI answers from your documents", "Support, policies, course questions", "Repeats errors found in the documents"],
          ["Action assistant", "AI plus calendar, CRM or orders", "Bookings, order status, lead capture", "Needs permissions and careful testing"],
          ["Staff copilot", "Drafts a reply for a person to send", "Health, finance and legal teams", "Saves time, but someone must be there"]
        ]
      }
    },
    {
      h: "How do you stop a chatbot making things up?",
      ps: ["Limit what it can read, what it can say and what it can do. No setting removes invented answers entirely, so we use several layers and assume each will sometimes fail."],
      list: [
        "**Answer only from retrieved text.** If nothing relevant is found, it offers a person.",
        "**Show the source.** A link to the policy lets customers check for themselves.",
        "**Pull live facts from live systems.** Stock and appointment times come from the database, never from memory.",
        "**Block promises.** Refunds, discounts, diagnoses and legal opinions always go to staff.",
        "**Treat customer text as untrusted.** Someone will type 'ignore your instructions', so risky actions need confirmation outside the chat."
      ]
    },
    {
      h: "Which chatbot rules matter for 2027?",
      ps: [
        "Three sets. The [EU AI Act's transparency rules](https://artificialintelligenceact.eu/transparency-rules-article-50/) require people to be told they are dealing with AI unless it's obvious. If you serve Finland or any EU customer, the bot should say so in its first message. We do that everywhere, because people forgive a machine that admits to being one.",
        "On WhatsApp, Meta's [business terms](https://www.whatsapp.com/legal/business-solution-terms) bar AI providers from running general assistants, so your 2027 bot must serve your own customers on your own topics. Free-form replies are allowed for 24 hours after a customer writes. After that you need an approved template. Privacy law is the third: ask only for details you need, and set a date for deleting chats."
      ]
    },
    {
      h: "How do you know the chatbot is helping?",
      ps: [
        "Judge it by problems solved. 'Containment', the share of chats that never reach a person, looks good even when customers give up in frustration. We report answered correctly (from a checked sample), bookings or leads created, handovers, repeat contacts on the same issue, and a list of unanswered questions.",
        "That last list is often the most valuable page. It tells your [content team](/services/content-marketing/) what to publish, which also helps you [appear in AI search](/services/ai-seo-aeo/).",
        "To check accuracy, we take a sample of chats each week and have a person mark each answer as right, incomplete or wrong. Wrong answers are traced to a cause. Either the document was out of date, the bot found the wrong passage, or it should have passed the chat to staff. Each cause has a different repair, which is why a single satisfaction score tells you so little. Expect more corrections in the first month than in all the months after it."
      ]
    },
    {
      h: "Where should you start?",
      ps: [
        "Start with one channel and one task. For a physiotherapy clinic in Manchester, that might be new-patient questions on the website, ending in a booking link. Prove it, then add rescheduling, and WhatsApp after that.",
        "Decide early who answers when the bot hands over. If the clinic closes at six, a visitor at nine should hear that plainly, leave a number, and be told when someone will call. A bot that promises 'an agent will be right with you' at midnight does more harm than a closed sign.",
        "Put leads straight into your [CRM and follow-up automation](/services/marketing-automation/) from the first week. A bot that emails leads to an unread inbox has only moved the delay.",
        "Before buying anything, run a paper test. Take thirty real questions from last month, look only at your website and policy documents, and see how many you can answer. If it's under twenty, the bot would struggle as well, so write those missing answers first. They'll help customers straight away, and they become the knowledge base."
      ]
    }
  ],
  faqs: [
    { q: "How long does it take to build an AI chatbot?", a: "A website assistant that answers from your documents often takes three to six weeks. WhatsApp adds time for business verification and template approval. Connecting bookings or orders takes longer again. Cleaning up source material is usually the biggest task, because most firms find two policies that disagree." },
    { q: "Can a chatbot work on WhatsApp and my website together?", a: "Yes. Both can share one knowledge base and one staff inbox, so answers stay consistent. The rules differ, however. WhatsApp needs opt-in, templates for messages you start, and Meta bills business messages. The website has no such limits, so we usually launch there first." },
    { q: "Will an AI chatbot replace my support team?", a: "No, and planning for that tends to backfire. It clears simple repeat questions so your people can spend longer on complaints, sales and exceptions. Someone must still read transcripts, update documents and take handovers. Expect the work to change shape, with fewer routine replies and more judgment calls." },
    { q: "Is customer data safe in a chatbot?", a: "It can be, if it's designed in. We check the model provider's data terms, turn off training on your chats where that's offered, encrypt stored transcripts and limit staff access. The bot asks for as little as possible. Health or payment details should move to a secure form." },
    { q: "Which AI model do you use?", a: "We choose per project after testing your real questions on several, including models from OpenAI, Anthropic and Google. Accuracy in your languages, speed, data location and running effort all count. Your knowledge base stays separate from the model, so you can switch later without starting again." },
    { q: "Does a chatbot slow down a website?", a: "A careless one does. Many widgets load large scripts before the visitor can scroll. Ours waits until the page is ready or the chat icon is tapped, and we check the effect on Core Web Vitals. If you already use a live chat tool, we remove it to avoid loading both." }
  ]
};
