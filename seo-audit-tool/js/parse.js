/* Builds the "page context": everything the analysis modules need, extracted once from the HTML. */
(function (S) {
  'use strict';

  function metaEl(doc, name) {
    name = name.toLowerCase();
    var metas = doc.querySelectorAll('meta');
    for (var i = 0; i < metas.length; i++) {
      var m = metas[i];
      var n = (m.getAttribute('name') || m.getAttribute('property') || '').trim().toLowerCase();
      if (n === name) return m;
    }
    return null;
  }
  function meta(doc, name) { var el = metaEl(doc, name); return el ? S.clean(el.getAttribute('content')) : ''; }
  function metaCount(doc, name) {
    return S.$$('meta', doc).filter(function (m) { return (m.getAttribute('name') || m.getAttribute('property') || '').trim().toLowerCase() === name; }).length;
  }

  S.visibleText = function (root) {
    if (!root) return '';
    var clone = root.cloneNode(true);
    S.$$('script,style,noscript,template,svg,iframe,object,canvas', clone).forEach(function (n) { n.remove(); });
    var parts = [];
    var walker = clone.ownerDocument.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) parts.push(node.nodeValue);
    return S.clean(parts.join(' '));
  };

  function resolveBase(doc, pageUrl) {
    var candidates = [];
    if (pageUrl) candidates.push(pageUrl);
    var canon = doc.querySelector('link[rel~="canonical" i][href]');
    if (canon) candidates.push(canon.getAttribute('href'));
    var ogUrl = meta(doc, 'og:url');
    if (ogUrl) candidates.push(ogUrl);
    var base = null;
    for (var i = 0; i < candidates.length; i++) {
      try { var u = new URL(candidates[i]); if (/^https?:$/.test(u.protocol)) { base = u; break; } } catch (e) { /* relative: try next */ }
    }
    var baseEl = doc.querySelector('base[href]');
    if (baseEl && base) { try { base = new URL(baseEl.getAttribute('href'), base); } catch (e) { /* keep */ } }
    return base;
  }

  function collectSchema(node, out, depth) {
    if (!node || depth > 8) return;
    if (Array.isArray(node)) { node.forEach(function (n) { collectSchema(n, out, depth + 1); }); return; }
    if (typeof node !== 'object') return;
    if (node['@type']) out.push(node);
    Object.keys(node).forEach(function (k) {
      var v = node[k];
      if (v && typeof v === 'object') collectSchema(v, out, depth + 1);
    });
  }
  function typesOf(obj) { var t = obj['@type']; return (Array.isArray(t) ? t : [t]).filter(Boolean).map(String); }

  var DATE_RE = /^\d{4}-\d{2}-\d{2}/;

  S.buildContext = function (html, pageUrl, focusInput) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var base = resolveBase(doc, pageUrl);
    var ctx = {
      html: html, doc: doc, pageUrl: pageUrl || '', base: base, baseHref: base ? base.href : '',
      source: pageUrl ? 'url' : 'paste', date: new Date(),
      htmlBytes: new Blob([html]).size, domCount: doc.getElementsByTagName('*').length,
      external: { robots: null, sitemap: null, llms: null, psi: null, backlinks: null }
    };
    ctx.urlForChecks = pageUrl || (base ? base.href : '');

    /* ----- Head / meta ----- */
    var titles = S.$$('title', doc).filter(function (t) { return !t.closest('svg'); });
    ctx.title = titles.length ? S.clean(titles[0].textContent) : '';
    ctx.titleCount = titles.length;
    ctx.desc = meta(doc, 'description');
    ctx.descCount = metaCount(doc, 'description');
    ctx.robots = meta(doc, 'robots').toLowerCase();
    ctx.googlebot = meta(doc, 'googlebot').toLowerCase();
    var canonEls = S.$$('link[rel~="canonical" i]', doc);
    ctx.canonical = canonEls.length ? S.clean(canonEls[0].getAttribute('href')) : '';
    ctx.canonicalCount = canonEls.length;
    ctx.viewport = meta(doc, 'viewport').toLowerCase();
    var cs = doc.querySelector('meta[charset]');
    var httpEquiv = S.$$('meta[http-equiv]', doc).filter(function (m) { return /content-type/i.test(m.getAttribute('http-equiv')); })[0];
    ctx.charset = cs ? cs.getAttribute('charset') : (httpEquiv ? ((httpEquiv.getAttribute('content') || '').match(/charset=([\w-]+)/i) || [])[1] || '' : '');
    ctx.lang = (doc.documentElement.getAttribute('lang') || '').trim();
    ctx.hasDoctype = !!doc.doctype || /^\s*(<!--[\s\S]*?-->\s*)*<!doctype html/i.test(html);
    ctx.metaKeywords = meta(doc, 'keywords');
    ctx.favicon = !!doc.querySelector('link[rel~="icon" i], link[rel~="apple-touch-icon" i]');
    ctx.og = {};
    ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:site_name', 'og:locale', 'og:image:width', 'og:image:height', 'og:image:alt'].forEach(function (k) { ctx.og[k] = meta(doc, k); });
    ctx.tw = {};
    ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:site', 'twitter:creator', 'twitter:image:alt'].forEach(function (k) { ctx.tw[k] = meta(doc, k); });
    ctx.hreflang = S.$$('link[rel~="alternate" i][hreflang]', doc).map(function (l) { return { lang: S.clean(l.getAttribute('hreflang')), href: S.clean(l.getAttribute('href')) }; });
    ctx.authorMeta = meta(doc, 'author');

    /* ----- Headings ----- */
    ctx.headings = S.$$('body h1, body h2, body h3, body h4, body h5, body h6', doc).map(function (h) {
      return { level: Number(h.tagName.charAt(1)), text: S.clean(S.visibleText(h)) };
    });
    ctx.h1s = ctx.headings.filter(function (h) { return h.level === 1; });

    /* ----- Images ----- */
    ctx.images = S.$$('body img', doc).map(function (img) {
      return {
        src: img.getAttribute('src') || img.getAttribute('data-src') || (img.getAttribute('srcset') || '').split(/[\s,]+/)[0] || '(no src)',
        alt: img.hasAttribute('alt') ? img.getAttribute('alt') : null,
        width: img.getAttribute('width'), height: img.getAttribute('height'),
        loading: (img.getAttribute('loading') || '').toLowerCase(),
        responsive: img.hasAttribute('srcset') || !!img.closest('picture')
      };
    });

    /* ----- Links ----- */
    ctx.links = S.$$('body a', doc).map(function (a) {
      var raw = a.getAttribute('href');
      var href = raw == null ? null : raw.trim();
      var text = S.clean(S.visibleText(a));
      if (!text) {
        var img = a.querySelector('img[alt]');
        text = img ? S.clean(img.getAttribute('alt')) : S.clean(a.getAttribute('aria-label') || a.getAttribute('title') || '');
      }
      var rel = (a.getAttribute('rel') || '').toLowerCase();
      var link = {
        href: href, text: text, rel: rel, target: (a.getAttribute('target') || '').toLowerCase(),
        nofollow: /\bnofollow\b/.test(rel), sponsored: /\bsponsored\b/.test(rel), ugc: /\bugc\b/.test(rel),
        noopener: /\b(noopener|noreferrer)\b/.test(rel), kind: 'internal', host: '', abs: ''
      };
      if (href === null || href === '' || href === '#' || /^javascript:/i.test(href)) link.kind = 'empty';
      else if (/^(mailto|tel|sms|ftp|data|whatsapp|skype):/i.test(href)) { link.kind = 'other'; link.scheme = href.split(':')[0].toLowerCase(); }
      else if (href.charAt(0) === '#') link.kind = 'internal';
      else {
        var isAbsolute = /^(https?:)?\/\//i.test(href);
        var u = base ? S.absUrl(href, base) : (isAbsolute ? S.absUrl(href) : null);
        if (u) { link.abs = u.href; link.host = u.hostname; }
        if (!u) link.kind = 'internal';
        else if (base) link.kind = S.hostKey(u.hostname) === S.hostKey(base.hostname) ? 'internal' : 'external';
        else link.kind = 'external';
      }
      return link;
    });

    /* ----- Resources ----- */
    ctx.scripts = S.$$('script', doc).map(function (s) {
      return {
        src: s.getAttribute('src') || '', inHead: !!s.closest('head'), async: s.hasAttribute('async'), defer: s.hasAttribute('defer'),
        type: (s.getAttribute('type') || '').toLowerCase(), inlineLen: s.getAttribute('src') ? 0 : (s.textContent || '').length
      };
    });
    ctx.stylesheets = S.$$('link[rel~="stylesheet" i]', doc).map(function (l) { return { href: l.getAttribute('href') || '', inHead: !!l.closest('head'), media: (l.getAttribute('media') || '').toLowerCase() }; });
    ctx.iframes = S.$$('iframe', doc).map(function (f) { return { src: f.getAttribute('src') || '', title: S.clean(f.getAttribute('title')) }; });
    ctx.resourceUrls = []
      .concat(S.$$('img[src], script[src], iframe[src], source[src], video[src], audio[src], embed[src]', doc).map(function (e) { return e.getAttribute('src'); }))
      .concat(S.$$('link[rel~="stylesheet" i][href]', doc).map(function (e) { return e.getAttribute('href'); }))
      .filter(Boolean);

    /* ----- Structured data ----- */
    ctx.jsonld = S.$$('script[type="application/ld+json" i]', doc).map(function (s) {
      var raw = (s.textContent || '').trim();
      try {
        var data = JSON.parse(raw);
        var objs = [];
        collectSchema(data, objs, 0);
        return { ok: true, objects: objs, types: objs.reduce(function (a, o) { return a.concat(typesOf(o)); }, []) };
      } catch (e) {
        return { ok: false, error: e.message, objects: [], types: [], snippet: raw.slice(0, 160) };
      }
    });
    ctx.schemaObjects = ctx.jsonld.reduce(function (a, j) { return a.concat(j.objects); }, []);
    var microTypes = S.$$('[itemtype]', doc).map(function (e) { return (e.getAttribute('itemtype') || '').split(/[\/#]/).pop(); }).filter(Boolean);
    ctx.microdataTypes = microTypes;
    var typeSet = new Set();
    ctx.jsonld.forEach(function (j) { j.types.forEach(function (t) { typeSet.add(t); }); });
    microTypes.forEach(function (t) { typeSet.add(t); });
    ctx.schemaTypes = Array.from(typeSet);
    ctx.findSchema = function (pred) { return ctx.schemaObjects.filter(function (o) { return typesOf(o).some(pred); }); };
    ctx.typesOf = typesOf;

    /* ----- Main content ----- */
    var mainRoot = doc.querySelector('main, article, [role="main"]');
    var contentRoot = mainRoot;
    if (!contentRoot && doc.body) {
      contentRoot = doc.body.cloneNode(true);
      S.$$('header, nav, footer, aside, [role="navigation"], [role="banner"], [role="contentinfo"]', contentRoot).forEach(function (n) { n.remove(); });
    }
    ctx.contentRoot = contentRoot;
    ctx.hasMain = !!mainRoot;
    ctx.bodyText = S.visibleText(doc.body);
    ctx.mainText = S.visibleText(contentRoot);
    ctx.allWordCount = S.tokenize(ctx.bodyText).length;
    ctx.words = S.tokenize(ctx.mainText);
    if (ctx.words.length < 30 && ctx.allWordCount > ctx.words.length * 2) { ctx.mainText = ctx.bodyText; ctx.words = S.tokenize(ctx.bodyText); }
    ctx.wordCount = ctx.words.length;

    var blocks = contentRoot ? S.$$('p, li, blockquote, td, dd, figcaption', contentRoot) : [];
    ctx.paragraphs = (contentRoot ? S.$$('p', contentRoot) : []).map(function (p) { return S.visibleText(p); }).filter(function (t) { return S.tokenize(t).length > 0; });
    var blockText = blocks.filter(function (b) { return !b.querySelector('p, li'); }).map(function (b) { return S.visibleText(b); }).filter(Boolean);
    ctx.sentences = blockText.length ? blockText.reduce(function (a, t) { return a.concat(S.splitSentences(t)); }, []) : S.splitSentences(ctx.mainText);
    ctx.firstParagraph = ctx.paragraphs.filter(function (p) { return S.tokenize(p).length >= 5; })[0] || '';
    ctx.first100 = ctx.words.slice(0, 100).join(' ');
    ctx.lists = contentRoot ? S.$$('ul, ol', contentRoot).filter(function (l) { return l.querySelectorAll('li').length >= 2; }).length : 0;
    ctx.tables = contentRoot ? S.$$('table', contentRoot).length : 0;
    ctx.contentImages = contentRoot ? S.$$('img', contentRoot).length : 0;

    /* Words between headings, in document order */
    ctx.sections = [];
    if (contentRoot) {
      var cur = { heading: '(intro)', words: 0 };
      S.$$('h1, h2, h3, h4, h5, h6, p, li, blockquote, td, dd', contentRoot).forEach(function (el) {
        if (/^H[1-6]$/.test(el.tagName)) { ctx.sections.push(cur); cur = { heading: S.clean(el.textContent), words: 0 }; }
        else if (!el.querySelector('p, li')) cur.words += S.tokenize(S.visibleText(el)).length;
      });
      ctx.sections.push(cur);
      ctx.sections = ctx.sections.filter(function (s) { return s.words > 0 || s.heading !== '(intro)'; });
    }

    /* ----- Dates, author, trust ----- */
    var dates = [];
    ['article:published_time', 'article:modified_time', 'og:updated_time', 'date', 'last-modified', 'dc.date'].forEach(function (k) { var v = meta(doc, k); if (DATE_RE.test(v)) dates.push({ src: k, value: v }); });
    ctx.schemaObjects.forEach(function (o) { ['datePublished', 'dateModified'].forEach(function (k) { if (typeof o[k] === 'string' && DATE_RE.test(o[k])) dates.push({ src: 'schema ' + k, value: o[k] }); }); });
    S.$$('time[datetime]', doc).slice(0, 5).forEach(function (t) { var v = t.getAttribute('datetime'); if (DATE_RE.test(v)) dates.push({ src: '<time>', value: v }); });
    ctx.dates = dates;
    var newest = null;
    dates.forEach(function (d) { var t = Date.parse(d.value); if (!isNaN(t) && (!newest || t > newest)) newest = t; });
    ctx.newestDate = newest ? new Date(newest) : null;

    var schemaAuthor = '';
    ctx.schemaObjects.forEach(function (o) {
      if (!schemaAuthor && o.author) { var a = Array.isArray(o.author) ? o.author[0] : o.author; schemaAuthor = typeof a === 'string' ? a : (a && a.name) || ''; }
    });
    var relAuthor = doc.querySelector('[rel~="author"], [itemprop="author"], .author, .byline');
    ctx.author = ctx.authorMeta || schemaAuthor || (relAuthor ? S.truncate(S.clean(relAuthor.textContent), 60) : '');

    function linkMatch(re) { return ctx.links.some(function (l) { return l.kind !== 'empty' && (re.test(l.text) || re.test(l.href || '')); }); }
    ctx.trust = {
      about: linkMatch(/\babout\b/i), contact: linkMatch(/\bcontact\b/i),
      privacy: linkMatch(/\bprivacy\b/i), terms: linkMatch(/\b(terms|conditions)\b/i)
    };

    /* ----- Keywords ----- */
    var uni = new Map(), bi = new Map(), tri = new Map();
    var w = ctx.words;
    function inc(m, k) { m.set(k, (m.get(k) || 0) + 1); }
    for (var i = 0; i < w.length; i++) {
      var a = w[i].replace(/'s$/, '');
      if (S.isKeywordToken(a)) inc(uni, a);
      if (i + 1 < w.length) {
        var b = w[i + 1].replace(/'s$/, '');
        if (S.isKeywordToken(a) && S.isKeywordToken(b)) inc(bi, a + ' ' + b);
        if (i + 2 < w.length) {
          var c = w[i + 2].replace(/'s$/, '');
          if (S.isKeywordToken(a) && S.isKeywordToken(c) && !/^\d/.test(w[i + 1])) inc(tri, a + ' ' + w[i + 1] + ' ' + c);
        }
      }
    }
    function top(m, min, n) {
      return Array.from(m.entries()).filter(function (e) { return e[1] >= min; })
        .sort(function (x, y) { return y[1] - x[1] || x[0].localeCompare(y[0]); }).slice(0, n)
        .map(function (e) { return { term: e[0], count: e[1], density: ctx.wordCount ? e[1] / ctx.wordCount * 100 : 0 }; });
    }
    ctx.kw = { uni: top(uni, 1, 15), bi: top(bi, 2, 10), tri: top(tri, 2, 10), uniqueTerms: uni.size };
    var fi = S.clean(focusInput || '').toLowerCase();
    if (fi) ctx.focus = { term: fi, auto: false };
    else if (ctx.kw.bi[0] && ctx.kw.bi[0].count >= 3) ctx.focus = { term: ctx.kw.bi[0].term, auto: true };
    else if (ctx.kw.uni[0]) ctx.focus = { term: ctx.kw.uni[0].term, auto: true };
    else ctx.focus = { term: '', auto: true };

    return ctx;
  };
})(window.SEO);
