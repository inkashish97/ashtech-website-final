// UI/UX Design: service page content
export const slug = "ui-ux-design";

export const content = {
  blurb: "Screens people understand on the first try, tested with real users before a developer writes any code.",
  intro: "UI/UX design is the work of planning how a website or app behaves (UX) and how each screen looks and responds (UI) so people can finish what they came to do. As a UI/UX design agency, Qulift tests layouts as clickable prototypes first. Moving a button in Figma takes minutes. Moving it after launch takes a release.",
  audience: "A good fit for software firms with sign-ups that stall, service businesses with forms people abandon, and founders who need product design before hiring developers. If you need a simple five-page site on a proven layout, our [website design and development](/services/website-design-development/) service will suit you better.",
  takeaways: [
    "Five short user sessions usually expose the biggest problems in a checkout, form or onboarding flow.",
    "Every screen needs empty, loading, error and success states, and most design files leave them out.",
    "Accessibility is cheaper to design in than to repair, and several of our markets regulate it.",
    "You keep the Figma source files, component library and research notes when the project ends."
  ],
  benefits: [
    "Fewer people quitting halfway through a quote form, booking or sign-up",
    "Fewer support messages that begin with 'where do I find the'",
    "Faster development, because states and edge cases are drawn before coding starts",
    "Screens that work for keyboard, screen reader and one-handed phone users",
    "One set of buttons, forms and spacing rules your team can reuse",
    "Design arguments settled by watching customers instead of by seniority"
  ],
  features: [
    { t: "UX audit", d: "We walk your main tasks on a phone and a laptop, check analytics for exits, and give you a ranked list of problems with a screenshot and proposed fix for each." },
    { t: "User interviews and testing", d: "Short recorded sessions with people who resemble your buyers. We set a task, stay quiet and note where they hesitate, backtrack or give up." },
    { t: "Flows and wireframes", d: "Grey-box layouts for each step of a task, so you can agree what belongs on a screen before anyone debates color or photography." },
    { t: "Clickable prototypes", d: "A Figma prototype that behaves like the finished product on a real phone. Sales teams and investors can try it, and so can test participants." },
    { t: "Interface design", d: "Finished screens for mobile and desktop with type, color, icons and micro-interactions, checked for contrast, tap size and visible keyboard focus." },
    { t: "Design system and handoff", d: "Named components, spacing tokens and written behavior notes. Our own developers or yours can build from the file without guessing." }
  ],
  steps: [
    { t: "Watch", d: "We review recordings, analytics and support tickets, then speak with a few customers to learn which task fails and at which step." },
    { t: "Sketch", d: "Two or three different structures for the failing task, shown as wireframes. You choose a direction while changes are still quick." },
    { t: "Prototype and test", d: "The chosen flow becomes a clickable prototype. We test it, fix what confused people, and repeat until the task goes smoothly." },
    { t: "Finish and hand over", d: "We design every state, document the components, and stay available to developers so the built version matches the approved one." }
  ],
  sections: [
    {
      h: "What is the difference between UI and UX?",
      ps: [
        "**UX is whether the task works. UI is whether the screen is clear while you do it.** Take a dental clinic in Leeds. Deciding that new patients should see appointment times before typing their address is UX. Making the next free slot the most visible thing on the screen is UI.",
        "Problems on either side look alike in your reports, because both show up as people leaving. The fixes differ. A fresh coat of color will not rescue a form that asks for insurance details too early, and a perfect flow still fails if the labels are pale grey on white. That is why a UX audit comes before any redesign.",
        "A useful first test needs no agency. Hand your phone to someone outside the company, name one task, and say nothing for three minutes. Write down the first place they pause. If two people stall at the same spot, you have found where to start, and you can describe the problem to any designer in one sentence."
      ]
    },
    {
      h: "When does a website or app need a UX audit?",
      ps: ["You need one when people reach the right page and then don't act. These are the patterns we look for first, and what tends to be behind them."],
      table: {
        head: ["What you notice", "Likely cause", "Design fix to test"],
        rows: [
          ["Forms started, not finished", "Too many fields, or errors shown only after submitting", "Cut fields, validate inline, save progress"],
          ["Trial users never return", "First screen is empty with no obvious action", "Sample data and one guided first task"],
          ["Mobile converts far below desktop", "Key button under the fold or too small to tap", "Sticky action, larger targets, shorter page"],
          ["Same question in every sales call", "Answer exists but sits three clicks deep", "Move it beside the decision it affects"],
          ["Staff avoid the new internal tool", "Screens follow the database, not the job", "Rebuild around the daily task list"]
        ]
      }
    },
    {
      h: "How should interfaces change for 2027?",
      ps: [
        "Design for three shifts. Visitors increasingly arrive deep in a site from an AI answer, so every page must explain who you are without help from the homepage. Products are adding AI features, which need visible sources, an undo, and a way to reach a person. And accessibility has legal weight: the European Accessibility Act now applies to many consumer services, which matters if you sell into Finland or anywhere else in the EU.",
        "For 2027 projects we design to [WCAG 2.2 level AA](https://www.w3.org/TR/WCAG22/). In practice that means:"
      ],
      list: [
        "Visible focus outlines that sticky headers never cover",
        "Tap targets of at least 24 by 24 CSS pixels, and larger for primary actions",
        "A button alternative to anything that requires dragging",
        "Logins that work with password managers and don't rely on memory puzzles"
      ]
    },
    {
      h: "How do you measure whether a design works?",
      ps: [
        "We measure whether people finish the task, how long it takes, and where they go wrong. Before design starts we record today's numbers: form completion rate, sign-up to first useful action, and error frequency. After launch we compare the same figures over a similar period.",
        "Small sites rarely have the traffic for a conclusive A/B test, so we lean on repeat user sessions there. Busier sites can move on to [conversion rate optimization](/services/conversion-rate-optimization/). Both depend on clean events, so we check your [analytics tracking](/services/analytics-tracking/) first.",
        "As an example, a legal firm in Vancouver might have a seven-field enquiry form. If half the starters leave at the 'case details' box, the test is a shorter prompt, an optional upload and a line explaining who will read it. One change, one number to watch, and a result the partners can understand without a design degree."
      ]
    },
    {
      h: "How do you choose a UI/UX design agency?",
      ps: [
        "Ask to see the messy middle of a project: the rejected wireframes, the test notes, the error states. A portfolio of hero screens tells you about taste and little else. Our work for [Sky Riders Transport](/case-studies/sky-riders-transport/) is an example of one decision driving a layout. The quote request was the main action, so the site was arranged around it on mobile.",
        "Then ask who builds it. Designs handed to a separate team often lose their details. At Qulift, designers and [React developers](/services/react-development/) share one project."
      ]
    }
  ],
  faqs: [
    { q: "How long does a UI/UX design project take?", a: "A focused audit often takes a couple of weeks, while designing a full web app usually takes a few months. Scope is mostly the number of distinct tasks, since ten screens serving one flow are simpler than five unrelated ones. We break larger projects into flows so developers can start on the first while we design the next." },
    { q: "Do I need UX research if I already know my customers?", a: "Yes, though it can be brief. Owners know what customers say on calls and seldom see what they do alone on a phone. A handful of sessions checks your assumptions cheaply. If you already have call notes, tickets or recordings, we start there and test only the open questions." },
    { q: "Can you redesign an app without rebuilding it?", a: "Often, yes. If the code uses components, much of the interface can be restyled and rearranged while the back end stays put. We look at the codebase during the audit and separate changes into styling, layout and logic, so you can see which ones are light and which need real engineering." },
    { q: "Will a redesign hurt my SEO?", a: "It can if URLs, headings or page copy change without a plan. We list the pages that earn search traffic before designing, keep their content and addresses wherever possible, and map redirects for the rest. Ask for that list from any agency before approving a redesign." },
    { q: "Which tools do you design in?", a: "Figma for wireframes, prototypes and the component library. It runs in a browser, so you can comment without installing anything. Files live in a workspace you control, or we transfer them to yours at the end. Your developers can inspect sizes, colors and spacing from the same file." },
    { q: "Do you work with an existing development team?", a: "Yes. We join your planning calls, use your component names, and supply specifications in the form your developers prefer. During the build we review each screen against the design and log differences. If your team is short on front-end time, ours can write those components too." }
  ]
};
