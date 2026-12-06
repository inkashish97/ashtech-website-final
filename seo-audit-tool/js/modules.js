/* Analysis modules. Each returns { id, name, weight, desc, checks[], score }.
   A check: { id, title, status: pass|warn|crit|info, points, max, msg, details (HTML, page data escaped), md[], why, fix }.
   Checks with max 0 are informational and do not affect the score. */
(function (S) {
  'use strict';
  var esc = S.esc;

  function C(o) { return Object.assign({ status: 'info', points: 0, max: 0, msg: '', details: '', md: [], why: '', fix: '' }, o); }
  /* Nice-to-have checks: never shown as Critical, at most a Warning. */
  var SOFT = new Set(['favicon', 'freshness', 'eeat', 'passive', 'sentences', 'paragraphs', 'distribution', 'media', 'questions', 'facts', 'entity', 'linkable', 'schema-coverage', 'semantic', 'rel', 'social', 'llms', 'og-type', 'og-site', 'og-image-meta', 'tw-card', 'tw-site', 'buttons', 'link-names', 'dup-ids', 'iframes', 'tabindex', 'hours', 'reviews', 'city', 'kw-alt', 'kw-sub']);
  function finish(m) {
    var max = 0, pts = 0;
    m.checks.forEach(function (c) {
      if (c.status === 'crit' && SOFT.has(c.id)) c.status = 'warn';
      if (c.max > 0) { max += c.max; pts += S.clamp(c.points, 0, c.max); }
    });
    m.score = max ? Math.round(pts / max * 100) : null;
    m.maxPoints = max;
    return m;
  }
  function byPoints(points, max) { return points >= max ? 'pass' : (points >= max * 0.5 ? 'warn' : 'crit'); }

  /* ---------- Detail-HTML helpers (all page-derived values pass through esc) ---------- */
  var H = S.html = {};
  H.stat = function (label, value, cls) {
    return '<div class="rounded-lg bg-slate-50 border border-slate-200 px-2 py-2 text-center min-w-0"><div class="text-lg font-bold ' + (cls || 'text-slate-900') + ' break-words">' + esc(value) + '</div><div class="text-[11px] text-slate-500">' + esc(label) + '</div></div>';
  };
  H.stats = function (arr, cols) { return '<div class="grid grid-cols-2 ' + (cols >= 3 ? 'sm:grid-cols-' + cols : '') + ' gap-2">' + arr.join('') + '</div>'; };
  H.quote = function (label, text) {
    return '<div class="text-xs font-medium text-slate-500 mb-1">' + esc(label) + '</div><div class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 break-words">' + esc(text) + '</div>';
  };
  H.bar = function (len, min, max, scale) {
    var pct = Math.min(100, len / scale * 100), ok = len >= min && len <= max;
    return '<div class="mt-3"><div class="relative h-2 rounded-full bg-slate-100 overflow-hidden"><div class="absolute inset-y-0 bg-emerald-100" style="left:' + (min / scale * 100) + '%;width:' + ((max - min) / scale * 100) + '%"></div><div class="absolute inset-y-0 left-0 rounded-full ' + (ok ? 'bg-emerald-500' : 'bg-amber-500') + '" style="width:' + pct + '%"></div></div><div class="flex justify-between text-[11px] text-slate-400 mt-1"><span>0</span><span>Ideal ' + min + '–' + max + '</span><span>' + scale + '+</span></div></div>';
  };
  H.kv = function (rows) {
    return '<dl class="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-x-4 gap-y-1.5">' + rows.map(function (r) {
      return '<dt class="text-xs font-medium text-slate-500 sm:pt-0.5">' + esc(r[0]) + '</dt><dd class="break-all text-[13px] min-w-0">' + (r[1] ? esc(r[1]) : '<span class="italic text-slate-400">' + esc(r[2] || 'not set') + '</span>') + '</dd>';
    }).join('') + '</dl>';
  };
  H.list = function (title, items, fmt, limit) {
    if (!items.length) return '';
    limit = limit || 25;
    return '<div class="text-xs font-medium text-slate-500 mt-3 mb-2">' + esc(title) + '</div><ul class="divide-y divide-slate-100 border border-slate-200 rounded-lg">' +
      items.slice(0, limit).map(function (x) { return '<li class="px-3 py-2 text-xs min-w-0 break-words">' + fmt(x) + '</li>'; }).join('') +
      (items.length > limit ? '<li class="px-3 py-2 text-xs text-slate-400">…and ' + (items.length - limit) + ' more</li>' : '') + '</ul>';
  };
  H.tag = function (text, tone) {
    var tones = { red: 'bg-red-100 text-red-700', amber: 'bg-amber-100 text-amber-700', green: 'bg-emerald-100 text-emerald-700', slate: 'bg-slate-100 text-slate-600', indigo: 'bg-indigo-100 text-indigo-700' };
    return '<span class="inline-block shrink-0 text-[10px] font-bold rounded px-1.5 py-0.5 ' + (tones[tone] || tones.slate) + '">' + esc(text) + '</span>';
  };
  H.code = function (s) { return '<code class="text-[12px] text-slate-700 break-all">' + esc(s) + '</code>'; };
  H.table = function (head, rows) {
    return '<div class="overflow-x-auto -mx-1"><table class="w-full text-xs text-left min-w-[280px]"><thead><tr class="text-slate-500 border-b border-slate-200">' + head.map(function (h) { return '<th class="py-1.5 px-1 font-medium">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr class="border-b border-slate-100 align-top">' + r.map(function (c) { return '<td class="py-1.5 px-1 break-words">' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  };
  H.densityList = function (items, max) {
    if (!items.length) return '<p class="text-slate-500 italic text-xs">None found.</p>';
    max = max || items[0].count;
    return '<ul class="space-y-2">' + items.map(function (k, i) {
      return '<li class="text-xs"><div class="flex justify-between gap-2 mb-1"><span class="font-medium text-slate-800 break-all">' + (i + 1) + '. ' + esc(k.term) + '</span><span class="shrink-0 text-slate-500">' + k.count + '× · ' + k.density.toFixed(2) + '%</span></div><div class="h-1.5 rounded-full bg-slate-100"><div class="h-1.5 rounded-full bg-indigo-500" style="width:' + Math.max(3, Math.round(k.count / max * 100)) + '%"></div></div></li>';
    }).join('') + '</ul>';
  };

  var GENERIC_ANCHORS = new Set(['click here', 'click', 'here', 'read more', 'more', 'learn more', 'find out more', 'this', 'link', 'this link', 'continue', 'continue reading', 'details', 'more info', 'more information', 'go', 'see more', 'view more', 'click this']);

  /* =========================================================== ON-PAGE */
  function onPage(ctx) {
    var checks = [];

    // Title
    (function () {
      var t = ctx.title, len = t.length, pts = 15, st = 'pass', msg;
      if (!t) { pts = 0; st = 'crit'; msg = 'No <title> tag found (or it is empty).'; }
      else if (len < 30) { pts = 8; st = 'warn'; msg = 'Title is too short: ' + len + ' characters (aim for 30–60).'; }
      else if (len > 60) { pts = 8; st = 'warn'; msg = 'Title is too long: ' + len + ' characters (aim for 30–60); Google will likely cut it off.'; }
      else msg = 'Title length is ideal: ' + len + ' characters.';
      if (ctx.titleCount > 1) { pts = Math.max(0, pts - 3); if (st === 'pass') st = 'warn'; msg += ' Found ' + ctx.titleCount + ' <title> tags; keep exactly one.'; }
      checks.push(C({ id: 'title', title: 'Title tag', status: st, points: pts, max: 15, msg: msg,
        details: t ? H.quote('Current title (' + len + ' chars)', t) + H.bar(len, 30, 60, 80) : '',
        md: t ? ['Current title (' + len + ' chars): "' + S.mdEsc(t) + '"'] : [],
        why: 'The title is the blue clickable headline in Google and the text on the browser tab. It is one of the strongest on-page signals of what the page is about and strongly affects whether people click.',
        fix: 'Write one unique title of 30–60 characters. Put the main keyword near the start, describe the page honestly and end with the brand, e.g. "Emergency Plumber in Leeds, 24/7 Call-Outs | Brightline".' }));
    })();

    // Meta description
    (function () {
      var d = ctx.desc, len = d.length, pts = 15, st = 'pass', msg;
      if (!d) { pts = 0; st = 'crit'; msg = 'No meta description found (or it is empty).'; }
      else if (len < 70) { pts = 8; st = 'warn'; msg = 'Meta description is too short: ' + len + ' characters (aim for 70–160).'; }
      else if (len > 160) { pts = 8; st = 'warn'; msg = 'Meta description is too long: ' + len + ' characters (aim for 70–160); it will be truncated.'; }
      else msg = 'Meta description length is ideal: ' + len + ' characters.';
      if (ctx.descCount > 1) { pts = Math.max(0, pts - 3); if (st === 'pass') st = 'warn'; msg += ' Found ' + ctx.descCount + ' description tags; keep one.'; }
      checks.push(C({ id: 'meta', title: 'Meta description', status: st, points: pts, max: 15, msg: msg,
        details: d ? H.quote('Current description (' + len + ' chars)', d) + H.bar(len, 70, 160, 200) : '',
        md: d ? ['Current description (' + len + ' chars): "' + S.mdEsc(d) + '"'] : [],
        why: 'Google often shows the meta description as the snippet under your title. It does not directly change rankings, but a clear, persuasive snippet earns more clicks from the same position.',
        fix: 'Add <meta name="description" content="…"> with 70–160 characters: what the visitor gets, the main keyword used naturally, and a reason to click (price, speed, guarantee).' }));
    })();

    // Headings
    (function () {
      var list = ctx.headings, h1 = ctx.h1s, pts = 15, notes = [], st;
      if (!h1.length) { pts -= 10; notes.push({ s: 'crit', t: 'No H1 heading found.' }); }
      else if (h1.length > 1) { pts -= 6; notes.push({ s: 'warn', t: 'Found ' + h1.length + ' H1 headings; use exactly one.' }); }
      if (h1.some(function (h) { return !h.text; })) { pts -= 2; notes.push({ s: 'warn', t: 'An H1 is empty.' }); }
      var skips = [];
      for (var i = 1; i < list.length; i++) if (list[i].level > list[i - 1].level + 1) skips.push('H' + list[i - 1].level + '→H' + list[i].level + ' ("' + S.truncate(list[i].text || '(empty)', 40) + '")');
      if (skips.length) { pts -= 3; notes.push({ s: 'warn', t: 'Skipped heading levels: ' + skips.slice(0, 3).join('; ') + (skips.length > 3 ? ' (+' + (skips.length - 3) + ' more)' : '') + '.' }); }
      var h2 = list.filter(function (h) { return h.level === 2; }).length;
      if (list.length && !h2) { pts -= 2; notes.push({ s: 'warn', t: 'No H2 subheadings.' }); }
      pts = Math.max(0, pts);
      st = notes.some(function (n) { return n.s === 'crit'; }) ? 'crit' : (notes.length ? 'warn' : 'pass');
      var msg = notes.length ? notes.map(function (n) { return n.t; }).join(' ') : 'One H1 ("' + S.truncate(h1[0].text, 70) + '") and ' + S.plural(h2, 'H2 subheading') + ', in a logical order.';
      var tree = list.filter(function (h) { return h.level <= 3; });
      var colors = { 1: 'indigo', 2: 'slate', 3: 'slate' }, pad = { 1: '', 2: 'pl-4 sm:pl-6', 3: 'pl-8 sm:pl-12' };
      checks.push(C({ id: 'headings', title: 'Headings structure', status: st, points: pts, max: 15, msg: msg,
        details: tree.length ? '<div class="text-xs font-medium text-slate-500 mb-2">Heading outline (H1–H3)</div><ul class="space-y-1">' + tree.map(function (h) {
          return '<li class="flex items-start gap-2 ' + pad[h.level] + '">' + H.tag('H' + h.level, colors[h.level]) + '<span class="min-w-0 break-words ' + (h.text ? '' : 'italic text-slate-400') + '">' + esc(h.text ? S.truncate(h.text, 120) : '(empty heading)') + '</span></li>';
        }).join('') + '</ul>' : '<p class="text-slate-500 italic">No H1–H3 headings on this page.</p>',
        md: tree.map(function (h) { return '  '.repeat(h.level - 1) + '- H' + h.level + ': ' + S.mdEsc(S.truncate(h.text || '(empty)', 120)); }),
        why: 'Headings are the outline of the page. Google uses the H1 for the main topic and H2/H3s for sub-topics, and screen-reader users navigate by them. Missing or multiple H1s and skipped levels blur that outline.',
        fix: 'Use one H1 that states the topic (usually close to the title). Organise sections with H2s and sub-points with H3s, in order. Never use headings just to make text big; style with CSS instead.' }));
    })();

    // Image alt
    (function () {
      var imgs = ctx.images, total = imgs.length;
      var missing = imgs.filter(function (i) { return i.alt === null; }), empty = imgs.filter(function (i) { return i.alt !== null && !S.clean(i.alt); });
      var bad = missing.length + empty.length, pts = total ? Math.round(15 * (total - bad) / total) : 15;
      var st = !bad ? 'pass' : (bad / total > 0.5 ? 'crit' : 'warn');
      var msg = !total ? 'No images on the page.' : (!bad ? 'All ' + S.plural(total, 'image') + ' have alt text.' : bad + ' of ' + total + ' images need alt text (' + missing.length + ' missing, ' + empty.length + ' empty).');
      var rows = missing.map(function (i) { return { src: i.src, why: 'Missing alt' }; }).concat(empty.map(function (i) { return { src: i.src, why: 'Empty alt' }; }));
      checks.push(C({ id: 'alt', title: 'Image alt text', status: st, points: pts, max: 15, msg: msg,
        details: H.stats([H.stat('Total images', total), H.stat('Missing alt', missing.length, missing.length ? 'text-red-600' : ''), H.stat('Empty alt', empty.length, empty.length ? 'text-amber-600' : '')], 3) +
          H.list('Images to fix', rows, function (r) { return '<div class="flex items-start gap-2">' + H.tag(r.why, r.why === 'Missing alt' ? 'red' : 'amber') + H.code(r.src) + '</div>'; }),
        md: rows.map(function (r) { return '- ' + r.why + ': `' + String(r.src).replace(/`/g, "'") + '`'; }),
        why: 'Search engines cannot see pictures; they read the alt attribute. Good alt text helps images rank in Google Images, adds topical relevance and is essential for blind visitors using screen readers.',
        fix: 'Give every meaningful image a short, specific alt, e.g. alt="Plumber fitting a combi boiler in a kitchen". Use alt="" only for purely decorative images.' }));
    })();

    // URL structure
    (function () {
      var raw = ctx.urlForChecks;
      if (!raw) {
        checks.push(C({ id: 'url', title: 'URL structure', msg: 'No page URL available (pasted HTML without canonical or og:url), so the URL could not be checked.', why: 'Short, readable URLs are easier to share and give users and search engines a preview of the topic.', fix: 'Audit via URL, or include a canonical tag in the pasted HTML.' }));
        return;
      }
      var u = S.absUrl(raw); var issues = [];
      if (u) {
        if (u.href.length > 100) issues.push('URL is long (' + u.href.length + ' characters; aim under 75)');
        else if (u.href.length > 75) issues.push('URL is a little long (' + u.href.length + ' characters; aim under 75)');
        if (/_/.test(u.pathname)) issues.push('uses underscores (use hyphens to separate words)');
        if (/[A-Z]/.test(u.pathname)) issues.push('contains uppercase letters (can cause duplicate URLs)');
        var params = Array.from(new URLSearchParams(u.search).keys());
        if (params.length) issues.push('has query parameters (' + params.join(', ') + ')');
        if (u.pathname.split('/').filter(Boolean).length > 4) issues.push('is nested more than 4 folders deep');
        if (/\.(php|aspx?|jsp|cfm)$/i.test(u.pathname)) issues.push('exposes a file extension');
        if (/%20|\s/.test(u.pathname)) issues.push('contains spaces');
      }
      var pts = Math.max(0, 10 - issues.length * 2);
      checks.push(C({ id: 'url', title: 'URL structure', status: issues.length ? (pts <= 4 ? 'crit' : 'warn') : 'pass', points: pts, max: 10,
        msg: issues.length ? 'The URL ' + issues.join('; ') + '.' : 'Clean, readable URL.',
        details: H.kv([['URL checked', raw]]), md: ['URL: ' + raw],
        why: 'Short, lowercase, hyphenated URLs are easier to read, share and remember, and they hint at the topic before anyone clicks. Parameters and mixed case can create duplicate versions of the same page.',
        fix: 'Use lowercase words separated by hyphens that describe the page, e.g. /emergency-plumber-leeds/. Avoid parameters for indexable pages and keep folders shallow. Redirect old URLs with 301s if you change them.' }));
    })();

    // Title vs H1
    (function () {
      if (!ctx.title || !ctx.h1s.length) return;
      var tw = new Set(S.tokenize(ctx.title).filter(S.isKeywordToken));
      var shared = S.tokenize(ctx.h1s[0].text).filter(function (w) { return S.isKeywordToken(w) && tw.has(w); });
      checks.push(C({ id: 'title-h1', title: 'Title and H1 alignment', status: shared.length ? 'pass' : 'warn', points: shared.length ? 5 : 2, max: 5,
        msg: shared.length ? 'Title and H1 share key words (' + Array.from(new Set(shared)).slice(0, 4).join(', ') + ').' : 'The title and the H1 have no meaningful words in common.',
        why: 'When the title and main heading agree, Google is more confident about the topic and visitors see that the page matches what they clicked.',
        fix: 'Make the H1 a natural variation of the title that keeps the main keyword.' }));
    })();

    // Favicon
    checks.push(C({ id: 'favicon', title: 'Favicon', status: ctx.favicon ? 'pass' : 'warn', points: ctx.favicon ? 5 : 0, max: 5,
      msg: ctx.favicon ? 'A favicon is declared.' : 'No favicon <link> found in the HTML.',
      why: 'Google shows the favicon next to your result on mobile and desktop. A missing or generic icon makes the listing look less trustworthy.',
      fix: 'Add <link rel="icon" href="/favicon.svg"> (or .png/.ico, at least 48×48) to every page.' }));

    if (ctx.metaKeywords) {
      checks.push(C({ id: 'metakw', title: 'Meta keywords tag', msg: 'A meta keywords tag is present: "' + S.truncate(ctx.metaKeywords, 120) + '". Google ignores it.',
        why: 'Search engines have ignored meta keywords for over a decade. It does no harm to rankings but reveals your target terms to competitors.',
        fix: 'You can safely remove it.' }));
    }
    return finish({ id: 'onpage', name: 'On-Page SEO', weight: 20, desc: 'Titles, descriptions, headings, image alt text and URLs: the core signals on the page itself.', checks: checks });
  }

  /* =========================================================== TECHNICAL */
  function technical(ctx) {
    var checks = [], ext = ctx.external, isUrl = ctx.source === 'url';
    var u = S.absUrl(ctx.urlForChecks);

    // HTTPS
    if (u) {
      var https = u.protocol === 'https:';
      checks.push(C({ id: 'https', title: 'HTTPS', status: https ? 'pass' : 'crit', points: https ? 10 : 0, max: 10,
        msg: https ? 'The page is served over HTTPS.' : 'The page URL uses insecure HTTP.',
        why: 'HTTPS is a confirmed Google ranking signal, and browsers label HTTP pages "Not secure", which scares visitors away.',
        fix: 'Install an SSL certificate (free with Let\'s Encrypt or your host), redirect all HTTP URLs to HTTPS with 301s and update internal links.' }));
    } else {
      checks.push(C({ id: 'https', title: 'HTTPS', msg: 'No URL available to check the protocol (pasted HTML).', why: 'HTTPS is a ranking signal and a trust signal.', fix: 'Audit via URL to check it.' }));
    }

    // Server response (only with the local helper)
    (function () {
      if (!isUrl) return;
      var resp = ext.response;
      var why = 'How the server answers decides how fast and reliably Google can crawl the page. Slow responses delay everything else, redirect chains waste crawl budget and leak link value, and uncompressed HTML is slower on mobile.';
      if (!resp) {
        checks.push(C({ id: 'response', title: 'Server response', msg: 'Status code, redirects, response time and headers are measured when pages are fetched directly (on the ASHTECH website, or locally with python3 server.py); this audit used a public proxy or pasted HTML. Not scored.', why: why }));
        return;
      }
      var h = resp.headers || {}, pts = 10, notes = [], st = 'pass';
      var hops = resp.redirects.length;
      if (hops >= 2) { pts -= 3; st = 'warn'; notes.push('redirect chain of ' + hops + ' hops before the final page'); }
      if (resp.timeMs > 1800) { pts -= 6; st = 'crit'; notes.push('slow server response: ' + resp.timeMs + ' ms to first byte'); }
      else if (resp.timeMs > 800) { pts -= 3; if (st === 'pass') st = 'warn'; notes.push('server response of ' + resp.timeMs + ' ms (aim under 800 ms)'); }
      var compressed = /gzip|br|deflate|zstd/.test(resp.encoding || h['content-encoding'] || '');
      if (!compressed && resp.bytes > 1400) { pts -= 2; if (st === 'pass') st = 'warn'; notes.push('HTML is not compressed (gzip/brotli)'); }
      var https = /^https:/i.test(resp.finalUrl);
      if (https && !h['strict-transport-security']) { pts -= 1; if (st === 'pass') st = 'warn'; notes.push('no HSTS header'); }
      var chain = resp.redirects.map(function (r) { return r.status + ' ' + r.url; }).concat([resp.status + ' ' + resp.finalUrl]);
      checks.push(C({ id: 'response', title: 'Server response', status: st, points: Math.max(0, pts), max: 10,
        msg: 'HTTP ' + resp.status + ' in ' + resp.timeMs + ' ms' + (hops ? ' after ' + S.plural(hops, 'redirect') : '') + '. ' + (notes.length ? 'Issues: ' + notes.join('; ') + '.' : 'Fast, direct and compressed.'),
        details: H.kv([['Final URL', resp.finalUrl], ['Response time (TTFB)', resp.timeMs + ' ms'], ['HTML size', Math.round(resp.bytes / 1024) + ' KB' + (resp.truncated ? ' (truncated at 10 MB)' : '') + (resp.encoding ? ' (' + resp.encoding + ')' : ' (uncompressed)')], ['Server', h.server], ['Cache-Control', h['cache-control']], ['HSTS', h['strict-transport-security']], ['Last-Modified', h['last-modified']]]) +
          H.list('Redirect chain', hops ? chain : [], function (x) { return H.code(x); }),
        md: ['HTTP ' + resp.status + ', ' + resp.timeMs + ' ms, ' + hops + ' redirects, encoding ' + (resp.encoding || 'none')].concat(hops ? chain.map(function (x) { return '- ' + x; }) : []),
        why: why,
        fix: 'Aim for under 800 ms to first byte (better hosting, page caching, a CDN). Link straight to final URLs so there is at most one redirect. Enable gzip or Brotli compression, and send Strict-Transport-Security on HTTPS sites.' }));
    })();

    // Indexability
    (function () {
      var resp = ext.response, xrt = resp && resp.headers ? String(resp.headers['x-robots-tag'] || '').toLowerCase() : '';
      var all = ctx.robots + ',' + ctx.googlebot, pts = 15, notes = [], st = 'pass';
      if (/\b(noindex|none)\b/.test(all)) { pts -= 12; st = 'crit'; notes.push('Meta robots contains "noindex": Google is told NOT to show this page.'); }
      if (/\bnofollow\b/.test(all)) { pts -= 3; if (st === 'pass') st = 'warn'; notes.push('Meta robots contains "nofollow": links on this page are not followed.'); }
      if (/\b(noindex|none)\b/.test(xrt)) { pts = Math.min(pts, 3); st = 'crit'; notes.push('The X-Robots-Tag HTTP header contains "noindex": the server tells Google NOT to index this page.'); }
      else if (/\bnofollow\b/.test(xrt) && !/\bnofollow\b/.test(all)) { pts -= 3; if (st === 'pass') st = 'warn'; notes.push('The X-Robots-Tag header contains "nofollow".'); }
      var r = ext.robots;
      if (r && r.ok && u) {
        var g = S.robotsCheck(r.parsed, 'googlebot', u.pathname + u.search);
        if (!g.allowed) { pts = 0; st = 'crit'; notes.push('robots.txt blocks Googlebot from crawling this URL.'); }
      }
      checks.push(C({ id: 'indexable', title: 'Indexability', status: st, points: Math.max(0, pts), max: 15,
        msg: notes.length ? notes.join(' ') : 'The page can be indexed: no noindex directive' + (r && r.ok ? ' and robots.txt allows Googlebot.' : '.') ,
        details: H.kv([['meta robots', ctx.robots, 'not set (index, follow)'], ['meta googlebot', ctx.googlebot, 'not set']].concat(resp ? [['X-Robots-Tag header', xrt, 'not sent']] : [])) +
          (resp ? '' : '<p class="text-xs text-slate-400 mt-2">X-Robots-Tag HTTP headers can only be read when the page is fetched directly, not through a public proxy.</p>'),
        md: ['Meta robots: ' + (ctx.robots || 'not set')],
        why: 'If a page is set to noindex, or blocked in robots.txt, it cannot appear in Google at all, no matter how good it is. Leftover noindex tags from staging sites are one of the most common, costly mistakes.',
        fix: 'Remove "noindex" from the robots meta tag on pages you want found, and make sure robots.txt does not Disallow them. Keep noindex only for thank-you, account or admin pages.' }));
    })();

    // Canonical
    (function () {
      var c = ctx.canonical, pts = 10, st = 'pass', msg;
      if (!c) { pts = 6; st = 'warn'; msg = 'No canonical tag found.'; }
      else if (ctx.canonicalCount > 1) { pts = 2; st = 'crit'; msg = ctx.canonicalCount + ' canonical tags found; Google may ignore them all.'; }
      else if (!/^https?:\/\//i.test(c)) { pts = 8; st = 'warn'; msg = 'Canonical is relative (' + c + '); use a full absolute URL.'; }
      else {
        msg = 'Canonical URL is set.';
        if (isUrl) {
          var norm = function (x) { var v = S.absUrl(x); return v ? (S.hostKey(v.hostname) + v.pathname.replace(/\/$/, '') + v.search).toLowerCase() : x; };
          if (norm(c) !== norm(ctx.pageUrl)) { pts = 7; st = 'warn'; msg = 'Canonical points to a different URL, so this page asks Google to rank another one instead.'; }
          else msg = 'Canonical is self-referencing.';
        }
      }
      checks.push(C({ id: 'canonical', title: 'Canonical tag', status: st, points: pts, max: 10, msg: msg,
        details: H.kv([['rel="canonical"', c]]), md: ['Canonical: ' + (c || 'not set')],
        why: 'The canonical tag tells Google which URL is the official version when the same content is reachable at several addresses (tracking parameters, www vs non-www, http vs https), so ranking signals are not split.',
        fix: 'Add <link rel="canonical" href="https://yourdomain.com/this-page/"> with the full preferred URL, normally the page\'s own clean URL.' }));
    })();

    // robots.txt
    (function () {
      var r = ext.robots;
      if (!isUrl) { checks.push(C({ id: 'robots', title: 'robots.txt', msg: 'Checked only when you audit via URL.', why: 'robots.txt controls which parts of the site crawlers may visit.', fix: 'Use the "Audit via URL" tab.' })); return; }
      if (!r || r.loading) { checks.push(C({ id: 'robots', title: 'robots.txt', msg: 'Fetching robots.txt…', loading: true })); return; }
      if (!r.ok && r.unreachable) { checks.push(C({ id: 'robots', title: 'robots.txt', msg: 'Could not check robots.txt: the CORS proxies did not respond (' + S.truncate(r.error, 160) + '). Not scored. Open ' + r.url + ' in your browser to check it, or try again later.', why: 'robots.txt controls which parts of the site crawlers may visit.' })); return; }
      if (!r.ok) {
        checks.push(C({ id: 'robots', title: 'robots.txt', status: 'warn', points: 5, max: 10, msg: 'No robots.txt found at ' + r.url + ' (' + r.error + ').',
          why: 'Without robots.txt, crawlers assume everything is allowed, which is fine, but you lose a simple way to point them to your sitemap and keep them out of junk URLs.',
          fix: 'Create /robots.txt with at least:\nUser-agent: *\nAllow: /\nSitemap: https://yourdomain.com/sitemap.xml' }));
        return;
      }
      var p = r.parsed, pts = 10, notes = [], st = 'pass';
      var star = S.robotsCheck(p, '*', '/');
      if (!star.allowed) { pts = 2; st = 'crit'; notes.push('"Disallow: /" blocks all crawlers from the whole site.'); }
      if (!p.sitemaps.length) { pts -= 2; if (st === 'pass') st = 'warn'; notes.push('No Sitemap: line.'); }
      checks.push(C({ id: 'robots', title: 'robots.txt', status: st, points: Math.max(0, pts), max: 10,
        msg: notes.length ? notes.join(' ') : 'robots.txt found, allows crawling and lists ' + S.plural(p.sitemaps.length, 'sitemap') + '.',
        details: '<pre class="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 max-h-64 overflow-auto whitespace-pre-wrap break-words">' + esc(r.text.slice(0, 4000)) + (r.text.length > 4000 ? '\n…' : '') + '</pre>',
        md: ['robots.txt: ' + p.groups.length + ' groups, ' + p.sitemaps.length + ' sitemap lines'],
        why: 'robots.txt tells crawlers which areas they may visit. A single wrong line ("Disallow: /") can remove a whole site from Google. Listing the sitemap there helps every search engine find all your pages.',
        fix: 'Keep robots.txt minimal: block only private areas (e.g. /wp-admin/), never the whole site, and add a "Sitemap: https://…/sitemap.xml" line.' }));
    })();

    // Sitemap
    (function () {
      var s = ext.sitemap;
      if (!isUrl) { checks.push(C({ id: 'sitemap', title: 'XML sitemap', msg: 'Checked only when you audit via URL.', why: 'Sitemaps help search engines discover every page.', fix: 'Use the "Audit via URL" tab.' })); return; }
      if (!s || s.loading) { checks.push(C({ id: 'sitemap', title: 'XML sitemap', msg: 'Looking for an XML sitemap…', loading: true })); return; }
      if (!s.ok && s.unreachable) { checks.push(C({ id: 'sitemap', title: 'XML sitemap', msg: 'Could not check for a sitemap: the CORS proxies did not respond. Not scored; try again later or open /sitemap.xml in your browser.', why: 'Sitemaps help search engines discover every page.' })); return; }
      if (!s.ok) {
        checks.push(C({ id: 'sitemap', title: 'XML sitemap', status: 'warn', points: 3, max: 10, msg: 'No XML sitemap found (tried ' + s.tried.join(', ') + ').',
          why: 'A sitemap lists every page you want indexed, helping Google find new and deep pages faster, especially on new sites with few links.',
          fix: 'Generate a sitemap (most CMSs and SEO plugins do this automatically), publish it at /sitemap.xml, reference it in robots.txt and submit it in Google Search Console.' }));
        return;
      }
      var pts = 10, notes = [], st = 'pass';
      if (s.type === 'urlset' && s.count === 0) { pts = 4; st = 'warn'; notes.push('The sitemap is empty.'); }
      if (s.type === 'urlset' && s.count && s.lastmodPct < 50) { pts -= 2; if (st === 'pass') st = 'warn'; notes.push('Only ' + s.lastmodPct + '% of URLs have a <lastmod> date.'); }
      if (s.type === 'urlset' && s.count && s.containsPage === false) { pts -= 2; if (st === 'pass') st = 'warn'; notes.push('This page is not listed in the sitemap.'); }
      checks.push(C({ id: 'sitemap', title: 'XML sitemap', status: st, points: Math.max(0, pts), max: 10,
        msg: (s.type === 'sitemapindex' ? 'Sitemap index with ' + S.plural(s.count, 'child sitemap') : 'Sitemap with ' + S.plural(s.count, 'URL')) + ' found at ' + s.url + '.' + (notes.length ? ' ' + notes.join(' ') : ''),
        details: H.kv([['Sitemap URL', s.url], ['Type', s.type === 'sitemapindex' ? 'Sitemap index' : 'URL set'], ['Entries', String(s.count)], ['With lastmod', s.type === 'urlset' ? s.lastmodPct + '%' : 'n/a']]) +
          H.list('First entries', s.sample, function (x) { return H.code(x); }, 10),
        md: ['Sitemap: ' + s.url + ' (' + s.count + ' entries)'],
        why: 'A sitemap lists every page you want indexed with its last-modified date, so Google finds new and updated pages quickly.',
        fix: 'Keep the sitemap automatic, include only indexable 200-status canonical URLs, add <lastmod> dates and submit it in Google Search Console.' }));
    })();

    // Mobile & HTML basics
    (function () {
      var items = [], pts = 0;
      var vpOk = /width\s*=\s*device-width/.test(ctx.viewport);
      if (vpOk) pts += 4; else items.push(ctx.viewport ? 'viewport does not set width=device-width' : 'no viewport meta tag (page will not scale on phones)');
      if (ctx.hasDoctype) pts += 2; else items.push('missing <!DOCTYPE html>');
      if (ctx.charset) pts += 2; else items.push('no character encoding declared');
      if (ctx.lang) pts += 2; else items.push('no lang attribute on <html>');
      checks.push(C({ id: 'basics', title: 'Mobile & HTML basics', status: !vpOk ? 'crit' : (items.length ? 'warn' : 'pass'), points: pts, max: 10,
        msg: items.length ? 'Issues: ' + items.join('; ') + '.' : 'Viewport, doctype, charset and language are all set.',
        details: H.kv([['viewport', ctx.viewport], ['doctype', ctx.hasDoctype ? 'HTML5' : ''], ['charset', ctx.charset], ['lang', ctx.lang]]),
        why: 'Google indexes the mobile version of your site first. Without a proper viewport the page renders as a tiny desktop page on phones. Doctype, charset and lang help browsers and search engines read the page correctly.',
        fix: 'Add <!DOCTYPE html>, <html lang="en">, <meta charset="utf-8"> and <meta name="viewport" content="width=device-width, initial-scale=1"> to every page.' }));
    })();

    // Render-blocking
    (function () {
      var sync = ctx.scripts.filter(function (s) { return s.inHead && s.src && !s.async && !s.defer && s.type !== 'module' && !/json|template|text\/plain/.test(s.type); });
      var css = ctx.stylesheets.filter(function (s) { return s.inHead && s.media !== 'print'; });
      var pts = 10 - Math.min(6, sync.length * 2) - (css.length > 3 ? 2 : 0);
      checks.push(C({ id: 'blocking', title: 'Render-blocking resources', status: byPoints(pts, 10), points: Math.max(0, pts), max: 10,
        msg: S.plural(sync.length, 'synchronous script') + ' and ' + S.plural(css.length, 'stylesheet') + ' in <head> block the first paint.',
        details: H.list('Blocking scripts in <head>', sync, function (s) { return H.code(s.src); }) + H.list('Stylesheets in <head>', css, function (s) { return H.code(s.href); }),
        md: sync.map(function (s) { return '- Blocking script: ' + s.src; }),
        why: 'Scripts in the <head> without async or defer stop the browser from drawing anything until they download and run. That slows Largest Contentful Paint, a Core Web Vital that affects rankings.',
        fix: 'Add defer (or async for independent scripts like analytics) to script tags, move non-critical scripts to the end of <body>, and combine or inline critical CSS.' }));
    })();

    // Image optimisation
    (function () {
      var imgs = ctx.images.filter(function (i) { return i.src !== '(no src)'; });
      if (!imgs.length) { checks.push(C({ id: 'imgopt', title: 'Image optimisation', status: 'pass', msg: 'No images to optimise.' })); return; }
      var noDims = imgs.filter(function (i) { return !i.width || !i.height; });
      var lazyCandidates = imgs.slice(2), notLazy = lazyCandidates.filter(function (i) { return i.loading !== 'lazy'; });
      var modern = imgs.filter(function (i) { return /\.(webp|avif|svg)(\?|#|$)/i.test(i.src) || i.responsive; });
      var pts = 10;
      if (noDims.length) pts -= Math.min(4, Math.ceil(noDims.length / imgs.length * 4));
      if (lazyCandidates.length && notLazy.length / lazyCandidates.length > 0.5) pts -= 3;
      if (modern.length / imgs.length < 0.5) pts -= 3;
      var notes = [];
      if (noDims.length) notes.push(noDims.length + ' of ' + imgs.length + ' images have no width/height (causes layout shift)');
      if (lazyCandidates.length && notLazy.length) notes.push(notLazy.length + ' below-the-fold images are not lazy-loaded');
      if (modern.length / imgs.length < 0.5) notes.push('only ' + modern.length + ' of ' + imgs.length + ' use WebP/AVIF/SVG or responsive srcset');
      checks.push(C({ id: 'imgopt', title: 'Image optimisation', status: byPoints(pts, 10), points: Math.max(0, pts), max: 10,
        msg: notes.length ? S.truncate(notes.join('; '), 400) + '.' : 'Images have dimensions, lazy loading and modern formats.',
        details: H.stats([H.stat('Images', imgs.length), H.stat('No dimensions', noDims.length, noDims.length ? 'text-amber-600' : ''), H.stat('Not lazy (below fold)', notLazy.length), H.stat('Modern / responsive', modern.length)], 4) +
          H.list('Images without width/height', noDims, function (i) { return H.code(i.src); }, 10),
        md: notes,
        why: 'Images are usually the heaviest part of a page. Missing dimensions make the layout jump while loading (Cumulative Layout Shift), and large JPEG/PNG files slow Largest Contentful Paint, both Core Web Vitals.',
        fix: 'Set width and height on every <img>, add loading="lazy" to images below the first screen, serve WebP or AVIF with srcset sizes, and compress images before uploading.' }));
    })();

    // Page weight & DOM
    (function () {
      var kb = Math.round(ctx.htmlBytes / 1024), dom = ctx.domCount;
      var inlineJs = ctx.scripts.reduce(function (s, x) { return s + x.inlineLen; }, 0);
      var pts = 10, notes = [];
      if (kb > 500) { pts -= 5; notes.push('HTML is very large (' + kb + ' KB)'); } else if (kb > 150) { pts -= 2; notes.push('HTML is large (' + kb + ' KB)'); }
      if (dom > 3000) { pts -= 4; notes.push('very large DOM (' + dom + ' elements)'); } else if (dom > 1500) { pts -= 2; notes.push('large DOM (' + dom + ' elements)'); }
      if (inlineJs > 100000) { pts -= 2; notes.push(Math.round(inlineJs / 1024) + ' KB of inline JavaScript'); }
      checks.push(C({ id: 'weight', title: 'Page weight & DOM size', status: byPoints(pts, 10), points: Math.max(0, pts), max: 10,
        msg: notes.length ? notes.join('; ') + '.' : 'HTML size (' + kb + ' KB) and DOM size (' + dom + ' elements) are healthy.',
        details: H.stats([H.stat('HTML size', kb + ' KB'), H.stat('DOM elements', dom), H.stat('Scripts', ctx.scripts.length), H.stat('Inline JS', Math.round(inlineJs / 1024) + ' KB')], 4),
        md: ['HTML ' + kb + ' KB, ' + dom + ' DOM elements, ' + ctx.scripts.length + ' scripts'],
        why: 'Heavy HTML and very large DOMs take longer to download, parse and render, especially on mid-range phones, which hurts speed metrics and crawl efficiency.',
        fix: 'Remove unused page-builder wrappers and hidden markup, paginate very long lists, and move large inline scripts into cached external files.' }));
    })();

    // Mixed content
    if (u && u.protocol === 'https:') {
      var mixed = ctx.resourceUrls.filter(function (x) { return /^http:\/\//i.test(x); });
      checks.push(C({ id: 'mixed', title: 'Mixed content', status: mixed.length ? 'crit' : 'pass', points: mixed.length ? 0 : 5, max: 5,
        msg: mixed.length ? S.plural(mixed.length, 'resource') + ' loaded over insecure HTTP on an HTTPS page.' : 'No insecure HTTP resources on this HTTPS page.',
        details: H.list('Insecure resources', mixed, function (x) { return H.code(x); }), md: mixed.map(function (x) { return '- ' + x; }),
        why: 'Browsers block or warn about HTTP files on HTTPS pages, breaking images or scripts and removing the padlock.',
        fix: 'Change every resource URL to https:// (or a relative URL) and make sure those files are available over HTTPS.' }));
    }

    // hreflang
    if (ctx.hreflang.length) {
      var bad = ctx.hreflang.filter(function (h) { return !/^([a-z]{2,3}(-[a-z0-9]{2,4})?|x-default)$/i.test(h.lang) || !/^https?:\/\//i.test(h.href); });
      var selfRef = u && ctx.hreflang.some(function (h) { var v = S.absUrl(h.href); return v && v.pathname === u.pathname && S.hostKey(v.hostname) === S.hostKey(u.hostname); });
      var hp = 5 - (bad.length ? 3 : 0) - (u && !selfRef ? 1 : 0);
      checks.push(C({ id: 'hreflang', title: 'hreflang (international)', status: byPoints(hp, 5), points: Math.max(0, hp), max: 5,
        msg: S.plural(ctx.hreflang.length, 'hreflang link') + (bad.length ? ', ' + bad.length + ' with invalid codes or relative URLs' : ', all valid') + (u && !selfRef ? '; no self-referencing entry' : '') + '.',
        details: H.table(['Language', 'URL'], ctx.hreflang.map(function (h) { return [esc(h.lang), H.code(h.href)]; })),
        why: 'hreflang tells Google which language or country version to show each searcher, preventing the wrong version from ranking.',
        fix: 'Use valid ISO codes (en, en-GB, x-default), absolute URLs, include a self-reference, and make every version link back to the others.' }));
    }

    // PageSpeed
    (function () {
      var p = ext.psi;
      var why = 'Google uses page experience, including Core Web Vitals, as a ranking factor, and slow pages lose visitors: the chance of a bounce rises sharply as load time goes from 1 to 3 seconds.';
      if (!isUrl) { checks.push(C({ id: 'psi', title: 'PageSpeed performance', msg: 'Google PageSpeed runs only when you audit via URL.', why: why })); return; }
      if (!p || p.disabled) { checks.push(C({ id: 'psi', title: 'PageSpeed performance', msg: 'PageSpeed Insights is turned off in Settings.', why: why })); return; }
      if (p.loading) { checks.push(C({ id: 'psi', title: 'PageSpeed performance', msg: 'Running Google PageSpeed Insights (' + p.strategy + '). This usually takes 20–60 seconds…', loading: true })); return; }
      if (p.error) { checks.push(C({ id: 'psi', title: 'PageSpeed performance', msg: 'PageSpeed Insights could not run: ' + p.error, why: why, fix: 'Google limits keyless requests. Add a free PageSpeed API key in Settings, or try again in a minute.' })); return; }
      var d = p.data, perf = d.scores.performance;
      checks.push(C({ id: 'psi', title: 'PageSpeed performance (' + p.strategy + ')', status: perf >= 90 ? 'pass' : (perf >= 50 ? 'warn' : 'crit'), points: Math.round(perf / 100 * 15), max: 15,
        msg: 'Lighthouse performance score ' + perf + '/100 on ' + p.strategy + '.' + (d.opportunities.length ? ' Biggest win: ' + d.opportunities[0].title + (d.opportunities[0].display ? ' (' + d.opportunities[0].display + ')' : '') + '.' : ''),
        details: S.psiPanel(d), md: ['Performance ' + perf + ', Accessibility ' + d.scores.accessibility + ', Best practices ' + d.scores['best-practices'] + ', SEO ' + d.scores.seo].concat(d.opportunities.map(function (o) { return '- ' + o.title + (o.display ? ' (' + o.display + ')' : ''); })),
        why: why,
        fix: 'Work through the opportunities listed: compress and resize images, defer unused JavaScript, use a CDN and caching, and reduce third-party scripts (chat widgets, trackers).' }));
      var cwv = d.cwv, good = 0, parts = [];
      cwv.forEach(function (m) { if (m.rating === 'good') good++; parts.push(m.name + ' ' + m.display + ' (' + m.rating.replace('-', ' ') + ')'); });
      checks.push(C({ id: 'cwv', title: 'Core Web Vitals', status: good === cwv.length ? 'pass' : (good >= cwv.length - 1 ? 'warn' : 'crit'), points: Math.round(good / Math.max(1, cwv.length) * 10), max: 10,
        msg: (d.field ? 'Real-user data (Chrome UX Report): ' : 'Lab data (no real-user data available yet): ') + parts.join('; ') + '.',
        why: 'Core Web Vitals measure loading (LCP), interactivity (INP, or TBT in the lab) and visual stability (CLS). Google uses them in rankings and they map directly to how fast the site feels.',
        fix: 'LCP: optimise the hero image and server response. INP/TBT: break up long JavaScript tasks and remove unused scripts. CLS: set image dimensions and reserve space for ads and embeds.' }));
    })();

    return finish({ id: 'technical', name: 'Technical SEO', weight: 20, desc: 'Crawlability, indexability, robots.txt, sitemap, HTTPS, speed and Core Web Vitals.', checks: checks });
  }

  /* =========================================================== CONTENT */
  function content(ctx) {
    var checks = [], wc = ctx.wordCount;

    // Length
    (function () {
      var pts, st, msg;
      if (wc >= 600) { pts = 20; st = 'pass'; msg = 'Good depth: ' + wc + ' words of main content.'; }
      else if (wc >= 300) { pts = 16; st = 'pass'; msg = wc + ' words of main content: enough for simple pages; competitive topics usually need more depth.'; }
      else if (wc >= 150) { pts = 8; st = 'crit'; msg = 'Thin content: only ' + wc + ' words (aim for 300+).'; }
      else { pts = wc ? 3 : 0; st = 'crit'; msg = 'Very thin content: only ' + wc + ' words (aim for 300+).'; }
      checks.push(C({ id: 'length', title: 'Content length', status: st, points: pts, max: 20, msg: msg,
        details: H.stats([H.stat('Main content words', wc), H.stat('Whole page words', ctx.allWordCount), H.stat('Paragraphs', ctx.paragraphs.length), H.stat('Unique keywords', ctx.kw.uniqueTerms)], 4),
        md: ['Main content: ' + wc + ' words; whole page: ' + ctx.allWordCount + ' words'],
        why: 'Pages with very little text give Google little to understand and rank, and are often judged "thin": they do not fully answer the searcher. Depth lets you cover related questions and terms.',
        fix: 'Expand to at least 300 words of genuinely useful copy (600+ for competitive topics): answer common customer questions, explain your process, add pricing guidance, examples or FAQs.' }));
    })();

    // Readability
    (function () {
      var sents = ctx.sentences, english = !ctx.lang || /^en/i.test(ctx.lang);
      if (sents.length < 5 || !english) {
        checks.push(C({ id: 'readability', title: 'Readability', msg: !english ? 'Readability scoring (Flesch) only works for English; page language is "' + ctx.lang + '".' : 'Too few sentences (' + sents.length + ') to score readability reliably.',
          why: 'Easy-to-read content keeps visitors engaged.' }));
        return;
      }
      var words = 0, syl = 0;
      sents.forEach(function (s) { var t = S.tokenize(s); words += t.length; t.forEach(function (w) { syl += S.syllables(w); }); });
      var fre = Math.round(206.835 - 1.015 * (words / sents.length) - 84.6 * (syl / words));
      var label = fre >= 70 ? 'easy' : fre >= 60 ? 'plain English' : fre >= 50 ? 'fairly difficult' : fre >= 30 ? 'difficult' : 'very difficult';
      var pts = fre >= 60 ? 15 : fre >= 45 ? 10 : fre >= 30 ? 6 : 3;
      ctx.readability = { fre: fre, label: label };
      checks.push(C({ id: 'readability', title: 'Readability', status: byPoints(pts, 15), points: pts, max: 15,
        msg: 'Flesch Reading Ease ' + S.clamp(fre, 0, 100) + ' (' + label + '). Aim for 60+ for general audiences.',
        details: '<div class="relative h-2 rounded-full bg-gradient-to-r from-red-400 via-amber-400 to-emerald-500 mt-1"><div class="absolute -top-1 w-1 h-4 bg-slate-900 rounded" style="left:calc(' + S.clamp(fre, 0, 100) + '% - 2px)"></div></div><div class="flex justify-between text-[11px] text-slate-400 mt-1"><span>0 Very hard</span><span>60 Plain</span><span>100 Very easy</span></div>',
        md: ['Flesch Reading Ease: ' + fre + ' (' + label + ')'],
        why: 'Most people skim. Plain language keeps visitors reading, lowers bounce rates and makes it easier for Google and AI assistants to extract clear answers.',
        fix: 'Use shorter sentences and everyday words, one idea per sentence, active voice, and explain jargon. Read it aloud: if you run out of breath, split the sentence.' }));
    })();

    // Sentence length
    (function () {
      var sents = ctx.sentences;
      if (sents.length < 3) return;
      var lens = sents.map(function (s) { return S.tokenize(s).length; });
      var avg = Math.round(lens.reduce(function (a, b) { return a + b; }, 0) / lens.length * 10) / 10;
      var longOnes = sents.filter(function (s, i) { return lens[i] > 25; });
      var longPct = S.pct(longOnes.length, sents.length);
      var pts = 10 - (avg > 20 ? 4 : 0) - (longPct > 25 ? 4 : longPct > 15 ? 2 : 0);
      checks.push(C({ id: 'sentences', title: 'Sentence length', status: byPoints(pts, 10), points: pts, max: 10,
        msg: 'Average ' + avg + ' words per sentence; ' + longPct + '% of sentences are over 25 words.',
        details: H.list('Longest sentences', longOnes.sort(function (a, b) { return b.length - a.length; }).slice(0, 5), function (s) { return esc(S.truncate(s, 260)); }),
        md: ['Average sentence: ' + avg + ' words, ' + longPct + '% over 25 words'],
        why: 'Long sentences are harder to follow on screens, especially on mobile, and are harder for AI tools to quote cleanly.',
        fix: 'Keep the average under 20 words and split any sentence over 25 words.' }));
    })();

    // Paragraphs
    (function () {
      if (!ctx.paragraphs.length) return;
      var long = ctx.paragraphs.filter(function (p) { return S.tokenize(p).length > 150; });
      var pts = long.length ? (long.length > 2 ? 4 : 7) : 10;
      checks.push(C({ id: 'paragraphs', title: 'Paragraph length', status: byPoints(pts, 10), points: pts, max: 10,
        msg: long.length ? S.plural(long.length, 'paragraph') + ' over 150 words (walls of text).' : 'Paragraphs are a comfortable length.',
        details: H.list('Long paragraphs (start)', long, function (p) { return esc(S.truncate(p, 200)) + ' <span class="text-slate-400">(' + S.tokenize(p).length + ' words)</span>'; }, 5),
        why: 'Big blocks of text look like hard work, especially on phones, so visitors skim past them or leave.',
        fix: 'Keep paragraphs to 2–4 sentences (under ~100 words) and use subheadings, bullet points and images to break up the page.' }));
    })();

    // Passive voice
    (function () {
      var sents = ctx.sentences;
      if (sents.length < 5 || (ctx.lang && !/^en/i.test(ctx.lang))) return;
      var re = /\b(am|is|are|was|were|be|been|being|get|gets|got)\s+(\w+ly\s+)?(\w+ed|known|done|made|given|taken|seen|written|built|shown|found|held|kept|left|paid|sold|told|brought|bought|caught|taught|sent|chosen|driven|grown|hidden|run|set|put)\b/i;
      var passive = sents.filter(function (s) { return re.test(s); });
      var p = S.pct(passive.length, sents.length);
      var pts = p <= 10 ? 5 : p <= 20 ? 3 : 1;
      checks.push(C({ id: 'passive', title: 'Passive voice', status: byPoints(pts, 5), points: pts, max: 5,
        msg: p + '% of sentences use the passive voice (aim for 10% or less).',
        details: H.list('Examples', passive.slice(0, 4), function (s) { return esc(S.truncate(s, 200)); }),
        why: 'Active sentences ("We fix leaks fast") are shorter, clearer and more persuasive than passive ones ("Leaks are fixed quickly by our team").',
        fix: 'Rewrite so the subject does the action: put who does what at the start of the sentence.' }));
    })();

    // Subheading distribution
    (function () {
      if (wc < 300 || !ctx.sections.length) return;
      var longest = ctx.sections.reduce(function (a, s) { return s.words > a.words ? s : a; }, { words: 0 });
      var bad = ctx.sections.filter(function (s) { return s.words > 300; });
      var pts = bad.length ? (longest.words > 600 ? 3 : 6) : 10;
      checks.push(C({ id: 'distribution', title: 'Subheading distribution', status: byPoints(pts, 10), points: pts, max: 10,
        msg: bad.length ? S.plural(bad.length, 'section') + ' run over 300 words without a subheading (longest: ' + longest.words + ' words under "' + S.truncate(longest.heading, 50) + '").' : 'Subheadings break the text up regularly.',
        why: 'Readers scan subheadings to find what they need. Long stretches without them hide answers from both people and search engines.',
        fix: 'Add a descriptive H2 or H3 at least every 250–300 words.' }));
    })();

    // Scannability & media
    (function () {
      var pts = 0, notes = [];
      if (ctx.lists || ctx.tables) pts += 5; else notes.push('no bullet lists or tables');
      if (ctx.contentImages) pts += 5; else notes.push('no images in the main content');
      checks.push(C({ id: 'media', title: 'Scannability & media', status: byPoints(pts, 10), points: pts, max: 10,
        msg: notes.length ? 'Content has ' + notes.join(' and ') + '.' : S.plural(ctx.lists, 'list') + ', ' + S.plural(ctx.tables, 'table') + ' and ' + S.plural(ctx.contentImages, 'image') + ' help readers scan.',
        why: 'Lists, tables and images make content easier to scan and are frequently pulled into Google featured snippets and AI answers.',
        fix: 'Turn steps and features into bullet lists, comparisons into tables, and add relevant original photos or diagrams.' }));
    })();

    // Freshness
    (function () {
      var d = ctx.newestDate;
      var pts = d ? ((Date.now() - d.getTime()) / 86400000 > 730 ? 2 : 5) : 1;
      checks.push(C({ id: 'freshness', title: 'Content freshness', status: byPoints(pts, 5), points: pts, max: 5,
        msg: d ? 'Most recent date found: ' + d.toISOString().slice(0, 10) + (pts < 5 ? ' (over 2 years old).' : '.') : 'No published or modified date found in meta tags, schema or <time> elements.',
        details: ctx.dates.length ? H.table(['Source', 'Date'], ctx.dates.slice(0, 8).map(function (x) { return [esc(x.src), esc(x.value)]; })) : '',
        why: 'Visible, machine-readable dates show Google and AI assistants that information is current, which matters for anything time-sensitive (prices, regulations, guides).',
        fix: 'Show "Last updated" on the page, add datePublished/dateModified to Article schema, and genuinely refresh important pages at least once a year.' }));
    })();

    // E-E-A-T
    (function () {
      var t = ctx.trust, hasOrg = ctx.schemaTypes.some(function (x) { return /Organization|LocalBusiness|Corporation/.test(x); });
      var signals = [['Author / byline', !!ctx.author, ctx.author], ['About page link', t.about], ['Contact page link', t.contact], ['Privacy policy link', t.privacy], ['Organisation schema', hasOrg]];
      var have = signals.filter(function (s) { return s[1]; }).length;
      var pts = have * 3;
      checks.push(C({ id: 'eeat', title: 'Trust signals (E-E-A-T)', status: byPoints(pts, 15), points: pts, max: 15,
        msg: have + ' of 5 trust signals found' + (have < 5 ? '; missing: ' + signals.filter(function (s) { return !s[1]; }).map(function (s) { return s[0].toLowerCase(); }).join(', ') : '') + '.',
        details: '<ul class="space-y-1">' + signals.map(function (s) { return '<li class="flex items-center gap-2 text-[13px]">' + H.tag(s[1] ? 'YES' : 'NO', s[1] ? 'green' : 'red') + esc(s[0]) + (s[2] ? ' <span class="text-slate-400 break-all">(' + esc(s[2]) + ')</span>' : '') + '</li>'; }).join('') + '</ul>',
        why: 'Google\'s quality guidelines reward Experience, Expertise, Authoritativeness and Trust. Clear authorship, an About page, contact details and policies show a real, accountable business behind the content.',
        fix: 'Add an author byline with a short bio, link to About and Contact pages from every page (header or footer), publish a privacy policy and add Organization schema.' }));
    })();

    return finish({ id: 'content', name: 'Content Optimisation', weight: 15, desc: 'Depth, readability, structure, freshness and trust signals of the main content.', checks: checks });
  }

  /* =========================================================== KEYWORDS */
  function keywords(ctx) {
    var checks = [], f = ctx.focus.term;
    var slug = (function () { var u = S.absUrl(ctx.urlForChecks); return u ? decodeURIComponent(u.pathname).replace(/[-_/]+/g, ' ') : null; })();
    var subheads = ctx.headings.filter(function (h) { return h.level === 2 || h.level === 3; }).map(function (h) { return h.text; }).join(' | ');
    var alts = ctx.images.map(function (i) { return i.alt || ''; }).join(' | ');
    var density = f && ctx.wordCount ? S.countTerm(ctx.mainText, f) / ctx.wordCount * 100 : 0;
    var occurrences = f ? S.countTerm(ctx.mainText, f) : 0;
    var places = f ? [
      { id: 'kw-title', label: 'Title tag', ok: S.hasTerm(ctx.title, f), max: 15, why: 'The title is the strongest on-page relevance signal; the keyword should appear in it, ideally near the start.' },
      { id: 'kw-h1', label: 'H1 heading', ok: ctx.h1s.some(function (h) { return S.hasTerm(h.text, f); }), max: 15, why: 'The H1 confirms the page topic to search engines and to visitors.' },
      { id: 'kw-meta', label: 'Meta description', ok: S.hasTerm(ctx.desc, f), max: 10, why: 'Google bolds words in the snippet that match the search, which draws the eye and increases clicks.' },
      { id: 'kw-first', label: 'First 100 words', ok: S.hasTerm(ctx.first100, f), max: 10, why: 'Mentioning the topic early tells readers and search engines immediately that they are in the right place.' },
      { id: 'kw-sub', label: 'Subheadings (H2/H3)', ok: S.hasTerm(subheads, f), max: 10, why: 'Using the keyword or close variants in subheadings reinforces relevance and helps the page rank for related questions.' },
      { id: 'kw-url', label: 'URL slug', ok: slug === null ? null : S.hasTerm(slug, f), max: 10, why: 'A keyword in the URL is a small relevance signal and makes the link more descriptive when shared.' },
      { id: 'kw-alt', label: 'Image alt text', ok: ctx.images.length ? S.hasTerm(alts, f) : null, max: 5, why: 'At least one image whose alt text includes the keyword helps image search and topical relevance.' }
    ] : [];

    var matrix = f ? H.table(['Location', 'Contains "' + f + '"?'], places.map(function (p) { return [esc(p.label), p.ok === null ? H.tag('N/A', 'slate') : H.tag(p.ok ? 'YES' : 'NO', p.ok ? 'green' : 'red')]; })
      .concat([[esc('Body occurrences'), esc(occurrences + ' (' + density.toFixed(2) + '% density)')]])) : '';

    checks.push(C({ id: 'focus', title: 'Focus keyword', status: f ? 'info' : 'crit', points: 0, max: 0,
      msg: f ? (ctx.focus.auto ? 'Auto-detected focus keyword: "' + f + '". Enter your real target keyword above the results for a precise check.' : 'Target keyword: "' + f + '".') : 'No focus keyword could be detected; the page has almost no text.',
      details: matrix, md: f ? ['Focus keyword: "' + S.mdEsc(f) + '"' + (ctx.focus.auto ? ' (auto-detected)' : '')].concat(places.map(function (p) { return '- ' + p.label + ': ' + (p.ok === null ? 'n/a' : (p.ok ? 'yes' : 'NO')); })) : [],
      why: 'Every page should target one main search phrase (plus close variants). Knowing it lets you check that the most important places on the page mention it.',
      fix: 'Pick one main keyword per page based on what customers actually type into Google, and avoid targeting the same keyword on several pages.' }));

    places.forEach(function (p) {
      if (p.ok === null) { checks.push(C({ id: p.id, title: 'Keyword in ' + p.label.toLowerCase(), msg: 'Not applicable (' + (p.id === 'kw-url' ? 'no URL available' : 'no images') + ').', why: p.why })); return; }
      var pts = p.ok ? p.max : 0, msg = p.ok ? '"' + f + '" appears in the ' + p.label.toLowerCase() + '.' : '"' + f + '" is missing from the ' + p.label.toLowerCase() + '.';
      if (p.id === 'kw-title' && p.ok) { var pos = S.normPhrase(ctx.title).indexOf(' ' + S.normPhrase(f).trim()); if (pos > 30) { pts = 11; msg += ' It appears late; move it closer to the start.'; } }
      checks.push(C({ id: p.id, title: 'Keyword in ' + p.label.toLowerCase(), status: p.ok ? (pts < p.max ? 'warn' : 'pass') : (p.max >= 15 ? 'crit' : 'warn'), points: pts, max: p.max, msg: msg, why: p.why,
        fix: 'Work "' + f + '" (or a natural variation) into the ' + p.label.toLowerCase() + ' where it reads naturally, never forced.' }));
    });

    if (f && ctx.wordCount >= 50) {
      var st, pts, msg;
      if (density < 0.3) { st = 'warn'; pts = 6; msg = 'Keyword density is low: ' + density.toFixed(2) + '% (' + occurrences + ' uses). Aim for roughly 0.5–2.5%.'; }
      else if (density <= 2.5) { st = 'pass'; pts = 15; msg = 'Healthy keyword density: ' + density.toFixed(2) + '% (' + occurrences + ' uses).'; }
      else if (density <= 4) { st = 'warn'; pts = 8; msg = 'Keyword density is high: ' + density.toFixed(2) + '%; it may read as repetitive.'; }
      else { st = 'crit'; pts = 2; msg = 'Keyword stuffing risk: ' + density.toFixed(2) + '% density (' + occurrences + ' uses).'; }
      checks.push(C({ id: 'density', title: 'Keyword density', status: st, points: pts, max: 15, msg: msg,
        why: 'Too few mentions and Google may not connect the page to the keyword; too many reads as spam and can trigger quality filters.',
        fix: 'Use the main keyword naturally a few times, and cover the topic with synonyms and related terms instead of repeating one phrase.' }));
    }

    var dist = '<div class="grid grid-cols-1 md:grid-cols-3 gap-4"><div><div class="text-xs font-semibold text-slate-600 mb-2">Single words</div>' + H.densityList(ctx.kw.uni.slice(0, 10)) + '</div>' +
      '<div><div class="text-xs font-semibold text-slate-600 mb-2">2-word phrases</div>' + H.densityList(ctx.kw.bi) + '</div>' +
      '<div><div class="text-xs font-semibold text-slate-600 mb-2">3-word phrases</div>' + H.densityList(ctx.kw.tri) + '</div></div>';
    checks.push(C({ id: 'distribution', title: 'Keyword & phrase distribution', status: 'info',
      msg: 'Top terms: ' + (ctx.kw.uni.slice(0, 5).map(function (k) { return k.term + ' (' + k.density.toFixed(1) + '%)'; }).join(', ') || 'none') + '.',
      details: dist,
      md: ['Top words: ' + ctx.kw.uni.slice(0, 10).map(function (k) { return k.term + ' ' + k.count + '×'; }).join(', '), 'Top phrases: ' + ctx.kw.bi.map(function (k) { return k.term + ' ' + k.count + '×'; }).join(', ')],
      why: 'These are the topics the page actually emphasises. If your target keyword and its close relatives are not near the top, Google may associate the page with something else.',
      fix: 'Make sure the top phrases match what you want to rank for. Use the AI Assistant\'s "Keyword ideas" to find related long-tail phrases to cover.' }));

    return finish({ id: 'keywords', name: 'Keywords', weight: 10, desc: 'Focus keyword placement, density and the phrases the page really emphasises.', checks: checks });
  }

  /* =========================================================== LINKS & BACKLINKS */
  function links(ctx) {
    var checks = [], L = ctx.links;
    var internal = L.filter(function (l) { return l.kind === 'internal'; }), external = L.filter(function (l) { return l.kind === 'external'; });
    var empty = L.filter(function (l) { return l.kind === 'empty'; });
    var generic = L.filter(function (l) { return l.kind !== 'empty' && l.text && GENERIC_ANCHORS.has(l.text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim()); });
    var noText = L.filter(function (l) { return l.kind !== 'empty' && !l.text; });

    var ip = internal.length >= 3 ? 20 : internal.length ? 10 : 0;
    checks.push(C({ id: 'internal', title: 'Internal links', status: byPoints(ip, 20), points: ip, max: 20,
      msg: S.plural(internal.length, 'internal link') + ', ' + S.plural(external.length, 'external link') + (L.filter(function (l) { return l.kind === 'other'; }).length ? ', ' + L.filter(function (l) { return l.kind === 'other'; }).length + ' other (mailto/tel)' : '') + '.',
      details: H.stats([H.stat('Internal', internal.length), H.stat('External', external.length), H.stat('Nofollow', L.filter(function (l) { return l.nofollow; }).length), H.stat('Total', L.length)], 4) + (ctx.base ? '' : '<p class="text-xs text-slate-400 mt-2">No page URL known, so relative links count as internal and absolute links as external.</p>'),
      why: 'Internal links help Google discover your pages, understand how they relate and pass ranking strength around your site. They also keep visitors moving to your services and contact page.',
      fix: 'Link from each page to 3–5 relevant pages on your own site using descriptive anchor text, especially from high-traffic pages to the pages you most want to rank.' }));

    checks.push(C({ id: 'external', title: 'Outbound citations', status: external.length ? 'pass' : 'warn', points: external.length ? 10 : 4, max: 10,
      msg: external.length ? 'Links out to ' + S.plural(new Set(external.map(function (l) { return S.hostKey(l.host); })).size, 'external domain') + '.' : 'No links to external sources.',
      why: 'Linking to authoritative sources (official bodies, studies, manufacturers) supports your claims and is a trust signal for readers, Google and AI assistants.',
      fix: 'Cite reputable sources for statistics, regulations and technical claims.' }));

    var ep = empty.length ? Math.max(0, 15 - empty.length * 5) : 15;
    checks.push(C({ id: 'empty', title: 'Empty or placeholder links', status: empty.length ? (ep <= 5 ? 'crit' : 'warn') : 'pass', points: ep, max: 15,
      msg: empty.length ? S.plural(empty.length, 'link') + ' with an empty or placeholder href (#, "", javascript:).' : 'Every link has a real destination.',
      details: H.list('Links to fix', empty, function (x) { return '<span class="font-medium">"' + esc(x.text || '(no text)') + '"</span> ' + H.code(x.href === null ? '(no href)' : (x.href || 'href=""')); }),
      md: empty.map(function (x) { return '- "' + S.mdEsc(x.text || '(no text)') + '" → ' + (x.href === null ? '(no href)' : (x.href || 'href=""')); }),
      why: 'Empty or "#" links are dead ends for crawlers and frustrating for visitors and screen-reader users.',
      fix: 'Point every link at a real URL. Use <button> elements, not links, for JavaScript actions.' }));

    var ap = Math.max(0, 15 - generic.length * 4 - noText.length * 3);
    checks.push(C({ id: 'anchors', title: 'Anchor text quality', status: (generic.length || noText.length) ? (ap <= 5 ? 'crit' : 'warn') : 'pass', points: ap, max: 15,
      msg: (generic.length || noText.length) ? [generic.length ? S.plural(generic.length, 'generic anchor') + ' ("click here", "read more")' : '', noText.length ? S.plural(noText.length, 'link') + ' with no text' : ''].filter(Boolean).join(' and ') + '.' : 'Anchor text is descriptive.',
      details: H.list('Generic anchors', generic, function (x) { return '<span class="font-medium">"' + esc(x.text) + '"</span> → ' + H.code(x.href); }) + H.list('Links without text', noText, function (x) { return H.code(x.href); }),
      md: generic.map(function (x) { return '- Generic anchor "' + S.mdEsc(x.text) + '" → ' + x.href; }),
      why: 'Anchor text tells users and search engines what the linked page is about. "Click here" wastes that signal; image links without alt text have no anchor at all.',
      fix: 'Use descriptive anchors such as "see our boiler servicing prices" and give linked images meaningful alt text.' }));

    var intNofollow = internal.filter(function (l) { return l.nofollow; });
    var blank = L.filter(function (l) { return l.target === '_blank' && l.kind === 'external' && !l.noopener; });
    var rp = 10 - (intNofollow.length ? 5 : 0) - (blank.length ? 3 : 0);
    checks.push(C({ id: 'rel', title: 'Link attributes (nofollow, noopener)', status: byPoints(rp, 10), points: rp, max: 10,
      msg: [intNofollow.length ? S.plural(intNofollow.length, 'internal link') + ' marked nofollow (wastes internal link equity)' : '', blank.length ? S.plural(blank.length, 'external link') + ' open in a new tab without rel="noopener"' : ''].filter(Boolean).join('; ') || 'Link attributes are used correctly.',
      details: H.stats([H.stat('nofollow', L.filter(function (l) { return l.nofollow; }).length), H.stat('sponsored', L.filter(function (l) { return l.sponsored; }).length), H.stat('ugc', L.filter(function (l) { return l.ugc; }).length), H.stat('_blank w/o noopener', blank.length)], 4),
      why: 'nofollow on your own internal links stops ranking strength flowing to your pages. Paid or affiliate links should be marked sponsored. target="_blank" without noopener is a minor security risk on older browsers.',
      fix: 'Remove nofollow from internal links, add rel="sponsored" to paid links, and add rel="noopener" to links that open in a new tab.' }));

    // Linkable assets
    (function () {
      var t = ctx.mainText, title = ctx.title + ' ' + ctx.h1s.map(function (h) { return h.text; }).join(' ');
      var sig = [
        ['In-depth content (1,000+ words)', ctx.wordCount >= 1000],
        ['Statistics or data points', (t.match(/\b\d+(\.\d+)?\s?%|\b\d{1,3}(,\d{3})+\b/g) || []).length >= 3],
        ['Original research, survey or case study', /\b(survey|study|research|case study|we analy[sz]ed|our data|report)\b/i.test(t)],
        ['Guide, checklist or template format', /\b(guide|how to|checklist|template|tutorial|step[- ]by[- ]step|ultimate)\b/i.test(title)],
        ['Interactive tool or calculator', !!ctx.doc.querySelector('form input[type="number"], [class*="calculator" i], [id*="calculator" i]') || /\bcalculator\b/i.test(title)],
        ['Visual assets (3+ images, infographics)', ctx.contentImages >= 3]
      ];
      var have = sig.filter(function (s) { return s[1]; }).length, pts = Math.min(10, have * 3);
      checks.push(C({ id: 'linkable', title: 'Linkable-asset signals', status: byPoints(pts, 10), points: pts, max: 10,
        msg: have + ' of 6 signals that make other sites want to link here.',
        details: '<ul class="space-y-1">' + sig.map(function (s) { return '<li class="flex items-center gap-2 text-[13px]">' + H.tag(s[1] ? 'YES' : 'NO', s[1] ? 'green' : 'slate') + esc(s[0]) + '</li>'; }).join('') + '</ul>',
        why: 'Backlinks are earned by content worth referencing: original data, genuinely useful guides, tools and visuals. Pages with none of these rarely attract links naturally.',
        fix: 'Add something citable: local price surveys, a cost calculator, a downloadable checklist, original photos or a case study with real numbers.' }));
    })();

    // Social profiles
    (function () {
      var re = /(facebook\.com|linkedin\.com|twitter\.com|x\.com|instagram\.com|youtube\.com|tiktok\.com|pinterest\.)/i;
      var profiles = external.filter(function (l) { return re.test(l.host); }).map(function (l) { return S.hostKey(l.host); });
      var sameAs = ctx.schemaObjects.reduce(function (a, o) { return a.concat(o.sameAs ? (Array.isArray(o.sameAs) ? o.sameAs : [o.sameAs]) : []); }, []);
      var n = new Set(profiles.concat(sameAs.map(function (s) { var x = S.absUrl(String(s)); return x ? S.hostKey(x.hostname) : String(s); }))).size;
      checks.push(C({ id: 'social', title: 'Social profile links', status: n ? 'pass' : 'warn', points: n ? 5 : 1, max: 5,
        msg: n ? 'Links to ' + S.plural(n, 'social / profile site') + (sameAs.length ? ' (including schema sameAs)' : '') + '.' : 'No links to social profiles found.',
        why: 'Linking your official profiles (and listing them in schema sameAs) helps Google and AI tools connect your brand entity across the web, and makes social proof easy to find.',
        fix: 'Link your main profiles from the footer and list them in Organization schema "sameAs".' }));
    })();

    // External domain table
    var domains = {};
    external.forEach(function (l) { var k = S.hostKey(l.host); domains[k] = domains[k] || { n: 0, nofollow: 0 }; domains[k].n++; if (l.nofollow || l.sponsored) domains[k].nofollow++; });
    var domRows = Object.keys(domains).sort(function (a, b) { return domains[b].n - domains[a].n; }).map(function (k) { return [H.code(k), String(domains[k].n), domains[k].nofollow ? 'nofollow/sponsored' : 'followed']; });
    var anchorsMap = {};
    L.filter(function (l) { return l.kind !== 'empty' && l.text; }).forEach(function (l) { var k = S.truncate(l.text, 60); anchorsMap[k] = (anchorsMap[k] || 0) + 1; });
    var anchorRows = Object.keys(anchorsMap).sort(function (a, b) { return anchorsMap[b] - anchorsMap[a]; }).slice(0, 12).map(function (k) { return [esc(k), String(anchorsMap[k])]; });
    checks.push(C({ id: 'profile', title: 'Outbound link profile', status: 'info',
      msg: Object.keys(domains).length + ' external domains linked; ' + Object.keys(anchorsMap).length + ' distinct anchor texts on the page.',
      details: '<div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><div class="text-xs font-semibold text-slate-600 mb-2">External domains</div>' + (domRows.length ? H.table(['Domain', 'Links', 'Type'], domRows) : '<p class="text-xs italic text-slate-400">None</p>') + '</div><div><div class="text-xs font-semibold text-slate-600 mb-2">Anchor text on this page</div>' + (anchorRows.length ? H.table(['Anchor', 'Count'], anchorRows) : '<p class="text-xs italic text-slate-400">None</p>') + '</div></div>',
      why: 'A quick map of who you link to and how. It helps spot accidental links to competitors, spammy domains or over-optimised anchors.',
      fix: 'Review external links regularly and remove any to low-quality or irrelevant sites.' }));

    // Backlink data (DataForSEO, optional)
    (function () {
      var b = ctx.external.backlinks;
      var why = 'Backlinks (links from other websites to yours) remain one of Google\'s strongest ranking factors. The number and quality of referring domains matters far more than the raw link count.';
      if (!b || b.idle) { checks.push(C({ id: 'backlinks', title: 'Backlink profile (referring domains)', msg: 'Real backlink data needs a backlink database. Add your DataForSEO API login in Settings, then press "Fetch backlink data" in this section. Each fetch uses DataForSEO credits.', why: why, backlinkAction: true })); return; }
      if (b.loading) { checks.push(C({ id: 'backlinks', title: 'Backlink profile (referring domains)', msg: 'Fetching backlink data from DataForSEO…', loading: true })); return; }
      if (b.error) { checks.push(C({ id: 'backlinks', title: 'Backlink profile (referring domains)', msg: 'DataForSEO request failed: ' + b.error, why: why, backlinkAction: true })); return; }
      var s = b.data.summary, rd = s.referring_domains || 0;
      var pts = rd >= 100 ? 20 : rd >= 30 ? 14 : rd >= 10 ? 8 : 3;
      checks.push(C({ id: 'backlinks', title: 'Backlink profile (referring domains)', status: byPoints(pts, 20), points: pts, max: 20,
        msg: (b.data.target + ': ') + (s.referring_domains || 0).toLocaleString() + ' referring domains, ' + (s.backlinks || 0).toLocaleString() + ' backlinks, domain rank ' + (s.rank == null ? 'n/a' : s.rank) + '.',
        details: H.stats([H.stat('Referring domains', (s.referring_domains || 0).toLocaleString()), H.stat('Backlinks', (s.backlinks || 0).toLocaleString()), H.stat('Domain rank (0–1000)', s.rank == null ? 'n/a' : s.rank), H.stat('Broken backlinks', (s.broken_backlinks || 0).toLocaleString())], 4) +
          (b.data.referring.length ? '<div class="text-xs font-semibold text-slate-600 mt-4 mb-2">Top referring domains</div>' + H.table(['Domain', 'Rank', 'Backlinks'], b.data.referring.map(function (r) { return [H.code(r.domain), esc(r.rank), esc(r.backlinks)]; })) : '') +
          (b.data.anchors.length ? '<div class="text-xs font-semibold text-slate-600 mt-4 mb-2">Top anchor texts pointing to the site</div>' + H.table(['Anchor', 'Backlinks', 'Domains'], b.data.anchors.map(function (r) { return [esc(r.anchor || '(empty)'), esc(r.backlinks), esc(r.referring_domains)]; })) : ''),
        md: ['Referring domains: ' + rd + ', backlinks: ' + (s.backlinks || 0) + ', rank: ' + s.rank],
        why: why,
        fix: 'Earn links from relevant, reputable sites: local directories and trade associations, suppliers and partners, local press, guest articles and linkable assets (data, tools, guides). Disavow only clearly spammy links.', backlinkAction: true }));
    })();

    return finish({ id: 'links', name: 'Links & Backlinks', weight: 10, desc: 'Internal linking, anchor text, outbound citations, linkability and (optionally) real backlink data.', checks: checks });
  }

  /* =========================================================== AI VISIBILITY */
  S.AI_BOTS = [
    { ua: 'GPTBot', owner: 'OpenAI', purpose: 'Model training', major: true },
    { ua: 'OAI-SearchBot', owner: 'OpenAI', purpose: 'ChatGPT search results', major: true },
    { ua: 'ChatGPT-User', owner: 'OpenAI', purpose: 'Live fetches for ChatGPT users', major: true },
    { ua: 'ClaudeBot', owner: 'Anthropic', purpose: 'Model training', major: true },
    { ua: 'Claude-SearchBot', owner: 'Anthropic', purpose: 'Claude search results', major: false },
    { ua: 'Claude-User', owner: 'Anthropic', purpose: 'Live fetches for Claude users', major: false },
    { ua: 'PerplexityBot', owner: 'Perplexity', purpose: 'Perplexity answers', major: true },
    { ua: 'Google-Extended', owner: 'Google', purpose: 'Gemini training & grounding', major: true },
    { ua: 'Googlebot', owner: 'Google', purpose: 'Search & AI Overviews', major: true },
    { ua: 'Bingbot', owner: 'Microsoft', purpose: 'Bing & Copilot', major: true },
    { ua: 'Applebot-Extended', owner: 'Apple', purpose: 'Apple Intelligence training', major: false },
    { ua: 'meta-externalagent', owner: 'Meta', purpose: 'Meta AI', major: false },
    { ua: 'CCBot', owner: 'Common Crawl', purpose: 'Open dataset used by many AI models', major: false },
    { ua: 'Amazonbot', owner: 'Amazon', purpose: 'Alexa / Amazon AI', major: false },
    { ua: 'Bytespider', owner: 'ByteDance', purpose: 'AI training', major: false }
  ];

  function aiVisibility(ctx) {
    var checks = [], isUrl = ctx.source === 'url', ext = ctx.external;
    var valid = ctx.jsonld.filter(function (j) { return j.ok; }), broken = ctx.jsonld.filter(function (j) { return !j.ok; });

    // Structured data present / valid
    (function () {
      var any = ctx.schemaTypes.length > 0;
      var pts = broken.length ? 3 : any ? 15 : 0;
      checks.push(C({ id: 'schema', title: 'Structured data (schema.org)', status: broken.length ? 'crit' : any ? 'pass' : 'warn', points: pts, max: 15,
        msg: broken.length ? S.plural(broken.length, 'JSON-LD block') + (broken.length === 1 ? ' contains' : ' contain') + ' invalid JSON and will be ignored.' + (any ? ' Valid types: ' + ctx.schemaTypes.join(', ') + '.' : '') : any ? 'Structured data found: ' + ctx.schemaTypes.join(', ') + '.' : 'No structured data (JSON-LD or microdata) found.',
        details: (ctx.schemaTypes.length ? '<div class="flex flex-wrap gap-1.5">' + ctx.schemaTypes.map(function (t) { return H.tag(t, 'indigo'); }).join('') + '</div>' : '') +
          H.list('Invalid JSON-LD', broken, function (b) { return '<div class="text-red-700">' + esc(b.error) + '</div>' + H.code(b.snippet); }),
        md: ['Schema types: ' + (ctx.schemaTypes.join(', ') || 'none')].concat(broken.map(function (b) { return '- Invalid JSON-LD: ' + b.error; })),
        why: 'Structured data spells out facts (who you are, what the page is, prices, ratings, FAQs) in a machine-readable form. Google uses it for rich results, and AI assistants use it to understand and cite entities accurately.',
        fix: 'Add JSON-LD in a <script type="application/ld+json"> tag: Organization or LocalBusiness on every page, plus Article, Product, Service, FAQPage or BreadcrumbList where relevant. Validate it with Google\'s Rich Results Test. The AI Assistant can generate it for you.' }));
    })();

    // Schema coverage
    (function () {
      var types = ctx.schemaTypes.join(' ');
      var entity = /Organization|LocalBusiness|Corporation|Person|WebSite|Plumber|Restaurant|Store|Service|Dentist|Attorney|ProfessionalService/.test(types);
      var page = /Article|BlogPosting|NewsArticle|Product|Service|FAQPage|HowTo|BreadcrumbList|WebPage|Recipe|Event|Course|Review/.test(types);
      var pts = (entity ? 5 : 0) + (page ? 5 : 0);
      checks.push(C({ id: 'schema-coverage', title: 'Entity & page-type schema', status: byPoints(pts, 10), points: pts, max: 10,
        msg: [entity ? 'entity schema present' : 'no Organization/LocalBusiness entity schema', page ? 'page-type schema present' : 'no page-type schema (Article, Service, FAQPage, BreadcrumbList…)'].join('; ') + '.',
        why: 'AI engines answer questions about entities. Entity schema says who is behind the page; page-type schema says what the page offers. Together they make the page far easier to cite correctly.',
        fix: 'Combine an Organization/LocalBusiness block (name, logo, url, sameAs, contact) with a block that describes this page (Service, Article, FAQPage, BreadcrumbList).' }));
    })();

    // AI crawler access
    (function () {
      var r = ext.robots;
      if (!isUrl) { checks.push(C({ id: 'ai-bots', title: 'AI crawler access (robots.txt)', msg: 'Checked only when you audit via URL (needs robots.txt).', why: 'robots.txt can block AI crawlers such as GPTBot, ClaudeBot and PerplexityBot.' })); return; }
      if (!r || r.loading) { checks.push(C({ id: 'ai-bots', title: 'AI crawler access (robots.txt)', msg: 'Waiting for robots.txt…', loading: true })); return; }
      if (!r.ok && r.unreachable) { checks.push(C({ id: 'ai-bots', title: 'AI crawler access (robots.txt)', msg: 'Could not read robots.txt (the CORS proxies did not respond), so AI crawler access is unknown. Not scored.', why: 'robots.txt can block AI crawlers such as GPTBot, ClaudeBot and PerplexityBot.' })); return; }
      var u = S.absUrl(ctx.urlForChecks), path = u ? u.pathname + u.search : '/';
      var rows = S.AI_BOTS.map(function (b) {
        var res = r.ok ? S.robotsCheck(r.parsed, b.ua.toLowerCase(), path) : { allowed: true, via: 'no robots.txt' };
        return { bot: b, allowed: res.allowed, via: res.via };
      });
      var major = rows.filter(function (x) { return x.bot.major; }), blocked = major.filter(function (x) { return !x.allowed; });
      var pts = Math.round((major.length - blocked.length) / major.length * 15);
      var searchBlocked = blocked.filter(function (x) { return /Search|ChatGPT-User|PerplexityBot|Googlebot|Bingbot/.test(x.bot.ua); });
      checks.push(C({ id: 'ai-bots', title: 'AI crawler access (robots.txt)', status: !blocked.length ? 'pass' : (searchBlocked.length ? 'crit' : 'warn'), points: pts, max: 15,
        msg: !blocked.length ? 'All major AI and search crawlers may access this page' + (r.ok ? '.' : ' (no robots.txt, so everything is allowed).') : 'Blocked: ' + blocked.map(function (x) { return x.bot.ua; }).join(', ') + '.' + (searchBlocked.length ? ' Blocking search/answer bots removes you from those AI answers.' : ' (training-only bots: a business choice, but it reduces how well models know your brand.)'),
        details: H.table(['Crawler', 'Owner', 'Used for', 'Access'], rows.map(function (x) { return [H.code(x.bot.ua), esc(x.bot.owner), esc(x.bot.purpose), H.tag(x.allowed ? 'ALLOWED' : 'BLOCKED', x.allowed ? 'green' : 'red')]; })),
        md: rows.map(function (x) { return '- ' + x.bot.ua + ' (' + x.bot.owner + '): ' + (x.allowed ? 'allowed' : 'BLOCKED'); }),
        why: 'ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews can only cite pages their crawlers are allowed to read. Many sites block them by accident through security plugins, CDN bot rules or copied robots.txt files.',
        fix: 'In robots.txt, allow at least the search/answer crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Googlebot, Bingbot). Decide deliberately whether to allow training bots (GPTBot, ClaudeBot, Google-Extended). Also check your CDN/firewall is not blocking them.' }));
    })();

    // llms.txt
    (function () {
      var l = ext.llms;
      if (!isUrl) { checks.push(C({ id: 'llms', title: 'llms.txt', msg: 'Checked only when you audit via URL.', why: 'llms.txt is an emerging standard that gives AI tools a curated map of your site.' })); return; }
      if (!l || l.loading) { checks.push(C({ id: 'llms', title: 'llms.txt', msg: 'Looking for /llms.txt…', loading: true })); return; }
      if (!l.ok && l.unreachable) { checks.push(C({ id: 'llms', title: 'llms.txt', msg: 'Could not check for /llms.txt: the CORS proxies did not respond. Not scored.', why: 'llms.txt is an emerging standard that gives AI tools a curated map of your site.' })); return; }
      checks.push(C({ id: 'llms', title: 'llms.txt', status: l.ok ? 'pass' : 'warn', points: l.ok ? 5 : 2, max: 5,
        msg: l.ok ? 'llms.txt found (' + l.text.split('\n').length + ' lines).' : 'No /llms.txt file found.',
        details: l.ok ? '<pre class="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 max-h-48 overflow-auto whitespace-pre-wrap break-words">' + esc(l.text.slice(0, 2500)) + '</pre>' : '',
        why: 'llms.txt is a new, voluntary standard: a Markdown file at your site root that tells AI tools what the site is and which pages matter most. Adoption by AI companies is still limited, so it is low effort, low weight.',
        fix: 'Create /llms.txt with a one-line summary of the business, then sections listing your key pages with one-sentence descriptions.' }));
    })();

    // AI usage restrictions
    (function () {
      var all = ctx.robots + ',' + ctx.googlebot;
      var nosnip = /\bnosnippet\b|max-snippet\s*:\s*0\b/.test(all), noai = /\bnoai\b|\bnoimageai\b/.test(all);
      checks.push(C({ id: 'snippet', title: 'Snippet & AI usage directives', status: nosnip ? 'crit' : noai ? 'warn' : 'pass', points: nosnip ? 0 : noai ? 3 : 5, max: 5,
        msg: nosnip ? '"nosnippet"/"max-snippet:0" stops Google (including AI Overviews) from quoting this page.' : noai ? '"noai"/"noimageai" asks AI systems not to use this content.' : 'No directives restrict snippets or AI use.',
        why: 'Snippet directives decide whether search and AI features may quote your text. nosnippet keeps you out of AI Overviews and featured snippets entirely.',
        fix: 'Remove nosnippet / max-snippet:0 unless you have a legal reason to keep them.' }));
    })();

    // Answer-first intro
    (function () {
      var fp = ctx.firstParagraph, n = S.tokenize(fp).length;
      var good = n >= 12 && n <= 70, defn = /\b(is|are|means|refers to|helps|lets|provides|offers)\b/i.test(fp);
      var pts = good ? (defn ? 10 : 8) : (n ? 4 : 0);
      checks.push(C({ id: 'answer-first', title: 'Answer-first introduction', status: byPoints(pts, 10), points: pts, max: 10,
        msg: !n ? 'No introductory paragraph found.' : good ? 'The opening paragraph is a concise ' + n + '-word summary' + (defn ? ' that states what/who directly.' : '.') : 'The opening paragraph is ' + n + ' words; AI answers favour a 40–60-word direct summary at the top.',
        details: fp ? H.quote('First paragraph', S.truncate(fp, 600)) : '',
        why: 'AI assistants and featured snippets lift short, self-contained answers. A clear 1–3 sentence summary right under the H1 is the passage most likely to be quoted.',
        fix: 'Open with a 40–60-word paragraph that directly answers the main question or says exactly what you offer, where and for whom.' }));
    })();

    // Question headings / FAQ
    (function () {
      var q = ctx.headings.filter(function (h) { return /\?\s*$/.test(h.text) || /^(how|what|why|when|where|which|who|can|do|does|is|are|should)\b/i.test(h.text); });
      var faq = ctx.schemaTypes.indexOf('FAQPage') !== -1 || /\b(faq|frequently asked)\b/i.test(ctx.headings.map(function (h) { return h.text; }).join(' '));
      var pts = (q.length >= 2 ? 6 : q.length ? 3 : 0) + (faq ? 4 : 0);
      checks.push(C({ id: 'questions', title: 'Question-based headings & FAQ', status: byPoints(pts, 10), points: pts, max: 10,
        msg: S.plural(q.length, 'question-style heading') + (faq ? ' and an FAQ section.' : '; no FAQ section.'),
        details: H.list('Question headings', q, function (h) { return esc(h.text); }, 10),
        why: 'People ask AI assistants full questions. Headings phrased as those questions, each followed by a direct answer, map neatly onto how AI engines retrieve and quote passages.',
        fix: 'Add an FAQ block with 4–8 real customer questions as H2/H3 headings, each answered in 2–3 sentences, and mark it up with FAQPage schema.' }));
    })();

    // Facts & citations
    (function () {
      var nums = (ctx.mainText.match(/\b\d+(\.\d+)?\s?(%|percent|years?|minutes?|hours?|days?|£|\$|€)|[£$€]\s?\d+/gi) || []).length;
      var cites = ctx.links.filter(function (l) { return l.kind === 'external' && !/(facebook|instagram|twitter|x\.com|linkedin|youtube|tiktok)/i.test(l.host); }).length;
      var pts = (nums >= 3 ? 5 : nums ? 3 : 0) + (cites ? 5 : 0);
      checks.push(C({ id: 'facts', title: 'Facts, figures & sources', status: byPoints(pts, 10), points: pts, max: 10,
        msg: S.plural(nums, 'concrete figure') + ' (prices, times, percentages) and ' + S.plural(cites, 'outbound source link') + '.',
        why: 'Generative engines prefer specific, verifiable statements ("call-outs within 60 minutes", "from £89") and pages that cite sources. Vague marketing copy is rarely quoted.',
        fix: 'Replace vague claims with specific numbers, and link to the official source for every statistic or regulation you mention.' }));
    })();

    // Entity clarity
    (function () {
      var org = ctx.findSchema(function (t) { return /Organization|LocalBusiness|Corporation|Plumber|Store|Restaurant|ProfessionalService/.test(t); })[0];
      var name = (org && org.name) || ctx.og['og:site_name'];
      var sameAs = org && org.sameAs ? (Array.isArray(org.sameAs) ? org.sameAs.length : 1) : 0;
      var pts = (name ? 4 : 0) + (sameAs >= 2 ? 3 : sameAs ? 1 : 0) + (ctx.trust.about ? 3 : 0);
      checks.push(C({ id: 'entity', title: 'Brand entity clarity', status: byPoints(pts, 10), points: pts, max: 10,
        msg: (name ? 'Brand name declared ("' + S.truncate(String(name), 60) + '")' : 'No brand name in schema or og:site_name') + '; ' + S.plural(sameAs, 'sameAs profile') + '; ' + (ctx.trust.about ? 'About page linked.' : 'no About page link.'),
        why: 'AI models build a picture of your brand as an "entity". Consistent name, logo, profiles (sameAs) and an About page help them recognise and recommend you correctly.',
        fix: 'Declare the brand in Organization schema with name, logo, url and sameAs links to your Google Business Profile, LinkedIn, Facebook etc., set og:site_name, and link an About page.' }));
    })();

    // Server-rendered content
    (function () {
      var spa = !!ctx.doc.querySelector('#root:empty, #app:empty, #__next:empty, [data-reactroot]:empty, app-root:empty');
      var wc = ctx.allWordCount, pts, st, msg;
      if (wc >= 150) { pts = 15; st = 'pass'; msg = 'Content is present in the raw HTML (' + wc + ' words), so crawlers that do not run JavaScript can read it.'; }
      else if (spa || ctx.scripts.length > 5) { pts = 2; st = 'crit'; msg = 'Only ' + wc + ' words in the raw HTML and an app container' + (spa ? ' is empty' : ' with many scripts') + ': the content is probably rendered by JavaScript, which most AI crawlers do not run.'; }
      else { pts = 6; st = 'warn'; msg = 'Very little text in the raw HTML (' + wc + ' words).'; }
      checks.push(C({ id: 'ssr', title: 'Content visible without JavaScript', status: st, points: pts, max: 15, msg: msg,
        why: 'Google can render JavaScript, but GPTBot, ClaudeBot, PerplexityBot and most other AI crawlers read only the raw HTML. If your text is injected by JavaScript, they see an empty page.',
        fix: 'Use server-side rendering or static generation (e.g. Next.js, Astro, Vite SSG, or a prerender service) so the full text is in the HTML response.' }));
    })();

    // Semantic HTML
    (function () {
      var hasArticle = !!ctx.doc.querySelector('article'), sections = ctx.doc.querySelectorAll('section').length;
      var pts = (ctx.hasMain ? 3 : 0) + (hasArticle || sections ? 2 : 0);
      checks.push(C({ id: 'semantic', title: 'Semantic HTML structure', status: byPoints(pts, 5), points: pts, max: 5,
        msg: [ctx.hasMain ? '<main> present' : 'no <main> element', hasArticle ? '<article> present' : (sections ? sections + ' <section> elements' : 'no <article>/<section>')].join('; ') + '.',
        why: 'Semantic elements separate the real content from menus and footers, helping crawlers and AI extractors find the passage worth quoting.',
        fix: 'Wrap the main content in <main> (and <article> for posts), use <section> with headings for each part, and keep navigation in <nav>/<header>/<footer>.' }));
    })();

    return finish({ id: 'ai', name: 'AI Visibility', weight: 15, desc: 'How ready the page is to be read, understood and cited by ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews (GEO / AEO).', checks: checks });
  }

  /* =========================================================== SOCIAL */
  function social(ctx) {
    var checks = [], og = ctx.og, tw = ctx.tw;
    function tagCheck(id, label, val, max, extra) {
      var ok = !!val;
      checks.push(C(Object.assign({ id: id, title: label, status: ok ? 'pass' : (max >= 10 ? 'crit' : 'warn'), points: ok ? max : 0, max: max,
        msg: ok ? label + ': "' + S.truncate(val, 140) + '"' : label + ' is missing.' }, extra || {})));
    }
    tagCheck('og-title', 'og:title', og['og:title'], 10, { why: 'The headline shown when the page is shared on Facebook, LinkedIn, WhatsApp, Slack and others.', fix: 'Add <meta property="og:title" content="…"> (up to ~60 characters).' });
    tagCheck('og-desc', 'og:description', og['og:description'], 10, { why: 'The supporting line under the headline in social shares.', fix: 'Add <meta property="og:description" content="…"> (up to ~155 characters).' });
    (function () {
      var img = og['og:image'], abs = /^https:\/\//i.test(img);
      checks.push(C({ id: 'og-image', title: 'og:image', status: !img ? 'crit' : abs ? 'pass' : 'warn', points: !img ? 0 : abs ? 15 : 8, max: 15,
        msg: !img ? 'og:image is missing, so shares show no picture (or a random one).' : abs ? 'og:image is set to an absolute HTTPS URL.' : 'og:image should be an absolute https:// URL (found "' + S.truncate(img, 80) + '").',
        why: 'Posts with a large image get far more engagement. Without og:image, platforms guess or show nothing.',
        fix: 'Add <meta property="og:image" content="https://…/share.jpg"> using a 1200×630 px image under 5 MB, with an absolute URL.' }));
    })();
    tagCheck('og-url', 'og:url', og['og:url'], 5, { why: 'The canonical address that social platforms attribute shares and likes to.', fix: 'Add <meta property="og:url" content="https://yourdomain.com/page/">.' });
    tagCheck('og-type', 'og:type', og['og:type'], 5, { why: 'Tells platforms whether this is a website, article, product and so on.', fix: 'Add <meta property="og:type" content="website"> (or "article" for posts).' });
    tagCheck('og-site', 'og:site_name', og['og:site_name'], 5, { why: 'Shows your brand name on the share card and helps AI tools identify the brand.', fix: 'Add <meta property="og:site_name" content="Your Brand">.' });
    (function () {
      var have = ['og:image:width', 'og:image:height', 'og:image:alt'].filter(function (k) { return og[k]; });
      checks.push(C({ id: 'og-image-meta', title: 'og:image size & alt', status: !og['og:image'] ? 'info' : have.length === 3 ? 'pass' : 'warn', points: !og['og:image'] ? 0 : have.length === 3 ? 5 : have.length, max: og['og:image'] ? 5 : 0,
        msg: !og['og:image'] ? 'No og:image to describe.' : have.length === 3 ? 'Image width, height and alt are declared.' : 'Missing ' + ['og:image:width', 'og:image:height', 'og:image:alt'].filter(function (k) { return !og[k]; }).join(', ') + '.',
        why: 'Declaring the size lets platforms render the card immediately on first share; alt text makes the image accessible.',
        fix: 'Add og:image:width (1200), og:image:height (630) and og:image:alt.' }));
    })();
    (function () {
      var card = tw['twitter:card'], valid = /^(summary|summary_large_image|app|player)$/.test(card);
      checks.push(C({ id: 'tw-card', title: 'twitter:card', status: valid ? 'pass' : card ? 'warn' : 'warn', points: valid ? 10 : card ? 4 : 3, max: 10,
        msg: valid ? 'twitter:card = "' + card + '".' : card ? 'Invalid twitter:card value "' + card + '".' : 'No twitter:card; X will show a small plain link (it does fall back to OG tags for text).',
        why: 'The card type decides whether X (Twitter) shows a large image preview or a small link.',
        fix: 'Add <meta name="twitter:card" content="summary_large_image">.' }));
    })();
    (function () {
      var have = ['title', 'description', 'image'].filter(function (k) { return tw['twitter:' + k] || og['og:' + k]; });
      checks.push(C({ id: 'tw-content', title: 'X (Twitter) title, description & image', status: have.length === 3 ? 'pass' : have.length ? 'warn' : 'crit', points: Math.round(have.length / 3 * 10), max: 10,
        msg: have.length === 3 ? 'X has a title, description and image (directly or via OG fallbacks).' : 'Missing for X: ' + ['title', 'description', 'image'].filter(function (k) { return have.indexOf(k) === -1; }).join(', ') + ' (neither twitter: nor og: tags).',
        why: 'X falls back to Open Graph tags, so you only need twitter: tags if you want different wording.',
        fix: 'Set the og: tags, and optionally twitter:title / twitter:description / twitter:image for X-specific copy.' }));
    })();
    tagCheck('tw-site', 'twitter:site', tw['twitter:site'], 5, { status: tw['twitter:site'] ? 'pass' : 'warn', why: 'Credits your X account on cards shared from your site.', fix: 'Add <meta name="twitter:site" content="@yourhandle">.' });

    checks.push(C({ id: 'previews', title: 'Share previews', status: 'info', msg: 'How this page will look when shared on Facebook, X and LinkedIn.', details: S.socialPreviews(ctx),
      why: 'Seeing the preview catches truncated titles, missing images and wrong descriptions before customers do.', fix: 'Adjust the og: and twitter: tags until each preview looks right.' }));
    return finish({ id: 'social', name: 'Social Media Tags', weight: 5, desc: 'Open Graph and X (Twitter) card tags that control how shares look.', checks: checks });
  }

  S.socialPreviews = function (ctx) {
    var og = ctx.og, tw = ctx.tw;
    var title = og['og:title'] || ctx.title || '(no title)', desc = og['og:description'] || ctx.desc || '';
    var img = og['og:image'] || tw['twitter:image'] || '';
    var u = S.absUrl(og['og:url'] || ctx.urlForChecks), host = u ? u.hostname.replace(/^www\./, '') : 'yourwebsite.com';
    var imgUrl = (function () { var x = S.absUrl(img, ctx.base); return x && /^https?:$/.test(x.protocol) ? x.href : ''; })();
    function imageBox(ratio) {
      return '<div class="social-img relative bg-slate-200 ' + ratio + ' grid place-items-center text-slate-500 text-xs overflow-hidden">' +
        (imgUrl ? '<button type="button" class="load-img rounded-md bg-white/90 border border-slate-300 px-3 py-1.5 font-medium hover:bg-white" data-src="' + esc(imgUrl) + '">Load image preview</button>' : '<span>No og:image</span>') + '</div>';
    }
    var fb = '<div class="border border-slate-300 rounded-md overflow-hidden bg-white">' + imageBox('aspect-[1.91/1]') + '<div class="bg-[#f0f2f5] px-3 py-2"><div class="text-[11px] uppercase text-slate-500 truncate">' + esc(host) + '</div><div class="font-semibold text-[15px] text-slate-900 leading-snug line-clamp-2 break-words">' + esc(S.truncate(title, 88)) + '</div><div class="text-[13px] text-slate-600 line-clamp-1 break-words">' + esc(S.truncate(desc, 110)) + '</div></div></div>';
    var large = (tw['twitter:card'] || 'summary_large_image') === 'summary_large_image';
    var xcard = large
      ? '<div class="border border-slate-200 rounded-2xl overflow-hidden bg-white relative">' + imageBox('aspect-[1.91/1]') + '<div class="absolute left-2 bottom-2 bg-black/70 text-white text-[12px] rounded px-1.5 py-0.5 max-w-[90%] truncate">' + esc(S.truncate(tw['twitter:title'] || title, 70)) + '</div></div><div class="text-[12px] text-slate-500 mt-1">From ' + esc(host) + '</div>'
      : '<div class="border border-slate-200 rounded-2xl overflow-hidden bg-white flex"><div class="w-24 shrink-0">' + imageBox('aspect-square') + '</div><div class="px-3 py-2 min-w-0"><div class="text-[12px] text-slate-500">' + esc(host) + '</div><div class="text-[14px] text-slate-900 truncate">' + esc(tw['twitter:title'] || title) + '</div><div class="text-[13px] text-slate-500 line-clamp-2">' + esc(tw['twitter:description'] || desc) + '</div></div></div>';
    var li = '<div class="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">' + imageBox('aspect-[1.91/1]') + '<div class="px-3 py-2"><div class="font-semibold text-[14px] text-slate-900 leading-snug line-clamp-2 break-words">' + esc(S.truncate(title, 100)) + '</div><div class="text-[12px] text-slate-500 truncate">' + esc(host) + '</div></div></div>';
    return '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
      '<div class="min-w-0"><div class="text-xs font-semibold text-slate-600 mb-2">Facebook</div>' + fb + '</div>' +
      '<div class="min-w-0"><div class="text-xs font-semibold text-slate-600 mb-2">X (Twitter)</div>' + xcard + '</div>' +
      '<div class="min-w-0"><div class="text-xs font-semibold text-slate-600 mb-2">LinkedIn</div>' + li + '</div></div>' +
      (imgUrl ? '<p class="text-[11px] text-slate-400 mt-2">Images load from the audited site only when you click "Load image preview".</p>' : '');
  };

  /* =========================================================== ACCESSIBILITY */
  function accessibility(ctx) {
    var checks = [], doc = ctx.doc;
    checks.push(C({ id: 'lang', title: 'Page language', status: ctx.lang ? 'pass' : 'crit', points: ctx.lang ? 10 : 0, max: 10,
      msg: ctx.lang ? '<html lang="' + ctx.lang + '"> is set.' : 'No lang attribute on <html>.',
      why: 'Screen readers use the language to pronounce words correctly; search engines use it to serve the right audience.', fix: 'Add lang="en" (or en-GB, etc.) to the <html> tag.' }));
    var imgs = ctx.images, missing = imgs.filter(function (i) { return i.alt === null; }).length;
    checks.push(C({ id: 'a11y-alt', title: 'Images have text alternatives', status: !missing ? 'pass' : missing / Math.max(1, imgs.length) > 0.5 ? 'crit' : 'warn', points: imgs.length ? Math.round((imgs.length - missing) / imgs.length * 15) : 15, max: 15,
      msg: missing ? S.plural(missing, 'image') + ' have no alt attribute at all (see On-Page for the list).' : 'Every image has an alt attribute.',
      why: 'Blind and low-vision users hear the alt text instead of seeing the image.', fix: 'Add alt to every <img>: descriptive for meaningful images, alt="" for decoration.' }));
    (function () {
      var fields = S.$$('input, select, textarea', doc).filter(function (el) { return !/^(hidden|submit|button|reset|image)$/i.test(el.getAttribute('type') || ''); });
      var unlabeled = fields.filter(function (el) {
        var id = el.getAttribute('id');
        return !(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title') || el.closest('label') || (id && doc.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]')));
      });
      if (!fields.length) { checks.push(C({ id: 'labels', title: 'Form field labels', status: 'pass', msg: 'No form fields on the page.' })); return; }
      checks.push(C({ id: 'labels', title: 'Form field labels', status: unlabeled.length ? 'crit' : 'pass', points: Math.round((fields.length - unlabeled.length) / fields.length * 15), max: 15,
        msg: unlabeled.length ? unlabeled.length + ' of ' + fields.length + ' form fields have no label.' : 'All ' + fields.length + ' form fields are labelled.',
        details: H.list('Unlabelled fields', unlabeled, function (el) { return H.code('<' + el.tagName.toLowerCase() + ' name="' + (el.getAttribute('name') || '') + '" placeholder="' + (el.getAttribute('placeholder') || '') + '">'); }, 10),
        why: 'Placeholder text disappears while typing and is not a label. Unlabelled fields are unusable with a screen reader, and lost enquiries are lost revenue.',
        fix: 'Give each field a visible <label for="id">, or at least an aria-label.' }));
    })();
    (function () {
      var btns = S.$$('button, [role="button"], input[type="submit"], input[type="button"]', doc);
      var noName = btns.filter(function (b) { return !(S.clean(b.textContent) || b.getAttribute('aria-label') || b.getAttribute('aria-labelledby') || b.getAttribute('title') || b.getAttribute('value') || (b.querySelector('img[alt]') && S.clean(b.querySelector('img[alt]').getAttribute('alt')))); });
      if (!btns.length) return;
      checks.push(C({ id: 'buttons', title: 'Buttons have accessible names', status: noName.length ? 'warn' : 'pass', points: noName.length ? Math.max(0, 10 - noName.length * 3) : 10, max: 10,
        msg: noName.length ? S.plural(noName.length, 'button') + ' with no text or aria-label (often icon-only buttons).' : 'All ' + btns.length + ' buttons have names.',
        why: 'An icon-only button is announced simply as "button", so screen-reader users cannot tell what it does.', fix: 'Add visible text or aria-label="Open menu" etc. to icon buttons.' }));
    })();
    var noTextLinks = ctx.links.filter(function (l) { return l.kind !== 'empty' && !l.text; }).length;
    checks.push(C({ id: 'link-names', title: 'Links have discernible text', status: noTextLinks ? 'warn' : 'pass', points: noTextLinks ? Math.max(0, 10 - noTextLinks * 3) : 10, max: 10,
      msg: noTextLinks ? S.plural(noTextLinks, 'link') + ' with no text, alt or aria-label.' : 'All links have text.',
      why: 'Screen readers read links out of context; a link with no name is announced only as its URL or "link".', fix: 'Give image links alt text and icon links an aria-label.' }));
    (function () {
      var ids = {}, dups = [];
      S.$$('[id]', doc).forEach(function (el) { var id = el.getAttribute('id'); if (ids[id]) { if (ids[id] === 1) dups.push(id); ids[id]++; } else ids[id] = 1; });
      checks.push(C({ id: 'dup-ids', title: 'Unique element IDs', status: dups.length ? 'warn' : 'pass', points: dups.length ? 5 : 10, max: 10,
        msg: dups.length ? S.plural(dups.length, 'duplicated id') + ': ' + dups.slice(0, 6).join(', ') + '.' : 'No duplicate IDs.',
        why: 'Duplicate IDs break label associations, skip links and ARIA references.', fix: 'Make every id unique on the page.' }));
    })();
    var iframesNoTitle = ctx.iframes.filter(function (f) { return !f.title; });
    if (ctx.iframes.length) checks.push(C({ id: 'iframes', title: 'Iframe titles', status: iframesNoTitle.length ? 'warn' : 'pass', points: iframesNoTitle.length ? 2 : 5, max: 5,
      msg: iframesNoTitle.length ? iframesNoTitle.length + ' of ' + ctx.iframes.length + ' iframes (maps, videos) have no title.' : 'All iframes have titles.',
      why: 'The title tells screen-reader users what an embedded map or video is.', fix: 'Add title="Map of our Leeds office" etc. to each iframe.' }));
    var zoomOff = /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/.test(ctx.viewport);
    checks.push(C({ id: 'zoom', title: 'Pinch-zoom allowed', status: zoomOff ? 'crit' : 'pass', points: zoomOff ? 0 : 10, max: 10,
      msg: zoomOff ? 'The viewport disables zooming (user-scalable=no or maximum-scale=1).' : 'Users can zoom the page.',
      why: 'Many people with low vision rely on pinch-zoom. Disabling it fails WCAG.', fix: 'Remove user-scalable=no and maximum-scale from the viewport meta tag.' }));
    var posTab = S.$$('[tabindex]', doc).filter(function (el) { return parseInt(el.getAttribute('tabindex'), 10) > 0; }).length;
    checks.push(C({ id: 'tabindex', title: 'Keyboard focus order', status: posTab ? 'warn' : 'pass', points: posTab ? 2 : 5, max: 5,
      msg: posTab ? S.plural(posTab, 'element') + ' with a positive tabindex, which scrambles keyboard order.' : 'No positive tabindex values.',
      why: 'Positive tabindex values force an unnatural tab order for keyboard users.', fix: 'Use tabindex="0" or "-1" only, and order the HTML logically.' }));
    return finish({ id: 'a11y', name: 'Accessibility', weight: 5, desc: 'Basic accessibility checks that also affect usability and SEO. Colour contrast and keyboard behaviour need a manual test.', checks: checks });
  }

  /* =========================================================== LOCAL SEO */
  var LOCAL_TYPES = /LocalBusiness|Plumber|Electrician|HVACBusiness|RoofingContractor|GeneralContractor|HomeAndConstructionBusiness|Locksmith|MovingCompany|HousePainter|Dentist|MedicalBusiness|MedicalClinic|Physician|Optician|Pharmacy|Restaurant|FoodEstablishment|CafeOrCoffeeShop|Bakery|BarOrPub|Store|AutoRepair|AutomotiveBusiness|AutoDealer|BeautySalon|HairSalon|DaySpa|NailSalon|HealthAndBeautyBusiness|LegalService|Attorney|Notary|AccountingService|FinancialService|InsuranceAgency|RealEstateAgent|ProfessionalService|Hotel|LodgingBusiness|ExerciseGym|SportsActivityLocation|ChildCare|Florist|PetStore|VeterinaryCare|DryCleaningOrLaundry|EmploymentAgency|TravelAgency/;

  function local(ctx) {
    var checks = [], doc = ctx.doc;
    var lb = ctx.findSchema(function (t) { return LOCAL_TYPES.test(t); });
    var tel = ctx.links.filter(function (l) { return l.scheme === 'tel'; });
    var addressEl = doc.querySelector('address, [itemprop="address"]');
    var maps = ctx.iframes.some(function (f) { return /google\.[^/]+\/maps|maps\.google|openstreetmap|bing\.com\/maps/i.test(f.src); }) || ctx.links.some(function (l) { return /google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/i.test(l.href || ''); });
    var applicable = lb.length || tel.length || addressEl || maps;
    if (!applicable) return finish({ id: 'local', name: 'Local SEO', weight: 5, applicable: false, desc: 'No local-business signals (address, phone link, LocalBusiness schema, map) found, so Local SEO is not scored for this page.', checks: [C({ id: 'na', title: 'Local SEO not applicable', msg: 'This page shows no local-business signals. If you serve customers in a specific area, add your address, a click-to-call phone link and LocalBusiness schema.', why: 'Local SEO helps businesses appear in the Google Map Pack and "near me" searches.' })] });
    var biz = lb[0] || {};
    var fields = ['name', 'address', 'telephone', 'openingHoursSpecification|openingHours', 'geo', 'url', 'image|logo', 'priceRange'];
    var have = fields.filter(function (f) { return f.split('|').some(function (k) { return biz[k]; }); });
    var lbPts = lb.length ? Math.round(have.length / fields.length * 25) : 0;
    checks.push(C({ id: 'lb-schema', title: 'LocalBusiness schema', status: !lb.length ? 'crit' : have.length >= 6 ? 'pass' : 'warn', points: lbPts, max: 25,
      msg: !lb.length ? 'No LocalBusiness (or subtype such as Plumber, Dentist) schema.' : ctx.typesOf(biz).join('/') + ' schema with ' + have.length + ' of ' + fields.length + ' key fields' + (have.length < fields.length ? '; missing: ' + fields.filter(function (f) { return have.indexOf(f) === -1; }).map(function (f) { return f.split('|')[0]; }).join(', ') : '') + '.',
      why: 'LocalBusiness schema states your name, address, phone, hours and service area in a form Google and AI assistants can trust, supporting Map Pack and "near me" visibility.',
      fix: 'Add LocalBusiness JSON-LD (use the most specific subtype) with name, address, telephone, openingHoursSpecification, geo, url, image and priceRange, matching your Google Business Profile exactly.' }));
    checks.push(C({ id: 'tel', title: 'Click-to-call phone link', status: tel.length ? 'pass' : 'warn', points: tel.length ? 15 : 0, max: 15,
      msg: tel.length ? 'Phone link found: ' + tel[0].href.replace(/^tel:/i, '') + '.' : 'No tel: link; mobile visitors cannot tap to call.',
      why: 'Most local searches happen on phones. A tap-to-call link turns searchers into calls instantly.', fix: 'Wrap the phone number in <a href="tel:+441130000000">.' }));
    var addr = !!addressEl || !!biz.address;
    checks.push(C({ id: 'nap', title: 'Name, address & phone (NAP) on page', status: addr && tel.length ? 'pass' : 'warn', points: (addr ? 8 : 0) + (tel.length ? 7 : 0), max: 15,
      msg: [addr ? 'address present' : 'no address found', tel.length ? 'phone present' : 'no phone link'].join('; ') + '.',
      why: 'Consistent name, address and phone across your site, Google Business Profile and directories is a core local ranking factor.', fix: 'Show the full NAP in the footer (in an <address> element) exactly as on your Google Business Profile.' }));
    checks.push(C({ id: 'map', title: 'Map or directions', status: maps ? 'pass' : 'warn', points: maps ? 10 : 0, max: 10,
      msg: maps ? 'A map embed or Google Maps link is present.' : 'No map embed or Google Maps link.',
      why: 'A map reassures visitors you are local and helps them find you.', fix: 'Embed your Google Maps location on the contact page or link to your Google Business Profile.' }));
    var hours = !!(biz.openingHoursSpecification || biz.openingHours) || /\b(mon|monday)\b[\s\S]{0,40}\b(\d{1,2}(:\d{2})?\s?(am|pm)?)/i.test(ctx.bodyText);
    checks.push(C({ id: 'hours', title: 'Opening hours', status: hours ? 'pass' : 'warn', points: hours ? 10 : 0, max: 10,
      msg: hours ? 'Opening hours are shown or marked up.' : 'No opening hours found.',
      why: 'Hours answer one of the most common local questions and are shown directly in search and AI answers.', fix: 'Show opening hours on the page and add openingHoursSpecification to your schema.' }));
    var city = biz.address && (biz.address.addressLocality || (typeof biz.address === 'string' ? '' : ''));
    if (city) {
      var inTitle = S.hasTerm(ctx.title + ' ' + ctx.h1s.map(function (h) { return h.text; }).join(' '), city);
      checks.push(C({ id: 'city', title: 'Location in title / H1', status: inTitle ? 'pass' : 'warn', points: inTitle ? 15 : 5, max: 15,
        msg: inTitle ? '"' + city + '" appears in the title or H1.' : 'Your town/city ("' + city + '") is not in the title or H1.',
        why: 'Including the location tells Google which area the page serves, which matters for "[service] in [town]" searches.', fix: 'Add the main town or area to the title and H1, e.g. "Emergency Plumber in ' + city + '".' }));
    }
    var reviews = ctx.schemaObjects.some(function (o) { return o.aggregateRating || o.review; });
    checks.push(C({ id: 'reviews', title: 'Reviews & ratings', status: reviews ? 'pass' : 'warn', points: reviews ? 10 : 3, max: 10,
      msg: reviews ? 'Review/rating schema found.' : 'No review or rating markup found.',
      why: 'Visible customer reviews build trust; AI assistants frequently mention ratings when recommending local businesses.', fix: 'Show genuine reviews (e.g. from Google) on the page. Only mark up reviews collected on your own site, following Google\'s review guidelines.' }));
    return finish({ id: 'local', name: 'Local SEO', weight: 5, applicable: true, desc: 'Signals that help a local business appear in the Map Pack, "near me" searches and AI recommendations.', checks: checks });
  }

  /* =========================================================== REPORT */
  S.MODULE_ORDER = ['onpage', 'technical', 'content', 'keywords', 'links', 'ai', 'social', 'a11y', 'local'];

  S.buildReport = function (ctx) {
    var modules = [onPage(ctx), technical(ctx), content(ctx), keywords(ctx), links(ctx), aiVisibility(ctx), social(ctx), accessibility(ctx), local(ctx)];
    var wSum = 0, sSum = 0;
    modules.forEach(function (m) { if (m.score !== null && m.applicable !== false) { wSum += m.weight; sSum += m.weight * m.score; } });
    var overall = wSum ? Math.round(sSum / wSum) : 0;
    var counts = { pass: 0, warn: 0, crit: 0, info: 0 };
    var actions = [];
    modules.forEach(function (m) {
      if (m.applicable === false) return;
      m.checks.forEach(function (c) {
        if (c.loading) return;
        counts[c.status] = (counts[c.status] || 0) + 1;
        if ((c.status === 'crit' || c.status === 'warn') && c.max > 0 && m.maxPoints) {
          var gain = (c.max - c.points) / m.maxPoints * m.weight / wSum * 100;
          actions.push({ module: m, check: c, gain: gain });
        }
      });
    });
    actions.sort(function (a, b) { return (a.check.status === 'crit' ? 0 : 1) - (b.check.status === 'crit' ? 0 : 1) || b.gain - a.gain; });
    var pending = modules.some(function (m) { return m.checks.some(function (c) { return c.loading; }); });
    return { ctx: ctx, modules: modules, overall: overall, counts: counts, actions: actions, pending: pending };
  };
})(window.SEO);
