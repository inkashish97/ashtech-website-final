/* Shared helpers: escaping, text statistics, fetching through CORS proxies, storage, safe Markdown. */
window.SEO = window.SEO || {};
(function (S) {
  'use strict';

  S.$ = function (sel, root) { return (root || document).querySelector(sel); };
  S.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  S.esc = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  S.clean = function (s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
  S.truncate = function (s, n) {
    s = String(s == null ? '' : s);
    if (s.length <= n) return s;
    var cut = s.slice(0, n - 1);
    var sp = cut.lastIndexOf(' ');
    return (sp > n * 0.6 ? cut.slice(0, sp) : cut) + '…';
  };
  S.plural = function (n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); };
  S.mdEsc = function (s) { return String(s == null ? '' : s).replace(/([\\`*_[\]|<>])/g, '\\$1'); };
  S.hostKey = function (h) { return String(h || '').toLowerCase().replace(/^www\./, ''); };
  S.absUrl = function (href, base) {
    if (href == null) return null;
    try { return base ? new URL(href, base) : new URL(/^\/\//.test(href) ? 'https:' + href : href); } catch (e) { return null; }
  };
  S.pct = function (n, d) { return d ? Math.round(n / d * 100) : 0; };
  S.clamp = function (n, lo, hi) { return Math.max(lo, Math.min(hi, n)); };

  /* ---------- Storage ---------- */
  S.store = {
    get: function (k, def) {
      try { var v = localStorage.getItem('seoTool.' + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; }
    },
    set: function (k, v) { try { localStorage.setItem('seoTool.' + k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } },
    del: function (k) { try { localStorage.removeItem('seoTool.' + k); } catch (e) { /* storage blocked */ } }
  };

  /* ---------- Fetching ---------- */
  S.fetchWithTimeout = function (url, ms, opts) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, ms || 12000);
    var o = Object.assign({}, opts || {}, { signal: ctrl.signal });
    return fetch(url, o).finally(function () { clearTimeout(timer); });
  };

  var enc = encodeURIComponent;
  var PROXIES = [
    { name: 'allorigins.win', url: function (u) { return 'https://api.allorigins.win/get?url=' + enc(u); }, json: true },
    { name: 'allorigins.win (raw)', url: function (u) { return 'https://api.allorigins.win/raw?url=' + enc(u); } },
    { name: 'codetabs.com', url: function (u) { return 'https://api.codetabs.com/v1/proxy?quest=' + enc(u); } }
  ];

  var VALIDATORS = {
    html: function (t) { return typeof t === 'string' && t.length > 50 && /<(html|head|body|title|meta|div|p)\b/i.test(t); },
    text: function (t) { return typeof t === 'string' && t.trim().length > 0 && !/^\s*</.test(t) && !/<html[\s>]/i.test(t) && t.length < 2000000; },
    xml: function (t) {
      if (typeof t !== 'string' || !/<(urlset|sitemapindex)\b/i.test(t)) return false;
      var d = new DOMParser().parseFromString(t.trim(), 'application/xml');
      return !d.querySelector('parsererror');
    }
  };

  /* Fetch a URL through public CORS proxies. kind: html | text | xml. Resolves {ok, text, via} or {ok:false, status, error}. */
  /* ---------- Local fetch helper (server.py) ---------- */
  S.helper = { available: false, checked: false, allowPrivate: false, hosted: false, label: 'local helper' };
  S.detectHelper = async function () {
    if (!/^https?:$/.test(location.protocol)) { S.helper.checked = true; return false; }
    try {
      var r = await S.fetchWithTimeout('/api/health', 2500, { headers: { 'X-SEO-Tool': '1' } });
      var j = r.ok ? await r.json() : null;
      S.helper.available = !!(j && j.tool === 'ashtech-seo-helper');
      S.helper.allowPrivate = !!(j && j.allowPrivate);
      S.helper.hosted = !!(j && j.mode === 'hosted');
      S.helper.label = S.helper.hosted ? 'ASHTECH fetch service' : 'local helper';
    } catch (e) { S.helper.available = false; }
    S.helper.checked = true;
    return S.helper.available;
  };
  var RETRY_VIA_PROXY = [401, 403, 406, 429, 500, 502, 503, 504];
  var INVALID_MSG = { html: 'response was not an HTML page', xml: 'response was not a valid XML sitemap', text: 'response was not a plain-text file' };

  /* Fetch a URL: through the local helper when it is running (direct, with status and headers),
     otherwise (or when the site refuses the helper) through public CORS proxies. */
  S.fetchViaProxies = async function (url, kind, timeoutMs) {
    kind = kind || 'html';
    var helperResult = null, helperError = '';
    if (S.helper.available) {
      try {
        var res = await S.fetchWithTimeout('/api/fetch?url=' + enc(url), (timeoutMs || 12000) + 25000, { headers: { 'X-SEO-Tool': '1' } });
        var j = await res.json();
        if (j.ok) {
          var meta = { status: j.status, finalUrl: j.finalUrl, redirects: j.redirects || [], timeMs: j.timeMs, totalMs: j.totalMs, headers: j.headers || {}, encoding: j.encoding, bytes: j.bytes, truncated: j.truncated };
          if (j.status >= 400) helperResult = { ok: false, status: j.status, error: 'the site responded with HTTP ' + j.status, via: S.helper.label, meta: meta };
          else if (!VALIDATORS[kind](j.text)) helperResult = { ok: false, status: j.status, error: INVALID_MSG[kind], via: S.helper.label, meta: meta };
          else return { ok: true, text: j.text, via: S.helper.label, meta: meta };
          if (!(kind === 'html' && RETRY_VIA_PROXY.indexOf(j.status) !== -1)) return helperResult;
        } else {
          if (j.blocked) return { ok: false, status: 0, error: j.error, via: S.helper.label };
          helperError = j.error;
        }
      } catch (e) { helperError = e.name === 'AbortError' ? 'timed out' : (e.message || 'failed'); }
    }
    var r = await proxyRace(url, kind, timeoutMs);
    if (!r.ok && helperResult) return helperResult;
    if (!r.ok && helperError) r.error = S.helper.label + ': ' + helperError + '; ' + r.error;
    return r;
  };

  /* Proxies start 2.5 s apart (hedged requests); the first valid answer wins and the rest are cancelled. */
  function proxyRace(url, kind, timeoutMs) {
    kind = kind || 'html';
    var validate = VALIDATORS[kind];
    return new Promise(function (resolve) {
      var done = false, failed = 0, errors = [], timers = [], ctrls = [], gotContent = false;
      function finish(result) {
        if (done) return;
        done = true;
        timers.forEach(clearTimeout);
        ctrls.forEach(function (c) { c.abort(); });
        resolve(result);
      }
      function fail(p, msg) {
        errors.push(p.name + ': ' + msg);
        /* unreachable: no proxy delivered any content, so we cannot tell whether the file exists */
        if (++failed === PROXIES.length) finish({ ok: false, status: 0, unreachable: !gotContent, error: errors.join('; ') });
      }
      PROXIES.forEach(function (p, i) {
        timers.push(setTimeout(async function () {
          if (done) return;
          var ctrl = new AbortController(), tId = setTimeout(function () { ctrl.abort(); }, timeoutMs || 12000);
          ctrls.push(ctrl);
          try {
            var res = await fetch(p.url(url), { signal: ctrl.signal });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            var text;
            if (p.json) {
              var data = await res.json();
              var code = data && data.status && data.status.http_code;
              if (code && code >= 400) { finish({ ok: false, status: code, error: 'the site responded with HTTP ' + code, via: p.name }); return; }
              text = data ? data.contents : '';
            } else {
              text = await res.text();
            }
            if (typeof text === 'string' && text.length) gotContent = true;
            if (!validate(text)) throw new Error(kind === 'html' ? 'response was not an HTML page' : (kind === 'xml' ? 'response was not a valid XML sitemap' : 'response was not a plain-text file'));
            finish({ ok: true, text: text, via: p.name });
          } catch (e) {
            if (!done) fail(p, e.name === 'AbortError' ? 'timed out' : (e.message || 'failed'));
          } finally { clearTimeout(tId); }
        }, i * 2500));
      });
    });
  };

  /* ---------- Text statistics ---------- */
  S.STOPWORDS = new Set(('a about above after again against all almost along already also although always am among an and another any anyone anything are aren\'t around as at away back be because been before being below between both but by can can\'t cannot could couldn\'t did didn\'t do does doesn\'t doing don\'t done down during each either else enough even ever every few find first for from further get gets getting give go goes going got had hadn\'t has hasn\'t have haven\'t having he he\'d he\'ll he\'s her here here\'s hers herself him himself his how how\'s however i i\'d i\'ll i\'m i\'ve if in into is isn\'t it it\'s its itself just keep know last least less let let\'s like made make many may maybe me might more most much must mustn\'t my myself need never new next no nor not nothing now of off often on once one only onto or other others our ours ourselves out over own per put rather really said same say says see seen shall shan\'t she she\'d she\'ll she\'s should shouldn\'t since so some something still such take than that that\'s the their theirs them themselves then there there\'s these they they\'d they\'ll they\'re they\'ve thing things think this those though through thus to together too two under unless until up upon us use used uses using very via want wants was wasn\'t way ways we we\'d we\'ll we\'re we\'ve well were weren\'t what what\'s whatever when when\'s where where\'s whether which while who who\'s whole whom whose why why\'s will with within without won\'t would wouldn\'t yes yet you you\'d you\'ll you\'re you\'ve your yours yourself yourselves').split(' '));

  S.tokenize = function (text) {
    return (String(text || '').toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || [])
      .map(function (w) { return w.replace(/[’]/g, "'").replace(/['-]+$/, ''); })
      .filter(Boolean);
  };
  S.isKeywordToken = function (w) { return w.length >= 3 && !S.STOPWORDS.has(w) && !/^[\d.,'-]+$/.test(w); };

  S.syllables = function (word) {
    var w = String(word).toLowerCase().replace(/[^a-z]/g, '');
    if (!w) return 0;
    if (w.length <= 3) return 1;
    w = w.replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/, '').replace(/^y/, '');
    var m = w.match(/[aeiouy]{1,2}/g);
    return m ? m.length : 1;
  };

  S.splitSentences = function (text) {
    var t = String(text || '').replace(/\s+/g, ' ').trim();
    if (!t) return [];
    var parts = t.match(/[^.!?]+(?:[.!?]+["”’)]*|$)/g) || [];
    return parts.map(function (s) { return s.trim(); }).filter(function (s) { return S.tokenize(s).length >= 3; });
  };

  /* Normalised phrase matching: does text contain the term as whole words (simple plural allowed)? */
  S.normPhrase = function (s) { return ' ' + String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' '; };
  S.hasTerm = function (text, term) {
    var t = S.normPhrase(term).trim();
    if (!t) return false;
    var hay = S.normPhrase(text);
    return hay.indexOf(' ' + t + ' ') !== -1 || hay.indexOf(' ' + t + 's ') !== -1 || hay.indexOf(' ' + t + 'es ') !== -1;
  };
  S.countTerm = function (text, term) {
    var t = S.normPhrase(term).trim();
    if (!t) return 0;
    var hay = S.normPhrase(text);
    var count = 0, idx = 0, needle = ' ' + t + ' ';
    while ((idx = hay.indexOf(needle, idx)) !== -1) { count++; idx += needle.length - 1; }
    var needleS = ' ' + t + 's ';
    idx = 0;
    while ((idx = hay.indexOf(needleS, idx)) !== -1) { count++; idx += needleS.length - 1; }
    return count;
  };

  /* ---------- Safe Markdown (input is escaped first; only our own tags are added) ---------- */
  S.mdToHtml = function (md) {
    var lines = String(md || '').replace(/\r/g, '').split('\n');
    var out = [], list = null, inCode = false, code = [];
    function inline(s) {
      return S.esc(s)
        .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-slate-100 text-[12px] break-all">$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
    }
    function closeList() { if (list) { out.push(list === 'ol' ? '</ol>' : '</ul>'); list = null; } }
    function flushCode() { out.push('<pre class="my-2 text-xs bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words">' + S.esc(code.join('\n')) + '</pre>'); code = []; }
    lines.forEach(function (line) {
      if (/^\s*```/.test(line)) { if (inCode) { flushCode(); inCode = false; } else { closeList(); inCode = true; } return; }
      if (inCode) { code.push(line); return; }
      var m;
      if ((m = line.match(/^\s*(#{1,6})\s+(.*)$/))) { closeList(); out.push('<h4 class="font-semibold text-slate-900 mt-3 mb-1">' + inline(m[2]) + '</h4>'); return; }
      if ((m = line.match(/^\s*[-*•]\s+(.*)$/))) { if (list !== 'ul') { closeList(); out.push('<ul class="list-disc pl-5 space-y-1 my-1.5">'); list = 'ul'; } out.push('<li>' + inline(m[1]) + '</li>'); return; }
      if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) { if (list !== 'ol') { closeList(); out.push('<ol class="list-decimal pl-5 space-y-1 my-1.5">'); list = 'ol'; } out.push('<li>' + inline(m[1]) + '</li>'); return; }
      if (/^\s*\|.*\|\s*$/.test(line)) { closeList(); if (/^\s*\|[\s:|-]+\|\s*$/.test(line)) return; out.push('<div class="text-xs font-mono bg-slate-50 rounded px-2 py-1 my-0.5 break-words">' + inline(line.trim()) + '</div>'); return; }
      if (!line.trim()) { closeList(); return; }
      closeList();
      out.push('<p class="my-1.5">' + inline(line) + '</p>');
    });
    if (inCode) flushCode();
    closeList();
    return out.join('');
  };

  /* ---------- UI helpers ---------- */
  var toastTimer = null;
  S.toast = function (msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.add('hidden'); }, 3000);
  };

  S.copyText = function (text) {
    function legacy() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacy(); });
    }
    return Promise.resolve(legacy());
  };

  S.downloadText = function (filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/markdown;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
})(window.SEO);
