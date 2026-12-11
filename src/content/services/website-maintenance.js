// Website Maintenance: service page content
export const slug = "website-maintenance";

export const content = {
  blurb: "Updates, backups, form tests and fixes done on a schedule, so problems reach us before they reach customers.",
  intro: "Website maintenance is the regular work that keeps a live site secure, fast and correct: software updates, backups, form tests, monitoring and small edits. Website maintenance services exist because sites fail quietly. A contact form can stop sending email on a Tuesday, and the first sign is often a slow month with no explanation.",
  audience: "For businesses with a working site and nobody whose job it is to look after it. WordPress maintenance and WooCommerce upkeep are the usual requests, along with Shopify and custom sites. If yours is beyond repair, a [rebuild](/services/website-design-development/) is the more honest purchase.",
  takeaways: [
    "A backup you have never restored is a hope, so schedule a practice restore.",
    "Out-of-date plugins are the most common way into a WordPress site.",
    "Test your contact form with a real message at least once every month.",
    "SSL certificates are getting shorter lives, so manual renewal is becoming a risk."
  ],
  benefits: [
    "Enquiry forms are proven to deliver, with a message sent and received",
    "Updates tried on a copy first, so visitors never see the breakage",
    "A clean restore point exists if something goes badly wrong",
    "Small edits get done without hunting for a freelancer",
    "Speed stays near launch level instead of slipping every quarter",
    "One contact who already knows your site and its history"
  ],
  features: [
    { t: "Software updates", d: "Core, theme, plugin, PHP and package updates applied on staging, compared visually with the live site, and then released with a note of what changed." },
    { t: "Backups and restores", d: "Copies stored away from your host at a frequency that fits your trade, plus a scheduled rehearsal where we rebuild the site from one." },
    { t: "Uptime and security watch", d: "Automatic alerts for downtime, malware, expiring certificates and odd logins, along with two-factor sign-in and a clear-out of former users." },
    { t: "Form and checkout tests", d: "We submit your forms, place test orders and confirm the emails land. These checks matter most and get skipped most." },
    { t: "Content edits", d: "New staff photos, holiday hours, service changes and simple pages, requested by email and published after a quick check on mobile." },
    { t: "Monthly health report", d: "A plain page listing updates made, problems found, speed and broken links, with what we suggest doing next and why." }
  ],
  steps: [
    { t: "Health check", d: "We record versions, plugins, users, speed, backups and errors, and take a full copy before anyone touches the live site." },
    { t: "Catch up", d: "Overdue updates, unsafe plugins and missing protections are dealt with first, in careful batches so that any fault can be traced." },
    { t: "Routine", d: "Your site joins a fixed calendar of weekly, monthly and quarterly tasks. Critical security patches don't wait for their turn." },
    { t: "Review", d: "Every quarter we look at what keeps breaking and recommend removing, replacing or leaving it, so the workload shrinks over time." }
  ],
  sections: [
    {
      h: "What does website maintenance include, and how often?",
      ps: ["It covers checks that run constantly, tasks done weekly or monthly, and a deeper review a few times a year. Use this schedule to see what your present support plan skips, or to do it yourself."],
      table: {
        head: ["How often", "Task", "What goes wrong without it"],
        rows: [
          ["Constantly", "Uptime and certificate alerts", "Customers tell you the site is down"],
          ["Daily", "Off-site backup (hourly for busy shops)", "Lost orders after a crash"],
          ["Weekly", "Plugin, theme and core updates", "Known holes left open to bots"],
          ["Monthly", "Test forms, calls, checkout, broken links", "Leads vanish without an error"],
          ["Quarterly", "Speed check, user clean-up, restore drill", "Slow pages and forgotten admins"],
          ["Yearly", "Domain, licenses, policies, full content read", "Expired domain, wrong opening hours"]
        ]
      }
    },
    {
      h: "What needs attention in 2027?",
      ps: [
        "Certificates come first. Under a rule agreed by browsers and certificate issuers, the longest a public SSL certificate may last drops to [100 days from March 15, 2027](https://www.ssl.com/article/preparing-for-45-day-ssl-tls-certificates/), and shorter terms follow. Hosts that renew automatically will cope. If someone on your team uploads a certificate by hand, automate it before spring.",
        "Next, confirm your PHP version with your host. Old releases stop getting fixes, and an update on your host's timetable is more stressful than one on yours. Finally, look at bot traffic. AI crawlers now visit small sites often, and a badly tuned firewall may block the useful ones or let a noisy one slow your shop.",
        "Put these three checks in the calendar for January, along with a look at who still has admin access. People leave, contractors finish, and their logins remain. Removing five forgotten accounts takes ten minutes and closes five doors."
      ]
    },
    {
      h: "Can you maintain a website yourself?",
      ps: ["Yes, if it's small, you enjoy it, and you know how to undo a bad update. Many owners manage the weekly tasks and hand over the rest. It's worth paying for help when any of these apply."],
      list: [
        "You take orders or bookings online, so an hour down loses sales",
        "You store personal data, such as patient enquiries or job applications",
        "The site has custom code that updates could break",
        "Your developer has disappeared and you don't hold the passwords",
        "You meant to update it in spring, and haven't"
      ]
    },
    {
      h: "What should you do if your site has been hacked?",
      ps: [
        "Change the hosting password, tell your host, and don't delete anything yet. The files show how the intruder got in, and restoring a backup without closing that hole invites a repeat. We take a copy, find the entry point, clean or restore, reset all logins, and ask Google for a review if it shows a warning.",
        "If customer data may have been exposed, you may have a legal duty to report it quickly. In the UK and EU, that can mean within 72 hours of becoming aware, so contact a lawyer the same day.",
        "Once the site is clean, spend an hour on the dull question of how it happened. Most entry points repeat: an old plugin, a reused password, or a leftover copy of the site in a forgotten folder. Write the answer down, fix that class of problem everywhere, and turn on two-factor sign-in for each remaining user."
      ]
    },
    {
      h: "How do you measure a maintenance plan?",
      ps: [
        "Look at four things: uptime, days between a security fix being released and applied, successful form tests, and how quickly edits get done. A good month is boring, and the report should still prove work happened. Versions before and after are proof. 'Site monitored' isn't.",
        "Keep an eye on Core Web Vitals too, since slowdowns creep in with each new script. You can run our [free site audit](/seo-audit-tool/) between reports. When it shows a deeper fault, such as blocked pages or redirect chains, that passes to [technical SEO](/services/technical-seo/). If the fault sits in an aging theme, our [WordPress developers](/services/wordpress-development/) step in.",
        "A sensible target is fewer incidents each quarter. If the same plugin needs rescuing three times in a year, replacing it takes fewer hours than nursing it. A support plan that never suggests removing anything is treating symptoms. Ask your current provider for the last three reports, and look for a finding they raised before you did. If there isn't one, nobody is really looking."
      ]
    }
  ],
  faqs: [
    { q: "What happens if I don't maintain my website?", a: "Usually nothing, until something sudden. Outdated software becomes easy for automated attacks to enter, forms stop delivering after a mail change, and pages slow down as scripts pile up. Repairs after a breach take far more effort than routine updates, and you may lose rankings or customer trust meanwhile." },
    { q: "How often should a WordPress site be updated?", a: "Check weekly and apply security fixes as soon as they've been tested. Minor WordPress releases can update themselves. Major versions and large plugins should be tried on a copy first, because that's where conflicts appear. Busy WooCommerce stores need extra care around payment plugins and sale periods." },
    { q: "Does Shopify need website maintenance?", a: "Yes, though less of it. Shopify looks after servers and security. Apps, theme code, broken links, seasonal banners, product data and tracking still drift. A short check every month, plus a test order on a phone, catches most problems before they affect sales." },
    { q: "Will you maintain a site you didn't build?", a: "Yes, after a health check. We need to know what's there before taking responsibility for it. If the site relies on abandoned plugins or pirated themes, we replace those during the catch-up stage. Occasionally we decline because the code can't be updated safely, and we explain the options." },
    { q: "How quickly do you fix problems?", a: "We reply within one business day, and a site that is down or leaking data moves ahead of routine edits. Automatic alerts often show us an outage before you notice. Repair time depends on the cause: a failed plugin is often quick, while a hosting fault may need your provider." },
    { q: "Can I cancel my support plan?", a: "Yes. The first three months are a set commitment for larger catch-up work, and after that plans run month to month. Your site, backups and licenses stay with you. When you leave we hand over logins, a list of scheduled tasks and the change log." }
  ]
};
