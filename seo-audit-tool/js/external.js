/* External data: robots.txt, sitemap, llms.txt (via CORS proxy), Google PageSpeed Insights,
   DataForSEO backlinks (optional, user's own credentials) and a local Ollama client for AI features. */
(function (S) {
  'use strict';
  var esc = S.esc;

  /* ---------- robots.txt ---------- */
  S.parseRobots = function (txt) {
    var groups = [], cur = null, lastWasAgent = false, sitemaps = [];
    String(txt || '').split(/\r?\n/).forEach(function (line) {
      line = line.replace(/#.*$/, '').trim();
      if (!line) return;
      var i = line.indexOf(':');
      if (i < 0) return;
      var k = line.slice(0, i).trim().toLowerCase(), v = line.slice(i + 1).trim();
      if (k === 'user-agent') {
        if (!cur || !lastWasAgent) { cur = { agents: [], rules: [] }; groups.push(cur); }
        cur.agents.push(v.toLowerCase());
        lastWasAgent = true;
        return;
      }
      lastWasAgent = false;
      if (k === 'sitemap') { if (v) sitemaps.push(v); return; }
      if (cur && (k === 'allow' || k === 'disallow')) cur.rules.push({ type: k, path: v });
    });
    return { groups: groups, sitemaps: sitemaps };
  };

  function pathRegex(p) {
    var anchored = /\$$/.test(p);
    var body = (anchored ? p.slice(0, -1) : p).replace(/[.+?^{}()|[\]\\$]/g, '\\$&').replace(/\*/g, '.*');
    return new RegExp('^' + body + (anchored ? '$' : ''));
  }

  /* Google-style evaluation: the most specific matching user-agent group(s); longest matching rule wins; ties go to Allow. */
  S.robotsCheck = function (parsed, agent, path) {
    agent = String(agent).toLowerCase();
    var specific = parsed.groups.filter(function (g) { return g.agents.some(function (a) { return a !== '*' && a === agent; }); });
    var via = agent;
    if (!specific.length) {
      specific = parsed.groups.filter(function (g) { return g.agents.some(function (a) { return a !== '*' && agent.indexOf(a) === 0; }); });
    }
    if (!specific.length) { specific = parsed.groups.filter(function (g) { return g.agents.indexOf('*') !== -1; }); via = '*'; }
    if (!specific.length) return { allowed: true, via: 'no matching group' };
    var best = null;
    specific.forEach(function (g) {
      g.rules.forEach(function (r) {
        if (!r.path) return;
        var re;
        try { re = pathRegex(r.path); } catch (e) { return; }
        if (re.test(path || '/')) {
          if (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.type === 'allow')) best = r;
        }
      });
    });
    return { allowed: !best || best.type === 'allow', via: via, rule: best };
  };

  /* ---------- Site files ---------- */
  S.fetchSiteFiles = function (pageUrl, onUpdate) {
    var u = new URL(pageUrl), origin = u.origin;
    var robotsUrl = origin + '/robots.txt';
    var state = {
      robots: { loading: true },
      sitemap: { loading: true },
      llms: { loading: true }
    };
    onUpdate(state);
    var robotsP = S.fetchViaProxies(robotsUrl, 'text', 12000).then(function (r) {
      state.robots = r.ok ? { ok: true, url: robotsUrl, text: r.text, parsed: S.parseRobots(r.text) } : { ok: false, unreachable: !!r.unreachable, url: robotsUrl, error: r.error || 'not found' };
      onUpdate(state);
      return state.robots;
    });
    var llmsP = S.fetchViaProxies(origin + '/llms.txt', 'text', 12000).then(function (r) {
      state.llms = r.ok ? { ok: true, text: r.text } : { ok: false, unreachable: !!r.unreachable, error: r.error };
      onUpdate(state);
    });
    var sitemapP = robotsP.then(async function (robots) {
      var candidates = [];
      if (robots.ok) robots.parsed.sitemaps.forEach(function (s) { if (candidates.indexOf(s) === -1) candidates.push(s); });
      [origin + '/sitemap.xml', origin + '/sitemap_index.xml', origin + '/wp-sitemap.xml'].forEach(function (s) { if (candidates.indexOf(s) === -1) candidates.push(s); });
      candidates = candidates.slice(0, 4);
      var tried = [], allUnreachable = true;
      for (var i = 0; i < candidates.length; i++) {
        tried.push(candidates[i].replace(origin, '') || candidates[i]);
        var r = await S.fetchViaProxies(candidates[i], 'xml', 15000);
        if (r.ok) { state.sitemap = parseSitemap(r.text, candidates[i], pageUrl); onUpdate(state); return; }
        if (!r.unreachable) allUnreachable = false;
      }
      state.sitemap = { ok: false, unreachable: allUnreachable, tried: tried };
      onUpdate(state);
    });
    return Promise.all([robotsP, llmsP, sitemapP]);
  };

  function parseSitemap(xml, url, pageUrl) {
    var d = new DOMParser().parseFromString(xml.trim(), 'application/xml');
    var root = d.documentElement, type = root.localName.toLowerCase();
    var entries = Array.prototype.slice.call(d.getElementsByTagNameNS('*', type === 'sitemapindex' ? 'sitemap' : 'url'));
    var locs = entries.map(function (e) { var l = e.getElementsByTagNameNS('*', 'loc')[0]; return l ? S.clean(l.textContent) : ''; }).filter(Boolean);
    var withLastmod = entries.filter(function (e) { return e.getElementsByTagNameNS('*', 'lastmod').length; }).length;
    var norm = function (x) { var v = S.absUrl(x); return v ? (S.hostKey(v.hostname) + v.pathname.replace(/\/$/, '')).toLowerCase() : x; };
    var target = norm(pageUrl);
    return {
      ok: true, url: url, type: type, count: entries.length, lastmodPct: S.pct(withLastmod, entries.length),
      containsPage: type === 'urlset' ? locs.some(function (l) { return norm(l) === target; }) : null,
      sample: locs.slice(0, 10)
    };
  }

  /* ---------- Google PageSpeed Insights ---------- */
  S.runPSI = async function (pageUrl, strategy, key) {
    var api = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=' + encodeURIComponent(pageUrl) + '&strategy=' + strategy +
      ['performance', 'accessibility', 'best-practices', 'seo'].map(function (c) { return '&category=' + c; }).join('') + (key ? '&key=' + encodeURIComponent(key) : '');
    var res = await S.fetchWithTimeout(api, 120000);
    var j = null;
    try { j = await res.json(); } catch (e) { j = null; }
    if (!res.ok || !j || j.error) {
      var m = j && j.error && j.error.message ? j.error.message : 'HTTP ' + res.status;
      if (res.status === 429) m = 'Google\'s free quota for keyless requests is used up (HTTP 429).';
      throw new Error(S.truncate(m, 220));
    }
    return parsePSI(j);
  };

  function parsePSI(j) {
    var lr = j.lighthouseResult || {}, cats = lr.categories || {}, audits = lr.audits || {};
    var scores = {};
    ['performance', 'accessibility', 'best-practices', 'seo'].forEach(function (k) { scores[k] = cats[k] && cats[k].score != null ? Math.round(cats[k].score * 100) : null; });
    var metricIds = [['first-contentful-paint', 'First Contentful Paint'], ['largest-contentful-paint', 'Largest Contentful Paint'], ['total-blocking-time', 'Total Blocking Time'], ['cumulative-layout-shift', 'Cumulative Layout Shift'], ['speed-index', 'Speed Index']];
    var lab = metricIds.filter(function (m) { return audits[m[0]]; }).map(function (m) { var a = audits[m[0]]; return { name: m[1], display: a.displayValue || '', score: a.score }; });
    var fm = (j.loadingExperience && j.loadingExperience.metrics) || null;
    var field = !!(fm && fm.LARGEST_CONTENTFUL_PAINT_MS && fm.CUMULATIVE_LAYOUT_SHIFT_SCORE);
    function rating(cat) { return cat === 'FAST' ? 'good' : cat === 'AVERAGE' ? 'needs-improvement' : 'poor'; }
    function labRating(v, good, poor) { return v <= good ? 'good' : v <= poor ? 'needs-improvement' : 'poor'; }
    var cwv;
    if (field) {
      cwv = [
        { name: 'LCP', display: (fm.LARGEST_CONTENTFUL_PAINT_MS.percentile / 1000).toFixed(1) + ' s', rating: rating(fm.LARGEST_CONTENTFUL_PAINT_MS.category) },
        fm.INTERACTION_TO_NEXT_PAINT ? { name: 'INP', display: fm.INTERACTION_TO_NEXT_PAINT.percentile + ' ms', rating: rating(fm.INTERACTION_TO_NEXT_PAINT.category) } : null,
        { name: 'CLS', display: (fm.CUMULATIVE_LAYOUT_SHIFT_SCORE.percentile / 100).toFixed(2), rating: rating(fm.CUMULATIVE_LAYOUT_SHIFT_SCORE.category) }
      ].filter(Boolean);
    } else {
      var lcp = audits['largest-contentful-paint'], tbt = audits['total-blocking-time'], cls = audits['cumulative-layout-shift'];
      cwv = [
        lcp ? { name: 'LCP', display: lcp.displayValue, rating: labRating(lcp.numericValue, 2500, 4000) } : null,
        tbt ? { name: 'TBT', display: tbt.displayValue, rating: labRating(tbt.numericValue, 200, 600) } : null,
        cls ? { name: 'CLS', display: cls.displayValue, rating: labRating(cls.numericValue, 0.1, 0.25) } : null
      ].filter(Boolean);
    }
    var opps = Object.keys(audits).map(function (k) { return audits[k]; }).filter(function (a) {
      if (a.score === null || a.score === undefined || a.score >= 0.9) return false;
      var ms = (a.details && a.details.overallSavingsMs) || (a.metricSavings && (a.metricSavings.LCP || a.metricSavings.FCP || a.metricSavings.TBT)) || 0;
      a._savings = ms;
      return ms > 0 || (a.details && a.details.type === 'opportunity');
    }).sort(function (a, b) { return b._savings - a._savings; }).slice(0, 8).map(function (a) {
      return { title: a.title, display: a.displayValue || (a._savings ? 'save ~' + Math.round(a._savings) + ' ms' : '') };
    });
    return { scores: scores, lab: lab, cwv: cwv, field: field, opportunities: opps, finalUrl: lr.finalDisplayedUrl || lr.finalUrl || '' };
  }

  S.psiPanel = function (d) {
    function ring(label, v) {
      var color = v == null ? '#94a3b8' : v >= 90 ? '#10b981' : v >= 50 ? '#f59e0b' : '#ef4444';
      var off = v == null ? 113.1 : (113.1 * (1 - v / 100)).toFixed(1);
      return '<div class="flex flex-col items-center gap-1"><div class="relative w-14 h-14"><svg viewBox="0 0 44 44" class="w-full h-full -rotate-90"><circle cx="22" cy="22" r="18" fill="none" stroke="#e2e8f0" stroke-width="4"/><circle cx="22" cy="22" r="18" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="113.1" stroke-dashoffset="' + off + '"/></svg><span class="absolute inset-0 grid place-items-center text-sm font-bold" style="color:' + color + '">' + (v == null ? '–' : v) + '</span></div><span class="text-[11px] text-slate-500 text-center">' + esc(label) + '</span></div>';
    }
    var tone = { good: 'text-emerald-600', 'needs-improvement': 'text-amber-600', poor: 'text-red-600' };
    return '<div class="grid grid-cols-4 gap-2 mb-4">' + ring('Performance', d.scores.performance) + ring('Accessibility', d.scores.accessibility) + ring('Best practices', d.scores['best-practices']) + ring('SEO', d.scores.seo) + '</div>' +
      '<div class="text-xs font-semibold text-slate-600 mb-2">Core Web Vitals (' + (d.field ? 'real users, 28 days' : 'lab test') + ')</div>' +
      '<div class="grid grid-cols-3 gap-2 mb-4">' + d.cwv.map(function (m) { return '<div class="rounded-lg bg-slate-50 border border-slate-200 p-2 text-center"><div class="text-[11px] text-slate-500">' + esc(m.name) + '</div><div class="font-bold ' + tone[m.rating] + '">' + esc(m.display) + '</div><div class="text-[10px] text-slate-400">' + esc(m.rating.replace('-', ' ')) + '</div></div>'; }).join('') + '</div>' +
      '<div class="text-xs font-semibold text-slate-600 mb-2">Lab metrics</div><div class="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">' + d.lab.map(function (m) { return '<div class="rounded-lg border border-slate-200 p-2"><div class="text-[10px] text-slate-500 leading-tight">' + esc(m.name) + '</div><div class="text-sm font-semibold">' + esc(m.display) + '</div></div>'; }).join('') + '</div>' +
      (d.opportunities.length ? '<div class="text-xs font-semibold text-slate-600 mb-2">Top opportunities</div><ul class="divide-y divide-slate-100 border border-slate-200 rounded-lg">' + d.opportunities.map(function (o) { return '<li class="px-3 py-2 text-xs flex justify-between gap-3"><span class="min-w-0 break-words">' + esc(o.title) + '</span><span class="shrink-0 text-slate-500">' + esc(o.display) + '</span></li>'; }).join('') + '</ul>' : '');
  };

  /* ---------- DataForSEO backlinks (user-supplied credentials, button-triggered) ---------- */
  S.fetchBacklinks = async function (target, login, password) {
    var auth = 'Basic ' + btoa(unescape(encodeURIComponent(login + ':' + password)));
    async function call(path, body) {
      var res;
      try {
        res = await S.fetchWithTimeout('https://api.dataforseo.com/v3/backlinks/' + path + '/live', 45000, {
          method: 'POST', headers: { 'Authorization': auth, 'Content-Type': 'application/json' }, body: JSON.stringify([body])
        });
      } catch (e) {
        throw new Error(e.name === 'AbortError' ? 'request timed out' : 'network or CORS error reaching api.dataforseo.com (' + e.message + ')');
      }
      var j = null;
      try { j = await res.json(); } catch (e) { j = null; }
      if (!res.ok || !j) throw new Error(res.status === 401 ? 'invalid DataForSEO login or password (HTTP 401)' : 'HTTP ' + res.status);
      if (j.status_code !== 20000) throw new Error(j.status_message || 'API error ' + j.status_code);
      var t = j.tasks && j.tasks[0];
      if (!t || t.status_code !== 20000) throw new Error(t ? t.status_message : 'empty response');
      return t.result && t.result[0];
    }
    var summary = await call('summary', { target: target, include_subdomains: true, backlinks_status_type: 'live' });
    if (!summary) throw new Error('no data returned for ' + target);
    var rd = await call('referring_domains', { target: target, limit: 10, order_by: ['rank,desc'], backlinks_status_type: 'live' }).catch(function () { return null; });
    var an = await call('anchors', { target: target, limit: 10, order_by: ['backlinks,desc'], backlinks_status_type: 'live' }).catch(function () { return null; });
    return {
      target: target,
      summary: summary,
      referring: rd && rd.items ? rd.items.map(function (i) { return { domain: i.domain, rank: i.rank, backlinks: i.backlinks }; }) : [],
      anchors: an && an.items ? an.items.map(function (i) { return { anchor: i.anchor, backlinks: i.backlinks, referring_domains: i.referring_domains }; }) : []
    };
  };

  /* ---------- Ollama (local AI) ---------- */
  S.ollama = {
    base: function () { return String(S.settings.ollamaUrl || 'http://localhost:11434').replace(/\/+$/, ''); },
    listModels: async function () {
      var res = await S.fetchWithTimeout(this.base() + '/api/tags', 4000);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var j = await res.json();
      return (j.models || []).map(function (m) { return m.name; });
    },
    chat: async function (messages, onText, signal) {
      var res = await fetch(this.base() + '/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: signal,
        body: JSON.stringify({ model: S.settings.model, messages: messages, stream: true, options: { temperature: 0.4, num_ctx: 8192 } })
      });
      if (!res.ok) {
        var t = '';
        try { t = await res.text(); } catch (e) { t = ''; }
        throw new Error('Ollama returned HTTP ' + res.status + (t ? ': ' + S.truncate(t, 200) : ''));
      }
      var reader = res.body.getReader(), dec = new TextDecoder(), buf = '', full = '';
      function handle(line) {
        if (!line.trim()) return;
        var obj = JSON.parse(line);
        if (obj.error) throw new Error(obj.error);
        var piece = obj.message && obj.message.content;
        if (piece) { full += piece; onText(S.stripThinking(full)); }
      }
      for (;;) {
        var chunk = await reader.read();
        if (chunk.done) break;
        buf += dec.decode(chunk.value, { stream: true });
        var lines = buf.split('\n');
        buf = lines.pop();
        lines.forEach(handle);
      }
      if (buf.trim()) handle(buf);
      return S.stripThinking(full);
    }
  };
  /* ---------- Hosted AI (Cloudflare Workers AI via /api/ai), used when no local Ollama is reachable ---------- */
  S.cloudAi = {
    endpoint: '/api/ai',
    usable: function () { return /^https?:$/.test(location.protocol); },
    check: async function () {
      var res = await S.fetchWithTimeout(this.endpoint, 5000);
      var j = await res.json().catch(function () { return {}; });
      if (!res.ok || !j.ok) throw new Error(j.error || ('HTTP ' + res.status));
      return j;
    },
    chat: async function (messages, onText, signal) {
      var res = await fetch(this.endpoint, {
        method: 'POST', signal: signal,
        headers: { 'Content-Type': 'application/json', 'X-SEO-Tool': '1' },
        body: JSON.stringify({ messages: messages })
      });
      if (!res.ok) {
        var j = await res.json().catch(function () { return {}; });
        var why = { rate_limited: 'too many requests in a minute, please wait a moment', daily_limit: "today's free AI allowance is used up, please try again tomorrow", forbidden: 'request not allowed' }[j.error];
        throw new Error(why || ('the cloud AI returned HTTP ' + res.status));
      }
      var reader = res.body.getReader(), dec = new TextDecoder(), buf = '', full = '';
      function handle(line) {
        line = line.trim();
        if (line.indexOf('data:') !== 0) return;
        var data = line.slice(5).trim();
        if (!data || data === '[DONE]') return;
        var obj; try { obj = JSON.parse(data); } catch (e) { return; }
        // Workers AI sends number tokens as JSON numbers (e.g. "response": 5), so take the OpenAI-style delta text
        // when present and otherwise stringify the response field.
        var d = obj.choices && obj.choices[0] && obj.choices[0].delta;
        var piece = d && typeof d.content === 'string' ? d.content : (obj.response == null ? '' : String(obj.response));
        if (piece) { full += piece; onText(S.stripThinking(full)); }
      }
      for (;;) {
        var chunk = await reader.read();
        if (chunk.done) break;
        buf += dec.decode(chunk.value, { stream: true });
        var lines = buf.split('\n');
        buf = lines.pop();
        lines.forEach(handle);
      }
      if (buf.trim()) handle(buf);
      return S.stripThinking(full);
    }
  };
  S.stripThinking = function (s) { return String(s).replace(/<think>[\s\S]*?(<\/think>|$)/g, '').replace(/^\s+/, ''); };
})(window.SEO);
