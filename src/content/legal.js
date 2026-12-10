/* Legal pages. These are good-faith templates written for an agency serving the USA, UK, Canada,
   Australia, Singapore, Finland (EU) and India. They must be reviewed by Qulift Technologies (and
   ideally a lawyer) before being relied on — especially the legal entity, address and retention periods. */

export const LEGAL_UPDATED = "10 December 2026";
const CONTACT = "hello@qulift.com";

export const LEGAL_PAGES = {
  "privacy-policy": {
    title: "Privacy Policy",
    lead: "How Qulift Technologies collects, uses and protects personal information when you visit qulift.com or contact us.",
    sections: [
      { h: "Who we are", ps: [
        `Qulift Technologies ("Qulift", "we", "us") is a digital marketing and web development agency. We are the controller of the personal information described in this policy. Questions about privacy can be sent to ${CONTACT}.`,
      ] },
      { h: "Information we collect", list: [
        "Information you give us: your name, company, email address, phone number, country, the service you are interested in, your budget range and any project details you send through our forms, chat assistant, email or WhatsApp.",
        "Newsletter sign-ups: your email address.",
        "Usage information: pages viewed, referring website, approximate location (country/city derived from IP address), device and browser type, collected through Google Tag Manager and Google Analytics — only with your consent where the law requires it.",
        "Information from the free SEO Audit Tool: the URL or HTML you choose to audit. Pasted HTML is processed in your browser and is not sent to us.",
      ] },
      { h: "How we use your information", list: [
        "To reply to enquiries, prepare proposals and deliver the services you ask for (contract / steps before a contract).",
        "To send our newsletter when you have subscribed (consent — you can unsubscribe at any time).",
        "To understand how our website is used and improve it (consent, where required; otherwise legitimate interests).",
        "To keep our website secure and meet legal, tax and accounting obligations (legal obligation / legitimate interests).",
      ] },
      { h: "Cookies and analytics", ps: [
        "We use essential storage to remember preferences such as dark mode and your cookie choice, and — with your consent where required — analytics and advertising cookies set through Google Tag Manager. Visitors in the EU/EEA, UK and Switzerland see analytics and advertising cookies switched off until they opt in. See our Cookie Policy for details and to change your choice.",
      ] },
      { h: "Who we share information with", ps: [
        "We do not sell personal information. We share it only with service providers that help us run our business — website hosting and security, including the Turnstile spam check on our enquiry form and the hosted AI in our SEO audit tool (Cloudflare), analytics (Google), sending enquiry emails and confirmations (Resend), email and productivity tools — under contracts that require them to protect it, and where the law requires (for example, to tax authorities or in response to a valid legal request).",
      ] },
      { h: "International transfers", ps: [
        "Our team and providers may process information outside your country, including in India, the United States and the European Union. Where data protection law requires, we rely on appropriate safeguards such as the European Commission's Standard Contractual Clauses and the UK International Data Transfer Addendum.",
      ] },
      { h: "How long we keep information", ps: [
        "Enquiries that do not become projects are kept for up to 24 months, then deleted. Client records are kept for as long as needed to provide the services and to meet legal and accounting requirements. Analytics data is kept for 14 months.",
      ] },
      { h: "Your rights", ps: [
        `Depending on where you live, you may have the right to access, correct, delete or receive a copy of your personal information, to object to or restrict certain processing, and to withdraw consent at any time. To make a request, email ${CONTACT}. We will respond within the time required by law (usually one month).`,
      ], list: [
        "EU/EEA (including Finland) and UK: rights under the GDPR and UK GDPR. You can complain to your local supervisory authority — in Finland, the Office of the Data Protection Ombudsman; in the UK, the Information Commissioner's Office (ICO).",
        "USA (including California): we do not sell or share personal information for cross-context behavioural advertising without consent. You may request access to or deletion of your information.",
        "Canada: rights under PIPEDA and applicable provincial laws.",
        "Australia: rights under the Privacy Act 1988 and the Australian Privacy Principles; you may complain to the OAIC.",
        "Singapore: rights under the Personal Data Protection Act 2012 (PDPA).",
        "India: rights under the Digital Personal Data Protection Act, 2023.",
      ] },
      { h: "Security", ps: [
        "We use HTTPS across the site, access controls and reputable providers to protect information. No method of transmission or storage is completely secure, but we work to protect your information and will notify you and regulators of a breach where the law requires.",
      ] },
      { h: "Children", ps: [
        "Our services are for businesses. We do not knowingly collect information from children under 16.",
      ] },
      { h: "Changes and contact", ps: [
        `We may update this policy; the date at the top shows the latest version. Contact us at ${CONTACT} with any questions.`,
      ] },
    ],
  },

  terms: {
    title: "Terms of Use",
    lead: "The terms that apply when you use qulift.com and the free tools on it.",
    sections: [
      { h: "About these terms", ps: [
        "By using qulift.com you agree to these terms. Client projects are governed by a separate signed proposal or service agreement, which takes precedence over these terms.",
      ] },
      { h: "Using the website", list: [
        "Use the site lawfully and do not attempt to disrupt it, gain unauthorised access, or scrape it at a volume that affects other users.",
        "Do not submit false information or other people's personal data through our forms without their permission.",
      ] },
      { h: "Free SEO Audit Tool", ps: [
        "The SEO Audit Tool is provided free and \"as is\". Its scores and recommendations are automated guidance, not a guarantee of rankings, traffic or revenue. Only audit websites you own or have permission to analyse.",
      ] },
      { h: "Content and intellectual property", ps: [
        "The text, design, logos and graphics on this site belong to Qulift Technologies or its licensors. You may share links and short quotes with attribution. Client names, logos and work are shown with permission and remain the property of those clients.",
      ] },
      { h: "No guarantees", ps: [
        "Information on this site is general and may change. Marketing results depend on many factors outside our control, so examples and case studies describe past outcomes and are not promises of future results.",
      ] },
      { h: "Liability", ps: [
        "To the extent permitted by law, Qulift Technologies is not liable for indirect or consequential loss arising from use of this website. Nothing in these terms limits rights you have under consumer protection laws that cannot be excluded, including the Australian Consumer Law and UK consumer law.",
      ] },
      { h: "Links to other websites", ps: [
        "We link to client websites, social networks and other resources. We are not responsible for their content or privacy practices.",
      ] },
      { h: "Changes and contact", ps: [
        `We may update these terms; the date at the top shows the latest version. Questions: ${CONTACT}.`,
      ] },
    ],
  },

  "cookie-policy": {
    title: "Cookie Policy",
    lead: "Which cookies and similar technologies qulift.com uses, why, and how to change your choice.",
    sections: [
      { h: "What cookies are", ps: [
        "Cookies and similar technologies (such as local storage) are small pieces of data stored by your browser. Some are essential for the site to work; others help us understand how the site is used.",
      ] },
      { h: "Cookies we use", table: {
        head: ["Category", "Purpose", "Examples", "Default"],
        rows: [
          ["Essential", "Remember your cookie choice and display preferences (e.g. dark mode). No tracking.", "qulift-consent, theme (local storage)", "Always on"],
          ["Analytics", "Measure visits and page performance so we can improve the site.", "Google Analytics via Google Tag Manager (_ga, _ga_*)", "Off in EU/EEA, UK, Switzerland until you opt in; on elsewhere unless you opt out"],
          ["Advertising", "Measure the results of our ads and, where allowed, show relevant ads.", "Google Ads / Google Tag Manager tags", "Same as analytics"],
        ],
      } },
      { h: "Google Consent Mode", ps: [
        "We use Google Consent Mode v2. When you decline, Google tags do not store analytics or advertising cookies; they may send cookieless pings that cannot identify you, which Google uses for aggregated modelling.",
      ] },
      { h: "Changing your choice", ps: [
        "Use the \"Cookie settings\" link in the footer at any time to accept or reject analytics and advertising cookies. You can also delete cookies in your browser settings.",
      ] },
      { h: "Contact", ps: [`Questions about cookies: ${CONTACT}.`] },
    ],
  },
};
