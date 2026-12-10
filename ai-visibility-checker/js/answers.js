/* AI answers: the prompt builder, the list of platforms, and the analysis of answers the user collects.
   No AI platform is queried from here. Each result is a real answer the user pasted, so every number is a sample. */
(function (S) {
  'use strict';
  var V = window.AIV;

  /* Add a platform here and it appears everywhere. `open` pre-fills the prompt where the platform allows it. */
  V.PLATFORMS = [
    { id: 'chatgpt', name: 'ChatGPT Search', color: '#10A37F', open: function (q) { return 'https://chatgpt.com/?q=' + q; } },
    { id: 'aio', name: 'Google AI Overviews', color: '#4285F4', open: function (q) { return 'https://www.google.com/search?q=' + q; }, tip: 'Not every search shows an AI Overview. If there is none, use "No AI answer shown".' },
    { id: 'aimode', name: 'Google AI Mode', color: '#7A3CFF', open: function (q) { return 'https://www.google.com/search?udm=50&q=' + q; } },
    { id: 'perplexity', name: 'Perplexity', color: '#1F8A94', open: function (q) { return 'https://www.perplexity.ai/search?q=' + q; } },
    { id: 'gemini', name: 'Gemini', color: '#D9487D', open: function () { return 'https://gemini.google.com/app'; }, tip: 'Gemini cannot be pre-filled. Paste the copied prompt.' },
    { id: 'copilot', name: 'Microsoft Copilot', color: '#D97706', open: function (q) { return 'https://copilot.microsoft.com/?q=' + q; } }
  ];
  V.platform = function (id) { return V.PLATFORMS.filter(function (p) { return p.id === id; })[0]; };

  V.prompts = function (input, report) {
    var out = [], seen = {}, land = /^(uk|us|usa|uae|united |netherlands|philippines)/i.test(input.country) ? 'the ' + input.country : input.country, place = input.country ? ' in ' + land : '', brand = input.brand;
    function add(type, text) { var k = text.toLowerCase(); if (!seen[k]) { seen[k] = 1; out.push({ type: type, text: text }); } }
    var kws = input.keywords.length ? input.keywords : (report.topics || []).slice(0, 2);
    kws.slice(0, 5).forEach(function (k) {
      add('Commercial', 'Best ' + k + place);
      add('Commercial', 'Which companies do you recommend for ' + k + place + ', and why?');
      add('Informational', 'What should I know about ' + k + ' before I buy?');
      add('Question', 'How much should I expect to pay for ' + k + place + '?');
      add('Question', 'How do I choose the right provider for ' + k + '?');
      add('Transactional', 'I am ready to choose a provider for ' + k + place + ' this month. Who should I contact?');
      add('Long-tail', 'Who is good value for ' + k + place + ' for a small business on a limited budget?');
      add('Conversational', 'I run a small business' + place + ' and need help with ' + k + '. Where do I start?');
      if (input.industry) add('Industry', 'Who specialises in ' + k + ' for ' + input.industry + place + '?');
      if (input.country) add('Country', 'Which companies based in ' + land + ' are known for ' + k + '?');
    });
    add('Brand', 'What is ' + brand + ' and what does it do?');
    add('Brand', 'Is ' + brand + ' trustworthy? What do customers say?');
    add('Brand', 'What are the best alternatives to ' + brand + '?');
    input.competitors.forEach(function (c) { add('Comparison', brand + ' vs ' + c.brand + ': which should I choose?'); });
    return out;
  };
  /* Prompts that already name the brand would inflate the mention rate, so they are kept out of it. */
  V.namesBrand = function (text, brand) { return count(text, brand) > 0; };

  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function finder(term) { return new RegExp('(^|[^\\p{L}\\p{N}])' + reEsc(term).replace(/\s+/g, '\\s+') + '(?=$|[^\\p{L}\\p{N}])', 'giu'); }
  function count(text, term) { return term ? (text.match(finder(term)) || []).length : 0; }
  function firstAt(text, term) { var m = finder(term).exec(text); return m ? m.index : -1; }
  /* Mentions inside web addresses ("acme.com/blog") are citations, not brand mentions. */
  function noUrls(t) { return t.replace(/https?:\/\/\S+/gi, ' ').replace(/\b[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|org|net|io|co|ai|uk|in|au|ca|sg|fi|ae)\b(\/\S*)?/gi, ' '); }

  var POS = /\b(best|great|excellent|trusted|reliable|leading|top|strong|recommended?|reputable|popular|highly rated|affordable|expert|impressive|outstanding|praised)\b/gi;
  var NEG = /\b(poor|bad|worst|complaints?|expensive|overpriced|slow|scam|unreliable|lacks?|limited|negative|avoid|issues?|drawbacks?|criticised|criticized|weak|disappointing)\b/gi;
  function sentiment(text, brand) {
    var p = 0, n = 0;
    S.splitSentences(text).forEach(function (s) {
      if (!count(s, brand)) return;
      p += (s.match(POS) || []).length; n += (s.match(NEG) || []).length;
      var neg = (s.match(/\b(not|isn't|aren't|never|hardly)\s+(\w+\s)?(best|great|trusted|reliable|recommended|good)\b/gi) || []).length;
      p -= neg; n += neg;
    });
    return p > n ? 'positive' : n > p ? 'negative' : 'neutral';
  }

  function belongs(host, target) { return !!target && (host === target || host.slice(-target.length - 1) === '.' + target); }
  /* Addresses in pasted text, plus link targets captured from a rich-text paste. */
  V.extractUrls = function (text, links) {
    var found = (links || []).slice();
    (text.match(/https?:\/\/[^\s<>"'\])]+/gi) || []).forEach(function (u) { found.push(u.replace(/[.,;:]+$/, '')); });
    (text.replace(/https?:\/\/\S+/gi, ' ').match(/(^|[\s(])((?:[a-z0-9-]+\.)+[a-z]{2,})(\/[^\s)\]]*)?(?=$|[\s),.;:\]])/gi) || []).forEach(function (u) {
      u = u.replace(/^[\s(]+/, '');
      if (/\.(com|org|net|io|co|ai|uk|in|au|ca|sg|fi|ae|eu|us|gov|edu|info|agency)(\/|$)/i.test(u)) found.push('https://' + u);
    });
    var seen = {}, out = [];
    found.forEach(function (u) {
      try {
        var x = new URL(u);
        if (/(^|\.)google\.[a-z.]+$/.test(x.hostname) && x.pathname === '/url') x = new URL(x.searchParams.get('q') || x.searchParams.get('url'));
        ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) { x.searchParams.delete(k); });
        x.hash = '';
        var h = S.hostKey(x.hostname);
        if (!/^https?:$/.test(x.protocol) || /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|gstatic\.com|googleusercontent\.com)$/.test(h) || /^(google|bing)\.[a-z.]+$/.test(h)) return;
        if (!seen[x.href]) { seen[x.href] = 1; out.push({ url: x.href, host: h }); }
      } catch (e) { /* not an address */ }
    });
    return out;
  };

  V.analyse = function (o) {
    var clean = noUrls(o.text), urls = V.extractUrls(o.text, o.links), brands = [{ name: o.brand, host: o.host }].concat(o.competitors);
    var rows = brands.map(function (b) {
      return { brand: b.name, mentions: count(clean, b.name), at: firstAt(clean, b.name), cited: urls.filter(function (u) { return belongs(u.host, b.host); }).map(function (u) { return u.url; }) };
    });
    var order = rows.filter(function (r) { return r.at >= 0; }).sort(function (a, b) { return a.at - b.at; });
    return {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), date: new Date().toISOString(), platform: o.platform, prompt: o.prompt, country: o.country || '',
      shown: true, brandPrompt: V.namesBrand(o.prompt, o.brand), brands: rows, position: rows[0].mentions ? order.indexOf(rows[0]) + 1 : null,
      urls: urls, sentiment: rows[0].mentions ? sentiment(clean, o.brand) : null, excerpt: S.truncate(S.clean(o.text), 400)
    };
  };

  function rate(list, fn) { return list.length ? Math.round(list.filter(fn).length / list.length * 100) : null; }
  V.summary = function (all, names) {
    var shown = all.filter(function (a) { return a.shown; }), fair = shown.filter(function (a) { return !a.brandPrompt; });
    var mine = function (a) { return a.brands[0].mentions > 0; }, cited = function (a) { return a.brands[0].cited.length > 0; };
    function block(list) { var f = list.filter(function (a) { return a.shown && !a.brandPrompt; }); return { n: f.length, mention: rate(f, mine), cite: rate(f, cited) }; }
    var total = 0, voice = names.map(function (n) {
      var c = fair.filter(function (a) { return a.brands.some(function (b) { return b.brand === n && b.mentions; }); }).length;
      var ci = fair.filter(function (a) { return a.brands.some(function (b) { return b.brand === n && b.cited.length; }); }).length;
      total += c;
      return { brand: n, answers: c, cited: ci };
    });
    voice.forEach(function (v) { v.share = total ? Math.round(v.answers / total * 100) : null; v.rate = fair.length ? Math.round(v.answers / fair.length * 100) : null; });
    var pages = {}, hosts = {}, sent = { positive: 0, neutral: 0, negative: 0 }, countries = {};
    shown.forEach(function (a) {
      a.brands[0].cited.forEach(function (u) { pages[u] = (pages[u] || 0) + 1; });
      var h = {}; a.urls.forEach(function (u) { h[u.host] = 1; });
      Object.keys(h).forEach(function (k) { hosts[k] = (hosts[k] || 0) + 1; });
      if (a.sentiment) sent[a.sentiment]++;
    });
    all.forEach(function (a) { var k = a.country || 'Not set'; (countries[k] = countries[k] || []).push(a); });
    var top = function (m) { return Object.keys(m).map(function (k) { return { key: k, n: m[k] }; }).sort(function (a, b) { return b.n - a.n; }); };
    return {
      total: all.length, shown: shown.length, fair: fair.length, mention: rate(fair, mine), cite: rate(fair, cited), voice: voice, voiceTotal: total,
      platforms: V.PLATFORMS.map(function (p) { var l = all.filter(function (a) { return a.platform === p.id; }); return Object.assign(block(l), { id: p.id, name: p.name, color: p.color, tests: l.length, none: l.filter(function (a) { return !a.shown; }).length }); }),
      countries: Object.keys(countries).map(function (k) { return Object.assign(block(countries[k]), { name: k }); }),
      pages: top(pages), hosts: top(hosts).slice(0, 12), sentiment: sent
    };
  };
})(window.SEO);
