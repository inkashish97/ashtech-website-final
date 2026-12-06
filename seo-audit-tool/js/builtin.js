/* Built-in suggestions: instant, rule-based answers for the AI Assistant tasks, used when no
   Ollama model is connected. Everything is derived from the audit; unknown facts become [placeholders]. */
(function (S) {
  'use strict';

  /* Page text is shown through the safe Markdown renderer; strip characters that would turn into formatting. */
  function t(s) { return S.clean(s).replace(/[*`|#]/g, ''); }
  function cap(s) { return String(s || '').replace(/(^|[\s-])(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); }); }
  function fit(s, max) {
    s = S.clean(s);
    if (s.length <= max) return s;
    var cut = s.slice(0, max + 1), sp = cut.lastIndexOf(' ');
    return (sp > max * 0.6 ? cut.slice(0, sp) : s.slice(0, max)).replace(/[\s,;:–—|-]+$/, '');
  }
  function sentencesOf(s) { return S.clean(s).split(/(?<=[.!?])\s+/).filter(function (x) { return x.length > 20; }); }

  function brandOf(c) {
    if (c.og['og:site_name']) return t(c.og['og:site_name']);
    var org = c.findSchema(function (x) { return /Organization|LocalBusiness|Store|Restaurant|Service$/.test(x); })[0];
    if (org && typeof org.name === 'string') return t(org.name);
    var parts = c.title.split(/\s[|–—-]\s/);
    if (parts.length > 1) return t(parts[parts.length - 1]);
    var u = S.absUrl(c.urlForChecks);
    return u ? S.hostKey(u.hostname) : '[Your brand]';
  }
  function info(report) {
    var c = report.ctx, u = S.absUrl(c.urlForChecks);
    var kw = c.focus.term || (c.h1s[0] ? c.h1s[0].text.toLowerCase() : 'your service');
    var second = c.kw.bi.map(function (k) { return k.term; }).filter(function (k) { return k !== kw && kw.indexOf(k) === -1; })[0] || '';
    return {
      c: c, u: u, kw: t(kw), KW: cap(t(kw)), second: t(second), brand: brandOf(c),
      h1: c.h1s[0] ? t(c.h1s[0].text) : '', title: t(c.title), desc: t(c.desc),
      origin: u ? u.origin : 'https://[your-domain]', url: u ? u.href : 'https://[your-domain]/[page]'
    };
  }
  function firstSentence(x) { return t(x || '').split(/(?<=\w\w[.!?])\s/)[0]; }
  function fixOf(a) { return firstSentence(a.check.fix); }
  var NOTE = '*Built-in suggestion, generated instantly from the audit without an AI model. Connect Ollama for AI-written, page-specific answers.*';

  var T = {};

  T.summary = function (r) {
    var i = info(r), acts = r.actions, L = [];
    var verdict = r.overall >= 85 ? 'in great shape; only fine-tuning is left' : r.overall >= 70 ? 'in good shape, with a few fixes that would lift rankings' : r.overall >= 50 ? 'held back by several fixable issues' : 'missing many basics that search engines and AI assistants rely on';
    L.push('## Verdict');
    L.push('This page scores **' + r.overall + '/100** and is ' + verdict + '. The audit found ' + S.plural(r.counts.crit || 0, 'critical issue') + ' and ' + S.plural(r.counts.warn || 0, 'warning') + '.');
    var mods = r.modules.filter(function (m) { return m.applicable !== false && m.score !== null; }).sort(function (a, b) { return a.score - b.score; });
    if (mods.length) L.push('Weakest areas: ' + mods.slice(0, 3).map(function (m) { return '**' + m.name + '** (' + m.score + ')'; }).join(', ') + '.');
    L.push('', '## The 5 fixes that matter most');
    if (!acts.length) L.push('No scored issues left. Keep the content fresh and earn links from relevant sites.');
    acts.slice(0, 5).forEach(function (a, n) {
      L.push((n + 1) + '. **' + a.check.title + '** (' + a.module.name + ', about +' + a.gain.toFixed(1) + ' points): ' + t(a.check.msg) + (fixOf(a) ? ' Fix: ' + fixOf(a) : ''));
    });
    var QUICK = /^(title|desc|h1|canonical|lang|viewport|charset|favicon|og-|tw-|alt|robots-meta)/;
    var quick = acts.slice(5).filter(function (a) { return QUICK.test(a.check.id); }).slice(0, 3);
    if (quick.length) {
      L.push('', '## Quick wins (under 15 minutes)');
      quick.forEach(function (a) { L.push('- **' + a.check.title + '**: ' + (fixOf(a) || t(a.check.msg))); });
    }
    L.push('', NOTE);
    return L.join('\n');
  };

  T.meta = function (r) {
    var i = info(r), L = [];
    var b = ' | ' + i.brand;
    var h1ok = i.h1 && !/welcome|home/i.test(i.h1) && i.h1.toLowerCase() !== i.brand.toLowerCase();
    var titles = [
      i.KW + b,
      i.KW + ' Services You Can Trust' + b,
      h1ok && i.h1.toLowerCase() !== i.kw ? fit(i.h1, 60 - b.length) + b : 'Affordable ' + i.KW + ' – Free Quote' + b
    ].map(function (x) { return x.length > 60 ? fit(x.replace(b, ''), 60) : x; });
    var lead = sentencesOf(i.desc || i.c.firstParagraph)[0] || '';
    function pad(x) {
      var extra = [' Get a free quote today.', ' Call or message us now.', ' Trusted by local customers.'], n = 0;
      while (x.length < 120 && n < extra.length) { if (x.indexOf(extra[n].trim()) === -1) x += extra[n]; n++; }
      return fit(x, 155);
    }
    var descs = [
      pad('Looking for ' + i.kw + '? ' + i.brand + ' offers fast, reliable help with clear pricing. See how it works and get in touch today.'),
      pad(lead && lead.length > 40 ? lead : cap(i.kw) + ' from ' + i.brand + ', done properly the first time.'),
      pad(cap(i.kw) + ' made simple: clear pricing, fast support and results you can measure. Contact ' + i.brand + ' to get started.')
    ];
    L.push('## Title tags (aim for 30–60 characters)');
    titles.forEach(function (x, n) { L.push((n + 1) + '. ' + x + ' (' + x.length + ')'); });
    L.push('', '## Meta descriptions (aim for 120–155 characters)');
    descs.forEach(function (x, n) { L.push((n + 1) + '. ' + x + ' (' + x.length + ')'); });
    L.push('', '## Suggested H1');
    L.push(i.h1 && i.h1.toLowerCase().indexOf(i.kw) !== -1 ? 'Your H1 already contains the focus keyword: "' + i.h1 + '". Keep it.' : cap(i.kw) + ' by ' + i.brand + ' (currently: ' + (i.h1 ? '"' + i.h1 + '"' : 'no H1') + ')');
    L.push('', 'Current title: ' + (i.title ? '"' + i.title + '" (' + i.title.length + ')' : 'none') + '. Current description: ' + (i.desc ? i.desc.length + ' characters' : 'none') + '.');
    L.push('', NOTE);
    return L.join('\n');
  };

  T.content = function (r) {
    var i = info(r), c = i.c, L = [];
    var target = Math.max(800, Math.ceil(c.wordCount * 1.4 / 100) * 100);
    L.push('## Where the page stands');
    L.push('- Main content: **' + c.wordCount + ' words** (suggested target: about ' + target + ' for a page competing on "' + i.kw + '").');
    L.push('- Headings: ' + c.headings.filter(function (h) { return h.level === 2; }).length + ' H2s, ' + c.lists + ' lists, ' + c.tables + ' tables, ' + c.contentImages + ' images in the content.');
    var issues = r.actions.filter(function (a) { return a.module.id === 'content' || a.module.id === 'keywords'; }).slice(0, 5);
    if (issues.length) { L.push('', '## Content issues to fix'); issues.forEach(function (a) { L.push('- **' + a.check.title + '**: ' + t(a.check.msg)); }); }
    var have = c.headings.filter(function (h) { return h.level === 2; }).map(function (h) { return t(h.text); });
    L.push('', '## Improved outline');
    L.push('- H1: ' + (i.h1 || cap(i.kw)));
    L.push('- Opening: a 40–60-word answer-first summary (draft below)');
    have.slice(0, 6).forEach(function (h) { L.push('- H2: ' + h + ' (keep; expand with specifics and an example)'); });
    var add = [
      ['What is ' + i.kw + '?', 'define it in plain words, who it is for'],
      ['How ' + i.kw + ' works', 'step-by-step process, 3–6 steps'],
      ['Benefits of ' + i.kw, 'outcomes with numbers or proof'],
      [cap(i.kw) + ' pricing', 'price range or what affects the cost'],
      ['Why choose ' + i.brand, 'experience, reviews, guarantees'],
      ['Frequently asked questions', '5–8 real customer questions']
    ].filter(function (x) { var k = x[0].toLowerCase().split(' ')[0]; return !have.some(function (h) { return h.toLowerCase().indexOf(k) !== -1 && h.toLowerCase().indexOf(i.kw.split(' ')[0]) !== -1; }); });
    add.forEach(function (x) { L.push('- H2 (new): ' + x[0] + ' (' + x[1] + ')'); });
    L.push('', '## Answer-first opening (draft)');
    L.push(cap(i.kw) + ' from ' + i.brand + ' [what you deliver] for [who you serve] in [area]. We [main benefit], typically within [timeframe], and [proof point such as reviews or results]. [Call to action].');
    L.push('', NOTE);
    return L.join('\n');
  };

  T.keywords = function (r) {
    var i = info(r), c = i.c, L = [];
    var related = c.kw.bi.concat(c.kw.tri).map(function (k) { return k.term; }).filter(function (k) { return k !== i.kw; }).slice(0, 6);
    L.push('## Primary keyword');
    L.push('- **' + i.kw + '**' + (c.focus.auto ? ' (auto-detected from the page; set your own in "Target keyword")' : ''));
    L.push('', '## Secondary and long-tail keywords');
    var longTail = [i.kw + ' near me', 'best ' + i.kw, i.kw + ' cost', i.kw + ' for small business', 'affordable ' + i.kw, i.kw + ' company'];
    related.forEach(function (k) { L.push('- ' + k + ' (already on the page; informational/commercial)'); });
    longTail.slice(0, Math.max(3, 8 - related.length)).forEach(function (k) {
      L.push('- ' + k + ' (' + (/near me|company/.test(k) ? 'local / transactional' : /cost|affordable/.test(k) ? 'commercial' : 'commercial investigation') + ')');
    });
    L.push('', '## Questions people ask');
    ['What is ' + i.kw + '?', 'How much does ' + i.kw + ' cost?', 'How long does ' + i.kw + ' take?', 'Is ' + i.kw + ' worth it?', 'How do I choose a ' + i.kw + ' provider?', 'What are the benefits of ' + i.kw + '?', 'What is the difference between ' + i.kw + ' and [alternative]?', 'Can I do ' + i.kw + ' myself?']
      .forEach(function (q) { L.push('- ' + q); });
    L.push('', '## What to do');
    L.push('- Cover the primary keyword and 3–5 related terms on this page (title, H1, first paragraph, one H2).');
    L.push('- Answer the top questions in an FAQ section on this page.');
    L.push('- Give location or industry variants (e.g. "' + i.kw + ' in [city]") their own pages if you target them.');
    L.push('- Check real search volumes in Google Keyword Planner or Search Console before choosing; none are invented here.');
    L.push('', NOTE);
    return L.join('\n');
  };

  T.aivis = function (r) {
    var i = info(r), L = [];
    var ai = r.modules.filter(function (m) { return m.id === 'ai'; })[0];
    L.push('## AI visibility score: ' + (ai && ai.score !== null ? ai.score + '/100' : 'pending'));
    var fails = ai ? ai.checks.filter(function (c) { return c.status === 'crit' || c.status === 'warn'; }) : [];
    if (fails.length) {
      L.push('', '## Fix first');
      fails.slice(0, 6).forEach(function (c, n) { L.push((n + 1) + '. **' + c.title + '**: ' + t(c.msg) + (c.fix ? ' ' + firstSentence(c.fix) : '')); });
    }
    L.push('', '## Answer-first passages to add (fill in the brackets)');
    L.push('- **What is ' + i.kw + '?** ' + cap(i.kw) + ' is [one-sentence definition]. ' + i.brand + ' provides it for [audience] in [area], with [key differentiator].');
    L.push('- **How much does ' + i.kw + ' cost?** Most projects cost between [low] and [high], depending on [main factors]. ' + i.brand + ' offers [free quote / packages].');
    L.push('', '## Entity and trust signals');
    L.push('- Use the same business name, address and phone everywhere (site, Google Business Profile, directories).');
    L.push('- Add Organization (or LocalBusiness) schema with sameAs links to your social profiles.');
    L.push('- Show an author or team, real numbers, dates and sources; AI assistants prefer citable facts.');
    L.push('- Allow GPTBot, ClaudeBot, PerplexityBot and Google-Extended in robots.txt and add an llms.txt file.');
    L.push('- Earn mentions on review sites, industry lists and forums such as Reddit; AI answers draw on them.');
    L.push('', NOTE);
    return L.join('\n');
  };

  function faqs(i) {
    var sents = (i.c.sentences || []).map(S.clean).filter(function (x) { return x.length >= 40 && x.length <= 220 && /[.!?]$/.test(x); });
    var used = {};
    function answer(q, fallback) {
      var words = S.tokenize(q).filter(S.isKeywordToken);
      var best = '', bestScore = 1;
      sents.forEach(function (s) { if (used[s]) return; var low = s.toLowerCase(), sc = words.filter(function (w) { return low.indexOf(w) !== -1; }).length; if (sc > bestScore) { bestScore = sc; best = s; } });
      if (best) used[best] = true;
      return best ? t(best) : fallback;
    }
    return [
      ['What is ' + i.kw + '?', cap(i.kw) + ' is [short definition]. ' + i.brand + ' provides it for [audience].'],
      ['How much does ' + i.kw + ' cost?', 'Pricing depends on [factors]. Contact ' + i.brand + ' for a free quote.'],
      ['How long does ' + i.kw + ' take?', 'Most projects take [timeframe], depending on [factors].'],
      ['Why choose ' + i.brand + ' for ' + i.kw + '?', i.brand + ' offers [experience / results / guarantee].'],
      ['Do you offer ' + i.kw + ' in [your area]?', 'Yes, ' + i.brand + ' serves [areas]. [How to get started].'],
      ['How do I get started?', 'Contact ' + i.brand + ' through [contact page / phone] and we will [next step].']
    ].map(function (p, n) { return [p[0], n < 4 ? answer(p[0], p[1]) : p[1]]; });
  }

  T.faq = function (r) {
    var i = info(r), list = faqs(i), L = [];
    L.push('## FAQs');
    list.forEach(function (f) { L.push('**' + f[0] + '**', f[1], ''); });
    L.push('Answers in [brackets] are placeholders; answers without them were taken from your page, so check they read well.', '');
    L.push('## FAQPage schema');
    L.push('```json', JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(function (f) { return { '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } }; }) }, null, 2), '```');
    L.push('Only add FAQ schema if the same questions and answers are visible on the page.', '', NOTE);
    return L.join('\n');
  };

  T.schema = function (r) {
    var i = info(r), c = i.c, L = [];
    var local = r.modules.some(function (m) { return m.id === 'local' && m.applicable !== false; });
    var orgId = i.origin + '/#organization';
    var org = { '@type': local ? 'LocalBusiness' : 'Organization', '@id': orgId, name: i.brand, url: i.origin + '/', logo: i.origin + '/[logo.png]', sameAs: ['[https://www.linkedin.com/company/...]', '[https://www.facebook.com/...]'] };
    if (local) { org.telephone = '[+00 0000 000000]'; org.address = { '@type': 'PostalAddress', streetAddress: '[street]', addressLocality: '[city]', postalCode: '[postcode]', addressCountry: '[country code]' }; org.openingHours = '[Mo-Fr 09:00-17:00]'; }
    var graph = [org,
      { '@type': 'WebSite', '@id': i.origin + '/#website', url: i.origin + '/', name: i.brand, publisher: { '@id': orgId } },
      { '@type': 'WebPage', '@id': i.url + '#webpage', url: i.url, name: i.title || '[page title]', description: i.desc || '[meta description]', isPartOf: { '@id': i.origin + '/#website' }, about: { '@id': orgId }, inLanguage: c.lang || '[en]' }];
    var parts = i.u ? i.u.pathname.split('/').filter(Boolean) : [];
    if (parts.length) {
      var acc = i.origin;
      graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: i.origin + '/' }].concat(parts.map(function (p, n) { acc += '/' + p; return { '@type': 'ListItem', position: n + 2, name: cap(decodeURIComponent(p).replace(/[-_]+/g, ' ').replace(/\.\w+$/, '')), item: acc }; })) });
    }
    L.push('## JSON-LD for this page');
    if (c.schemaTypes.length) L.push('The page already has: ' + c.schemaTypes.join(', ') + '. Merge rather than duplicate.');
    L.push('```json', JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2), '```');
    L.push('Paste it inside `<script type="application/ld+json">` in the page head, fill every [placeholder] (or remove that line), then test it with Google\'s Rich Results Test.', '', NOTE);
    return L.join('\n');
  };

  T.social = function (r) {
    var i = info(r), c = i.c, L = [];
    var title = fit(c.og['og:title'] || i.title || i.KW + ' | ' + i.brand, 60);
    var desc = fit(c.og['og:description'] || i.desc || cap(i.kw) + ' from ' + i.brand + '. Find out more and get in touch today.', 155);
    function attr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
    L.push('## Open Graph and X (Twitter) tags');
    L.push('```html',
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="' + attr(i.brand) + '">',
      '<meta property="og:title" content="' + attr(title) + '">',
      '<meta property="og:description" content="' + attr(desc) + '">',
      '<meta property="og:url" content="' + attr(i.url) + '">',
      '<meta property="og:image" content="' + attr(c.og['og:image'] || i.origin + '/[share-image-1200x630.jpg]') + '">',
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta property="og:image:alt" content="' + attr(c.og['og:image:alt'] || '[describe the image]') + '">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:title" content="' + attr(title) + '">',
      '<meta name="twitter:description" content="' + attr(desc) + '">',
      '```');
    L.push('', '## Ready-to-post copy');
    L.push('**LinkedIn:** ' + cap(i.kw) + ' does not have to be complicated. At ' + i.brand + ' we [what you do] so [audience] can [outcome]. Read how it works: ' + i.url);
    L.push('', '**Facebook:** Need help with ' + i.kw + '? ' + i.brand + ' is here to help. [One benefit or offer]. Find out more: ' + i.url);
    L.push('', '**X:** ' + fit(cap(i.kw) + ', done right. [One-line benefit] ' + i.url, 270));
    L.push('', NOTE);
    return L.join('\n');
  };

  S.builtinTask = function (id, report) { return T[id] ? T[id](report) : ''; };
})(window.SEO);
