/* AI Visibility Checker: measurement engine (no UI).
   Reuses the SEO Audit Tool's parser (util.js, parse.js), robots.txt logic (external.js) and crawler list (modules.js).
   Everything here is measured from the pages themselves. Nothing is estimated, and anything that could not be
   measured has max 0 so it never moves a score. */
(function (S) {
  'use strict';
  var V = window.AIV = window.AIV || {};
  var FETCH = { timeout: 45000, parallel: 4 };

  /* ---------- Fetching: only through our own /api/fetch, never third-party proxies ---------- */
  V.fetchUrl = async function (url) {
    try {
      var r = await S.fetchWithTimeout('/api/fetch?url=' + encodeURIComponent(url), FETCH.timeout, { headers: { 'X-SEO-Tool': '1' } });
      var j = await r.json();
      return j.ok ? j : { ok: false, error: j.error || 'could not be fetched' };
    } catch (e) { return { ok: false, error: e.name === 'AbortError' ? 'timed out' : 'the page checker could not be reached' }; }
  };
  V.normUrl = function (raw) {
    raw = S.clean(raw);
    if (!raw) return null;
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = 'https://' + raw;
    try {
      var u = new URL(raw);
      if (!/^https?:$/.test(u.protocol) || u.hostname.indexOf('.') < 1) return null;
      u.hash = '';
      return u.href;
    } catch (e) { return null; }
  };
  V.host = function (url) { try { return S.hostKey(new URL(url).hostname); } catch (e) { return ''; } };
  async function pool(items, fn) {
    var out = [], i = 0;
    async function worker() { while (i < items.length) { var n = i++; out[n] = await fn(items[n], n); } }
    await Promise.all(Array.from({ length: Math.min(FETCH.parallel, items.length) }, worker));
    return out;
  }

  /* ---------- Pages ---------- */
  function isHtml(r) { return r.ok && r.status < 400 && /<(html|head|body|title)\b/i.test(r.text || ''); }
  function toPage(r, url) {
    var ctx = S.buildContext(r.text, r.finalUrl || url, '');
    ctx.http = r;
    return { url: r.finalUrl || url, ctx: ctx };
  }
  function pageKey(u) { try { var x = new URL(u); return S.hostKey(x.hostname) + x.pathname.replace(/\/$/, ''); } catch (e) { return u; } }
  function pickPages(ctx, have, limit) {
    var rank = [/about|company|who-we/i, /service|product|solution|pricing/i, /blog|article|guide|resource|news/i, /faq|help|question/i, /contact/i];
    var seen = {}, list = [];
    have.forEach(function (u) { seen[pageKey(u)] = 1; });
    ctx.links.forEach(function (l) {
      if (l.kind !== 'internal' || !l.abs || /\.(pdf|jpe?g|png|webp|gif|svg|zip|mp4|xml|css|js)(\?|$)/i.test(l.abs) || /[?&](add-to-cart|replytocom|s)=|\/(cart|checkout|login|wp-admin|account)\b/i.test(l.abs)) return;
      var u = l.abs.split('#')[0], k = pageKey(u);
      if (seen[k] || V.host(u) !== V.host(ctx.baseHref)) return;
      seen[k] = 1; list.push(u);
    });
    var picked = [];
    rank.forEach(function (re) { var f = list.filter(function (u) { return picked.indexOf(u) < 0 && re.test(new URL(u).pathname); })[0]; if (f) picked.push(f); });
    list.forEach(function (u) { if (picked.indexOf(u) < 0) picked.push(u); });
    return { pages: picked.slice(0, limit), links: list };
  }

  async function siteFiles(origin) {
    var got = await Promise.all([V.fetchUrl(origin + '/robots.txt'), V.fetchUrl(origin + '/llms.txt')]);
    var rb = got[0], ll = got[1];
    var plain = function (r) { return r.ok && r.status === 200 && !/^\s*</.test(r.text || ''); };
    var robots = plain(rb) ? { state: 'found', parsed: S.parseRobots(rb.text), text: rb.text }
      : rb.ok && rb.status >= 400 && rb.status < 500 || rb.ok && rb.status === 200 ? { state: 'none', parsed: S.parseRobots('') }
      : { state: 'unknown', error: rb.error || 'HTTP ' + rb.status };
    var cands = (robots.parsed ? robots.parsed.sitemaps : []).concat([origin + '/sitemap.xml', origin + '/sitemap_index.xml']);
    var sitemap = { state: 'none' }, unknown = false;
    cands = cands.filter(function (c, i) { return cands.indexOf(c) === i; }).slice(0, 3);
    for (var i = 0; i < cands.length; i++) {
      var r = await V.fetchUrl(cands[i]);
      if (!r.ok || r.status >= 500) { unknown = true; continue; }
      var m = r.status === 200 && /<(urlset|sitemapindex)\b/i.exec(r.text || '');
      if (m) { sitemap = { state: 'found', url: cands[i], index: /index/i.test(m[1]), count: (r.text.match(/<loc>/gi) || []).length }; break; }
    }
    if (sitemap.state === 'none' && unknown) sitemap.state = 'unknown';
    return { robots: robots, sitemap: sitemap, llms: plain(ll) ? 'found' : ll.ok && ll.status < 500 ? 'none' : 'unknown' };
  }

  /* ---------- Scoring helpers ---------- */
  function K(cat, id, title, pts, max, msg, why, fix, extra) {
    var st = !max ? 'info' : pts >= max ? 'pass' : pts >= max * 0.5 ? 'warn' : 'crit';
    return Object.assign({ cat: cat, id: id, title: title, pts: pts, max: max, msg: msg, why: why, fix: fix, status: st }, extra || {});
  }
  V.scoreOf = function (checks) {
    var p = 0, m = 0;
    checks.forEach(function (c) { p += c.pts; m += c.max; });
    return m ? Math.round(p / m * 100) : null;
  };
  var QUESTION = /^(how (to|do|does|much|many|long|can)|what (is|are|does|do)|why (do|does|is|are|you)|when (to|should)|which .* (is|are)|who (is|are)|where (to|can))\b/i;
  V.isQuestion = function (t) { return /\?\s*$/.test(t) || (QUESTION.test(t) && t.split(' ').length > 3); };
  function share(pages, fn) { return pages.length ? pages.filter(fn).length / pages.length : 0; }
  function pts(ratio, max) { return Math.round(ratio * max); }
  function ofPages(pages, fn) { return pages.filter(fn).length + ' of ' + S.plural(pages.length, 'page'); }
  function types(pages) { var s = {}; pages.forEach(function (p) { p.ctx.schemaTypes.forEach(function (t) { s[t] = 1; }); }); return Object.keys(s); }
  var ORG = /Organization|LocalBusiness|Corporation|ProfessionalService|Store|Restaurant|Dentist|Attorney|Plumber|MedicalBusiness/;
  var PAGETYPE = /Article|BlogPosting|Product|Service|FAQPage|HowTo|BreadcrumbList|Course|Event|Recipe/;
  var SOCIAL = /(facebook|instagram|twitter|x|linkedin|youtube|tiktok|pinterest|whatsapp)\.com$/i;

  /* Question headings on the page together with the text that answers them. */
  V.answers = function (ctx) {
    if (ctx._answers) return ctx._answers;
    var out = [];
    S.$$('h2,h3,h4,summary,dt,button', ctx.contentRoot || ctx.doc.body).forEach(function (h) {
      var q = S.clean(S.visibleText(h));
      if (!q || q.length > 160 || !V.isQuestion(q)) return;
      if (h.tagName === 'BUTTON' && !/\?$/.test(q)) return;
      var el = h.nextElementSibling, climb = h;
      while (!el && climb.parentElement && climb.parentElement !== ctx.contentRoot && climb.parentElement.children.length === 1) { climb = climb.parentElement; el = climb.nextElementSibling; }
      var p = el && (el.matches('p,dd') ? el : el.querySelector('p,dd') || el);
      var text = p && !/^H[1-6]$/.test(p.tagName) ? S.clean(S.visibleText(p)) : '';
      out.push({ q: q, words: S.tokenize(text).length, text: text });
    });
    return (ctx._answers = out);
  };
  /* Shared blocks (a footer FAQ, for example) repeat on every page, so each question counts once per site. */
  function allAnswers(pages) {
    var seen = {}, out = [];
    pages.forEach(function (p) { V.answers(p.ctx).forEach(function (a) { var k = a.q.toLowerCase(); if (!seen[k]) { seen[k] = 1; out.push(a); } }); });
    return out;
  }
  function faqSchema(ctx) {
    var n = 0;
    ctx.schemaObjects.forEach(function (o) { if (ctx.typesOf(o).indexOf('Question') >= 0 && o.acceptedAnswer) n++; });
    return n;
  }
  function figures(ctx) { return (ctx.mainText.match(/\b\d[\d,.]*\s?(%|percent|years?|months?|minutes?|hours?|days?|clients?|customers?|projects?)|[£$€₹]\s?\d[\d,.]*/gi) || []).length; }
  function sources(ctx) { return ctx.links.filter(function (l) { return l.kind === 'external' && !SOCIAL.test(S.hostKey(l.host)); }).length; }

  /* ---------- GEO ---------- */
  function geo(site) {
    var P = site.pages, home = P[0].ctx, c = [], brand = site.brand;
    var org = null;
    P.forEach(function (p) { org = org || p.ctx.findSchema(function (t) { return ORG.test(t); })[0]; });
    var same = org && org.sameAs ? [].concat(org.sameAs).length : 0;

    var ssr = function (p) { return p.ctx.allWordCount >= 150; };
    c.push(K('Content structure', 'ssr', 'Text readable without JavaScript', pts(share(P, ssr), 12), 12, ofPages(P, ssr) + ' have at least 150 words in the raw HTML.',
      'Google runs JavaScript, but most AI crawlers read only the raw HTML. Text added by scripts may be invisible to them.', 'Use server-side rendering or prerendering so the full text is in the HTML response.'));
    var structured = function (p) { return p.ctx.h1s.length === 1 && p.ctx.headings.filter(function (h) { return h.level === 2; }).length >= 2; };
    c.push(K('Content structure', 'structure', 'Clear heading structure', pts(share(P, structured), 8), 8, ofPages(P, structured) + ' have one H1 and at least two H2 sections.',
      'AI systems split pages into passages. Headings tell them where each passage starts and what it covers.', 'Give each page one H1, then an H2 for every sub-topic a customer might ask about.'));
    var lens = []; P.forEach(function (p) { p.ctx.sentences.forEach(function (s) { lens.push(S.tokenize(s).length); }); });
    var avg = lens.length ? Math.round(lens.reduce(function (a, b) { return a + b; }, 0) / lens.length) : 0;
    c.push(K('Content structure', 'readability', 'Readable sentences', !avg ? 0 : avg <= 20 ? 5 : avg <= 26 ? 3 : 1, 5, avg ? 'Average sentence length is ' + avg + ' words.' : 'Not enough sentences to judge.',
      'Short, plain sentences are easier to quote accurately.', 'Aim for an average of 20 words or fewer. Split sentences that carry two ideas.'));

    var intro = function (p) { var n = S.tokenize(p.ctx.firstParagraph).length; return n >= 12 && n <= 70; };
    c.push(K('Clear answers', 'intro', 'Direct opening summary', pts(share(P, intro), 10), 10, ofPages(P, intro) + ' open with a 12 to 70 word summary.',
      'A short paragraph under the H1 that says who, what and where is the easiest passage to quote.', 'Open each page with two or three sentences that answer its main question directly.'));

    var bl = brand.toLowerCase();
    var inTitle = P.some(function (p) { return p.ctx.title.toLowerCase().indexOf(bl) >= 0; });
    var inText = home.bodyText.toLowerCase().indexOf(bl) >= 0;
    c.push(K('Brand entity', 'brand-text', 'Brand named consistently', (inTitle ? 4 : 0) + (inText ? 4 : 0), 8, '"' + brand + '" is ' + (inTitle ? 'in a page title' : 'missing from page titles') + ' and ' + (inText ? 'in the main page text' : 'missing from the main page text') + '.',
      'AI systems can only connect content to a brand that the page names clearly.', 'Use the exact same brand name in the title, the visible text, the logo alt text and your schema.'));
    c.push(K('Brand entity', 'org', 'Organization details in schema', (org ? 5 : 0) + (org && org.name && org.url ? 2 : 0) + (same >= 2 ? 3 : same ? 1 : 0), 10, org ? 'Organization schema found, with ' + S.plural(same, 'linked profile') + ' (sameAs).' : 'No Organization or LocalBusiness schema found.',
      'This tells machines who you are and which profiles elsewhere belong to you.', 'Add Organization (or LocalBusiness) JSON-LD with name, url, logo and sameAs links to your official profiles.'));

    var big = site.files.sitemap.state === 'found' && !site.files.sitemap.index ? site.files.sitemap.count : 0;
    var breadth = Math.max(big, site.internalCount);
    c.push(K('Topical authority', 'breadth', 'Breadth of content', breadth >= 30 ? 6 : breadth >= 12 ? 4 : breadth >= 5 ? 2 : 0, 6, big ? S.plural(big, 'URL') + ' in the sitemap.' : S.plural(site.internalCount, 'distinct internal page') + ' linked from the start page.',
      'A site that covers a subject from several angles gives AI systems more passages to draw on. Page count is only a rough signal.', 'Publish supporting pages that answer the real questions around each service, and link them to the main page.'));
    if (site.keywords.length) {
      var cov = site.keywords.filter(function (k) { return P.some(function (p) { return S.hasTerm(p.ctx.title + ' ' + p.ctx.headings.map(function (h) { return h.text; }).join(' '), k); }); });
      c.push(K('Topical authority', 'kw', 'Target topics in titles and headings', pts(cov.length / site.keywords.length, 8), 8, cov.length + ' of ' + S.plural(site.keywords.length, 'target keyword') + ' appear, word for word, in a title or heading on the pages checked.',
        'Pages that state a topic in a heading are easier to match to a question about it.', 'Give each target keyword its own page or section, with the phrase in the heading.'));
    }

    var author = P.filter(function (p) { return p.ctx.author; }).length;
    var t = { about: 0, contact: 0, privacy: 0 };
    P.forEach(function (p) { Object.keys(t).forEach(function (k) { if (p.ctx.trust[k]) t[k] = 1; }); });
    var tn = t.about + t.contact + t.privacy;
    c.push(K('Trust (E-E-A-T)', 'trust', 'Trust pages', tn * 2, 6, 'Found: ' + (['about', 'contact', 'privacy'].filter(function (k) { return t[k]; }).join(', ') || 'none') + '.',
      'About, contact and privacy pages show there is a real, accountable business behind the content.', 'Link About, Contact and Privacy pages from every page.'));
    c.push(K('Trust (E-E-A-T)', 'author', 'Named authors', author ? 5 : 0, 5, author ? 'An author is named on ' + S.plural(author, 'page') + '.' : 'No author was found on the pages checked.',
      'A named, qualified author makes expert content more credible.', 'Add an author name, role and short bio to articles, and mark it up with Person schema.'));
    var fig = P.filter(function (p) { return figures(p.ctx) >= 3; }).length, src = P.filter(function (p) { return sources(p.ctx) > 0; }).length;
    c.push(K('Trust (E-E-A-T)', 'evidence', 'Facts and sources', (fig ? 4 : 0) + (src ? 4 : 0), 8, S.plural(fig, 'page') + ' with 3 or more concrete figures; ' + S.plural(src, 'page') + ' linking to outside sources.',
      'Specific, checkable statements are more useful to quote than general claims.', 'Add real numbers (prices, timings, results) and link to the source of each statistic.'));

    var ty = types(P), bad = 0;
    P.forEach(function (p) { bad += p.ctx.jsonld.filter(function (j) { return !j.ok; }).length; });
    c.push(K('Schema markup', 'schema', 'Structured data', bad ? 3 : (ty.length ? 4 : 0) + (ty.some(function (x) { return PAGETYPE.test(x); }) ? 4 : 0), 8, bad ? S.plural(bad, 'schema block') + ' contain invalid JSON and will be ignored.' : ty.length ? 'Types found: ' + ty.slice(0, 12).join(', ') + '.' : 'No structured data found.',
      'Schema states facts in a machine-readable way. Google says it is not required for AI features, so treat it as support rather than a shortcut.', 'Add the page-specific type (Service, Article, Product or BreadcrumbList) and check it with the Rich Results Test.'));
    var qh = allAnswers(P).length, fq = 0;
    P.forEach(function (p) { fq += faqSchema(p.ctx); });
    c.push(K('FAQ content', 'faq', 'Questions answered on the site', qh >= 6 ? 8 : qh >= 3 ? 5 : qh ? 2 : 0, 8, S.plural(qh, 'question-style heading') + ' found' + (fq ? ', plus ' + S.plural(fq, 'question') + ' in schema.' : '.'),
      'People ask AI assistants full questions. Matching question and answer pairs are easy to retrieve.', 'Add real customer questions as headings, each answered in two or three sentences.'));
    var linked = function (p) { return p.ctx.links.filter(function (l) { return l.kind === 'internal' && l.abs; }).length >= 8; };
    c.push(K('Internal linking', 'links', 'Internal links', pts(share(P, linked), 6), 6, ofPages(P, linked) + ' have at least 8 internal links.',
      'Links help crawlers find every page and understand how topics relate.', 'Link related services, articles and case studies to each other with descriptive text.'));
    var dated = P.map(function (p) { return p.ctx.newestDate; }).filter(Boolean).sort(function (a, b) { return b - a; })[0];
    var age = dated ? Math.round((Date.now() - dated) / 86400000) : null;
    c.push(K('Freshness', 'fresh', 'Content freshness', age === null ? 1 : age <= 180 ? 6 : age <= 365 ? 4 : 2, 6, age === null ? 'No published or updated date was found.' : 'Newest date found: ' + dated.toISOString().slice(0, 10) + '.',
      'Dates show that time-sensitive information is current.', 'Show a real "last updated" date on articles and guides, and add dateModified to their schema.'));
    c.push(K('External mentions', 'mentions', 'Mentions on other websites', 0, 0, 'Not measured. Counting mentions across the web needs a paid backlink or news database, so this does not affect your score.',
      'Independent mentions are one way AI systems learn which brands matter.', 'Earn reviews, directory listings, press and guest articles that name your brand.'));
    return c;
  }

  /* ---------- AEO ---------- */
  function aeo(site) {
    var P = site.pages, c = [], all = allAnswers(P), faq = 0;
    P.forEach(function (p) { faq += faqSchema(p.ctx); });
    var withQ = function (p) { return V.answers(p.ctx).length > 0; };
    c.push(K('Question headings', 'q', 'Question-based headings', Math.min(12, all.length * 2), 12, S.plural(all.length, 'question heading') + ' across ' + ofPages(P, withQ) + '.',
      'Answer engines match a question to a heading that asks the same thing.', 'Rewrite key headings as the questions customers ask.', { list: all.slice(0, 8).map(function (a) { return a.q; }) }));
    var ans = all.filter(function (a) { return a.words > 0; }), good = ans.filter(function (a) { return a.words >= 15 && a.words <= 80; });
    c.push(K('Concise answers', 'a', 'Short answers under questions', ans.length ? pts(good.length / ans.length, 14) : 0, 14, ans.length ? good.length + ' of ' + ans.length + ' answers are 15 to 80 words.' : 'No question followed by a readable answer was found.',
      'Featured snippets and voice answers use short, complete answers.', 'Answer in the first 40 to 60 words, then add the detail below.', { list: ans.filter(function (a) { return good.indexOf(a) < 0; }).slice(0, 5).map(function (a) { return a.q + ' (' + a.words + ' words)'; }) }));
    var L = P.some(function (p) { return p.ctx.lists > 0; }), T = P.some(function (p) { return p.ctx.tables > 0; });
    c.push(K('Snippet formats', 'fmt', 'Lists and tables', (L ? 5 : 0) + (T ? 5 : 0), 10, (L ? 'Lists found' : 'No lists found') + '; ' + (T ? 'tables found.' : 'no tables found.'),
      'Steps, lists and tables are common featured snippet formats.', 'Use a numbered list for processes and a table for prices or comparisons.'));
    var text = P.map(function (p) { return p.ctx.mainText; }).join(' '), heads = P.map(function (p) { return p.ctx.headings.map(function (h) { return h.text; }).join(' . ') + ' ' + p.ctx.title; }).join(' . ');
    var def = /\b(is|are) (a|an|the (process|practice))\b|\b(refers to|means that|is defined as)\b/i.test(P.map(function (p) { return p.ctx.paragraphs.slice(0, 12).join(' '); }).join(' ')) || /\bwhat (is|are)\b/i.test(heads);
    c.push(K('Definitions', 'def', 'Definition content', def ? 8 : 0, 8, def ? 'Definition-style wording found.' : 'No clear "X is a..." definitions found.',
      '"What is" searches are often answered straight from a definition.', 'Define your main service in one sentence: "X is a ... that helps ... do ...".'));
    var cmp = /\b(vs\.?|versus|compare[ds]?|comparison|alternatives?|difference between)\b/i;
    c.push(K('Comparisons', 'cmp', 'Comparison content', cmp.test(heads) ? 8 : cmp.test(text) ? 4 : 0, 8, cmp.test(heads) ? 'Comparison headings found.' : cmp.test(text) ? 'Comparisons are mentioned, but not in a heading.' : 'No comparison content found.',
      'Buyers ask AI tools to compare options before they choose.', 'Publish honest "X vs Y" or "alternatives" pages with a table.'));
    var pages = P.filter(function (p) { return faqSchema(p.ctx) > 0; }).length;
    c.push(K('FAQ quality', 'faq', 'FAQ depth', all.length >= 5 && good.length >= 3 ? 10 : all.length >= 3 ? 6 : all.length ? 3 : 0, 10, all.length >= 5 ? S.plural(all.length, 'question') + ' found, ' + good.length + ' with a well-sized answer.' : 'Fewer than five questions were found.',
      'A useful FAQ covers the real objections buyers have.', 'Answer at least five buyer questions: price, timing, process, guarantees and fit.'));
    c.push(K('Structured data', 'faqs', 'Question and answer markup', faq ? 6 : 2, 6, faq ? S.plural(faq, 'question') + ' marked up on ' + S.plural(pages, 'page') + '.' : 'No FAQPage or QAPage markup found.',
      'This markup labels questions and answers explicitly. Google rarely shows FAQ rich results now, so the benefit is clarity.', 'Mark up FAQs that are visible on the page with FAQPage JSON-LD.'));
    var you = (text.match(/\b(you|your|you're)\b/gi) || []).length, wc = S.tokenize(text).length || 1;
    c.push(K('Conversational language', 'conv', 'Conversational wording', you / wc >= 0.01 ? 6 : you ? 3 : 0, 6, 'Reader-focused words ("you", "your") make up ' + (you / wc * 100).toFixed(1) + '% of the text.',
      'AI prompts are conversational, so natural wording is a closer match.', 'Write the way customers speak: "How much will my website cost?" rather than "Pricing information".'));
    var ty = types(P).join(' '), local = /LocalBusiness|PostalAddress|openingHours/.test(ty) || P.some(function (p) { return p.ctx.links.some(function (l) { return l.scheme === 'tel'; }); });
    var quick = all.filter(function (a) { return a.words >= 10 && a.words <= 45; }).length;
    c.push(K('Voice search', 'voice', 'Voice-ready answers', (quick >= 2 ? 4 : quick ? 2 : 0) + (local ? 4 : 0), 8, S.plural(quick, 'answer') + ' short enough to read aloud; ' + (local ? 'phone or local business details found.' : 'no phone or local business details found.'),
      'Spoken answers are short, and many voice searches are local.', 'Add one-sentence answers, plus your phone number, address and opening hours.'));
    return c;
  }

  /* ---------- Technical ---------- */
  function tech(site) {
    var P = site.pages, c = [], f = site.files;
    var https = P.every(function (p) { return /^https:/.test(p.url); });
    c.push(K('Access', 'https', 'Secure connection (HTTPS)', https ? 6 : 0, 6, https ? 'All pages checked use HTTPS.' : 'At least one page loads without HTTPS.', 'Browsers and search engines expect a secure site.', 'Install an SSL certificate and redirect http to https.'));
    var blocked = P.filter(function (p) { return /noindex|none\b/.test(p.ctx.robots + ',' + p.ctx.googlebot + ',' + ((p.ctx.http.headers || {})['x-robots-tag'] || '').toLowerCase()); });
    c.push(K('Access', 'index', 'Indexable pages', pts(1 - blocked.length / P.length, 12), 12, blocked.length ? S.plural(blocked.length, 'page') + ' marked noindex.' : 'No noindex tags on the pages checked.', 'A noindex page is removed from Google, and so from its AI features.', 'Remove noindex from pages you want found.', { list: blocked.map(function (p) { return p.url; }) }));
    var snip = P.filter(function (p) { return /nosnippet|max-snippet\s*:\s*0\b/.test(p.ctx.robots + ',' + p.ctx.googlebot); });
    c.push(K('Access', 'snip', 'Snippets allowed', snip.length ? 0 : 6, 6, snip.length ? S.plural(snip.length, 'page') + ' forbid snippets.' : 'Nothing stops search engines quoting your text.', 'Google uses the same snippet controls for AI Overviews and AI Mode.', 'Remove nosnippet and max-snippet:0.'));
    c.push(f.robots.state === 'unknown' ? K('Access', 'robots', 'robots.txt', 0, 0, 'Could not be read (' + f.robots.error + '), so it is not scored.', '', '') : K('Access', 'robots', 'robots.txt', f.robots.state === 'found' ? 4 : 2, 4, f.robots.state === 'found' ? 'Found.' : 'Not found, so crawlers assume everything is allowed.', 'It tells crawlers what they may read.', 'Add a robots.txt that allows search crawlers and lists your sitemap.'));
    c.push(f.sitemap.state === 'unknown' ? K('Access', 'sitemap', 'XML sitemap', 0, 0, 'Could not be checked, so it is not scored.', '', '') : K('Access', 'sitemap', 'XML sitemap', f.sitemap.state === 'found' ? 6 : 0, 6, f.sitemap.state === 'found' ? 'Found at ' + f.sitemap.url + '.' : 'No sitemap found.', 'It helps search engines find every page.', 'Publish sitemap.xml and submit it in Search Console and Bing Webmaster Tools.'));
    function simple(cat, id, title, max, ok, good, why, fix) {
      var fail = P.filter(function (p) { return !ok(p.ctx); });
      c.push(K(cat, id, title, pts(1 - fail.length / P.length, max), max, ofPages(P, function (p) { return ok(p.ctx); }) + ' ' + good, why, fix, { list: fail.map(function (p) { return p.url; }) }));
    }
    simple('Page basics', 'canon', 'Canonical tags', 5, function (x) { return x.canonicalCount === 1; }, 'have one canonical tag.', 'It names the preferred version of a page.', 'Add one self-referencing canonical link to each page.');
    simple('Page basics', 'title', 'Page titles', 7, function (x) { return x.title.length >= 20 && x.title.length <= 65; }, 'have a title of 20 to 65 characters.', 'Titles are the clearest statement of what a page covers.', 'Write a unique title of about 50 to 60 characters.');
    simple('Page basics', 'desc', 'Meta descriptions', 5, function (x) { return x.desc.length >= 70 && x.desc.length <= 165; }, 'have a description of 70 to 165 characters.', 'It influences the click, though not the ranking.', 'Summarise the page and its benefit in about 150 characters.');
    simple('Page basics', 'h1', 'One main heading', 5, function (x) { return x.h1s.length === 1; }, 'have exactly one H1.', 'One H1 makes the topic unambiguous.', 'Use a single H1 per page.');
    simple('Page basics', 'mobile', 'Mobile viewport', 6, function (x) { return /width=device-width/.test(x.viewport); }, 'are set up for mobile screens.', 'Google indexes the mobile version. This checks the setting, not the visual layout.', 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.');
    simple('Page basics', 'schema', 'Valid schema', 5, function (x) { return x.jsonld.every(function (j) { return j.ok; }); }, 'have no broken JSON-LD.', 'One syntax error makes the whole block unreadable.', 'Fix the JSON, then run the Rich Results Test.');
    var ms = P.map(function (p) { return p.ctx.http.timeMs; }).filter(function (n) { return n > 0; }).sort(function (a, b) { return a - b; }), med = ms.length ? ms[Math.floor(ms.length / 2)] : null;
    c.push(K('Speed', 'ttfb', 'Server response', med === null ? 0 : med <= 800 ? 6 : med <= 1800 ? 3 : 0, med === null ? 0 : 6, med === null ? 'Not measured.' : 'Median response: ' + med + ' ms, measured from our server.', 'Slow servers are crawled less. This is not the same as your visitors\' load time.', 'Use caching or a CDN, and check your hosting.'));
    var b = site.links;
    c.push(b.checked ? K('Links', 'broken', 'Broken internal links', b.broken.length === 0 ? 7 : b.broken.length === 1 ? 3 : 0, 7, b.broken.length ? b.broken.length + ' of ' + b.checked + ' links tested are broken.' : 'None of the ' + b.checked + ' links tested are broken.', 'Dead links waste crawler time.', 'Update or redirect each broken link.', { list: b.broken.map(function (x) { return x.url + ' (HTTP ' + x.status + ')'; }) }) : K('Links', 'broken', 'Broken internal links', 0, 0, 'No extra internal links to test.', '', ''));
    c.push(K('Access', 'llms', 'llms.txt', 0, 0, f.llms === 'found' ? 'Found. Optional, so not scored.' : f.llms === 'none' ? 'Not found. Optional, so not scored.' : 'Could not be checked.', 'A proposed standard that the major AI platforms have not committed to using.', 'Optional: list your key pages in /llms.txt.'));
    return c;
  }

  /* ---------- AI crawlers ---------- */
  var SEARCH_BOTS = /^(OAI-SearchBot|PerplexityBot|Claude-SearchBot|Googlebot|Bingbot)$/;
  var USER_BOTS = /^(ChatGPT-User|Claude-User)$/;
  function crawlers(site) {
    var rb = site.files.robots;
    if (rb.state === 'unknown') return { score: null, rows: [], msg: 'robots.txt could not be read (' + rb.error + '), so crawler access is unknown and not scored.' };
    var path = new URL(site.pages[0].url).pathname || '/';
    var rows = S.AI_BOTS.map(function (b) {
      var r = S.robotsCheck(rb.parsed, b.ua.toLowerCase(), path);
      return { ua: b.ua, owner: b.owner, purpose: b.purpose, allowed: r.allowed, kind: SEARCH_BOTS.test(b.ua) ? 'search' : USER_BOTS.test(b.ua) ? 'user' : 'training' };
    });
    var s = rows.filter(function (r) { return r.kind === 'search'; }), ok = s.filter(function (r) { return r.allowed; });
    return { score: Math.round(ok.length / s.length * 100), rows: rows, blocked: s.filter(function (r) { return !r.allowed; }) };
  }

  /* ---------- Per page ---------- */
  function pageScore(site, page) {
    var one = { pages: [page], brand: site.brand, keywords: [], files: site.files, internalCount: site.internalCount, links: { checked: 0, broken: [] } };
    var siteWide = { breadth: 1, trust: 1, mentions: 1 };
    var g = V.scoreOf(geo(one).filter(function (c) { return !siteWide[c.id]; })), a = V.scoreOf(aeo(one));
    return { url: page.url, title: page.ctx.title, words: page.ctx.wordCount, geo: g, aeo: a, score: Math.round(g * 0.6 + a * 0.4), questions: V.answers(page.ctx).length, schema: page.ctx.schemaTypes.slice(0, 6) };
  }

  /* ---------- Topics ---------- */
  function topics(pages, brand) {
    var m = {}, bl = brand.toLowerCase();
    pages.forEach(function (p) {
      var seen = {};
      p.ctx.kw.bi.concat(p.ctx.kw.tri).forEach(function (k) {
        if (k.count < 2 || k.term.indexOf(bl) >= 0 || /\d/.test(k.term) || seen[k.term]) return;
        seen[k.term] = 1; m[k.term] = (m[k.term] || 0) + k.count;
      });
    });
    return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; });
  }
  var LEGAL = /\b(cookie|privacy|rights reserved|terms|learn more|read more|sign up|log in|click|subscribe|menu|javascript)\b/i;

  V.WEIGHTS = { geo: 35, aeo: 25, tech: 20, crawl: 20 };
  function overall(s) {
    var p = 0, w = 0;
    Object.keys(V.WEIGHTS).forEach(function (k) { if (s[k] !== null) { p += s[k] * V.WEIGHTS[k]; w += V.WEIGHTS[k]; } });
    return w ? Math.round(p / w) : null;
  }

  async function auditSite(url, brand, keywords, opt, onStep) {
    var start = await V.fetchUrl(url);
    if (!start.ok) throw new Error(V.host(url) + ' could not be checked: ' + start.error + '.');
    if (start.status >= 400) throw new Error(V.host(url) + ' refused our checker (HTTP ' + start.status + '). Its firewall or bot protection may be blocking automated visits.');
    if (!isHtml(start)) throw new Error('That address did not return a web page.');
    var first = toPage(start, url), origin = new URL(first.url).origin;
    var pick = pickPages(first.ctx, [url, first.url], opt.pages);
    onStep('Reading ' + S.plural(pick.pages.length + 1, 'page') + ' on ' + V.host(first.url));
    var got = await Promise.all([siteFiles(origin), pool(pick.pages, V.fetchUrl)]);
    var pages = [first], failed = [], have = {};
    have[pageKey(first.url)] = 1;
    got[1].forEach(function (r, i) {
      if (isHtml(r)) { var k = pageKey(r.finalUrl); if (!have[k] && V.host(r.finalUrl) === V.host(first.url)) { have[k] = 1; pages.push(toPage(r, pick.pages[i])); } }
      else if (r.ok && (r.status === 404 || r.status === 410)) failed.push({ url: pick.pages[i], status: r.status });
    });
    var links = { checked: pick.pages.length, broken: failed };
    if (opt.links) {
      onStep('Testing internal links');
      var rest = pick.links.filter(function (u) { return pick.pages.indexOf(u) < 0; }).slice(0, opt.links);
      var res = await pool(rest, V.fetchUrl);
      res.forEach(function (r, i) { if (!r.ok) return; links.checked++; if (r.status === 404 || r.status === 410) links.broken.push({ url: rest[i], status: r.status }); });
    }
    var site = { brand: brand, keywords: keywords, pages: pages, files: got[0], internalCount: pick.links.length, links: links };
    var ck = { geo: geo(site), aeo: aeo(site), tech: tech(site) }, cr = crawlers(site);
    var scores = { geo: V.scoreOf(ck.geo), aeo: V.scoreOf(ck.aeo), tech: V.scoreOf(ck.tech), crawl: cr.score };
    scores.overall = overall(scores);
    return {
      url: first.url, host: V.host(first.url), brand: brand, scores: scores, checks: ck, crawlers: cr,
      pages: pages.map(function (p) { return pageScore(site, p); }), topics: topics(pages, brand).filter(function (t) { return !LEGAL.test(t); }).slice(0, 25),
      coverage: keywords.map(function (k) {
        var find = function (fn) { return pages.filter(function (p) { return S.hasTerm(fn(p.ctx), k); }).length; };
        return { keyword: k, title: find(function (x) { return x.title; }), headings: find(function (x) { return x.headings.map(function (h) { return h.text; }).join(' . '); }), body: find(function (x) { return x.bodyText; }) };
      }),
      questions: allAnswers(pages).map(function (q) { return q.q; }),
      schema: types(pages), robots: got[0].robots.state, sitemap: got[0].sitemap, text: pages.map(function (p) { return p.ctx.bodyText; }).join(' ').toLowerCase()
    };
  }
  V.brandFromHost = function (h) { var n = h.split('.')[0]; return n.charAt(0).toUpperCase() + n.slice(1); };

  V.run = async function (input, onStep) {
    onStep('Opening ' + V.host(input.url));
    var main = await auditSite(input.url, input.brand, input.keywords, { pages: 6, links: 10 }, onStep);
    var rivals = [];
    for (var i = 0; i < input.competitors.length; i++) {
      var c = input.competitors[i];
      onStep('Comparing with ' + (c.url ? V.host(c.url) : c.brand));
      if (!c.url) { rivals.push({ brand: c.brand, host: '', error: 'No website given, so only AI answer mentions are compared.' }); continue; }
      try { rivals.push(await auditSite(c.url, c.brand, input.keywords, { pages: 3, links: 0 }, function () {})); }
      catch (e) { rivals.push({ brand: c.brand, host: V.host(c.url), error: e.message }); }
    }
    var gaps = {};
    rivals.forEach(function (r) { (r.topics || []).forEach(function (t) { if (main.text.indexOf(t) < 0 && t.indexOf(r.brand.toLowerCase()) < 0) (gaps[t] = gaps[t] || []).push(r.brand); }); });
    delete main.text; rivals.forEach(function (r) { delete r.text; });
    main.gaps = Object.keys(gaps).map(function (t) { return { topic: t, who: gaps[t] }; }).sort(function (a, b) { return b.who.length - a.who.length; }).slice(0, 15);
    main.rivals = rivals;
    main.input = input;
    main.date = new Date().toISOString();
    main.actions = V.actions(main);
    return main;
  };

  V.actions = function (r) {
    var out = [], total = 0, names = { geo: 'GEO', aeo: 'AEO', tech: 'Technical' };
    Object.keys(V.WEIGHTS).forEach(function (k) { if (r.scores[k] !== null) total += V.WEIGHTS[k]; });
    Object.keys(names).forEach(function (k) {
      var max = r.checks[k].reduce(function (a, c) { return a + c.max; }, 0);
      r.checks[k].forEach(function (c) { if (c.max && c.pts < c.max) out.push({ area: names[k], title: c.title, msg: c.msg, why: c.why, fix: c.fix, gain: (c.max - c.pts) / max * V.WEIGHTS[k] / total * 100 }); });
    });
    if (r.crawlers.blocked && r.crawlers.blocked.length) out.push({ area: 'AI crawlers', title: 'Unblock AI search crawlers', msg: 'Blocked in robots.txt: ' + r.crawlers.blocked.map(function (b) { return b.ua; }).join(', ') + '.', why: 'A blocked search crawler cannot read your page to cite it.', fix: 'Allow these crawlers in robots.txt, unless you block them on purpose.', gain: (100 - r.crawlers.score) / 100 * V.WEIGHTS.crawl / total * 100 });
    out.sort(function (a, b) { return b.gain - a.gain; });
    out.forEach(function (a) { a.level = a.gain >= 3 ? 'High' : a.gain >= 1.2 ? 'Medium' : 'Low'; });
    return out;
  };
})(window.SEO);
