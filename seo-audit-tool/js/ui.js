/* UI controller: input handling, rendering, settings, AI assistant, export. */
(function (S) {
  'use strict';
  var $ = S.$, $$ = S.$$, esc = S.esc;

  /* ---------- Settings ---------- */
  var DEFAULTS = { ollamaUrl: 'http://localhost:11434', model: '', psiEnabled: true, psiStrategy: 'mobile', psiKey: '', dfsLogin: '', dfsPassword: '', dfsRemember: false };
  S.settings = Object.assign({}, DEFAULTS, S.store.get('settings', {}));
  function saveSettings() {
    var copy = Object.assign({}, S.settings);
    if (!copy.dfsRemember) { delete copy.dfsLogin; delete copy.dfsPassword; }
    S.store.set('settings', copy);
  }

  var state = { report: null, ctx: null, html: null, url: null, auditId: 0, active: 'onpage', opened: {}, serp: 'desktop', allActions: false, ai: { connected: false, models: [], checked: false, error: '', provider: '', label: '' }, outputs: [] };

  /* ---------- Tabs & alerts ---------- */
  function setTab(name) {
    $$('.tab-btn').forEach(function (b) {
      var on = b.getAttribute('data-tab') === name;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.classList.toggle('border-indigo-600', on); b.classList.toggle('text-indigo-700', on);
      b.classList.toggle('border-transparent', !on); b.classList.toggle('text-slate-500', !on);
    });
    $('#panelUrl').classList.toggle('hidden', name !== 'url');
    $('#panelPaste').classList.toggle('hidden', name !== 'paste');
  }
  function showAlert(type, msg) {
    var box = $('#alertBox');
    box.className = 'mx-4 sm:mx-6 mt-4 rounded-lg border px-4 py-3 text-sm break-words ' + (type === 'error' ? 'border-red-200 bg-red-50 text-red-800' : 'border-blue-200 bg-blue-50 text-blue-800');
    box.textContent = msg;
  }
  function hideAlert() { $('#alertBox').className = 'hidden'; }

  /* ---------- Audit flow ---------- */
  function normalizeUrl(raw) {
    var v = S.clean(raw);
    if (!v) return null;
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    try {
      var u = new URL(v);
      if (!/^https?:$/.test(u.protocol)) return null;
      if (u.hostname === 'localhost' || /^\[|^\d+\.\d+\.\d+\.\d+$/.test(u.hostname)) return u.href;
      return u.hostname.indexOf('.') > 0 ? u.href : null;
    } catch (e) { return null; }
  }
  function isLocalHost(href) {
    var h = new URL(href).hostname;
    return h === 'localhost' || /\.localhost$/.test(h) || /^\[/.test(h) || /^(127|10|192\.168|169\.254)\.|^172\.(1[6-9]|2\d|3[01])\./.test(h);
  }

  function runAudit(html, url, keepExternal, meta) {
    var prev = state.ctx;
    state.html = html; state.url = url;
    var ctx = S.buildContext(html, url, $('#focusInput').value);
    if (keepExternal && prev) ctx.external = prev.external;
    else {
      state.auditId++;
      state.opened = {};
      state.outputs.forEach(function (o) { if (o.ctrl && o.status === 'running') o.ctrl.abort(); });
      state.outputs = [];
      ctx.external.backlinks = { idle: true };
      ctx.external.response = meta || null;
    }
    state.ctx = ctx;
    recompute();
    $('#results').classList.remove('hidden');
    if (!keepExternal) {
      $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (url) startExternal(state.auditId, ctx, url);
    }
  }

  var recomputeTimer = null;
  function scheduleRecompute() { clearTimeout(recomputeTimer); recomputeTimer = setTimeout(recompute, 80); }
  function recompute() { if (!state.ctx) return; state.report = S.buildReport(state.ctx); renderAll(); }

  function startExternal(id, ctx, url) {
    S.fetchSiteFiles(url, function (st) {
      if (id !== state.auditId) return;
      ctx.external.robots = st.robots; ctx.external.sitemap = st.sitemap; ctx.external.llms = st.llms;
      scheduleRecompute();
    });
    if (S.settings.psiEnabled) {
      var strategy = S.settings.psiStrategy;
      ctx.external.psi = { loading: true, strategy: strategy };
      S.runPSI(url, strategy, S.settings.psiKey).then(function (d) {
        if (id !== state.auditId) return;
        ctx.external.psi = { data: d, strategy: strategy };
        scheduleRecompute();
      }, function (e) {
        if (id !== state.auditId) return;
        ctx.external.psi = { error: e.name === 'AbortError' ? 'timed out after 2 minutes' : e.message, strategy: strategy };
        scheduleRecompute();
      });
    } else {
      ctx.external.psi = { disabled: true };
    }
  }

  /* ---------- Rendering ---------- */
  var ICON = {
    pass: '<svg class="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>',
    warn: '<svg class="w-4 h-4 text-amber-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M12 9v4m0 4h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>',
    crit: '<svg class="w-4 h-4 text-red-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg>',
    info: '<svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>',
    loading: '<span class="spinner spinner-dark shrink-0"></span>'
  };
  var BADGE = { pass: ['Pass', 'bg-emerald-50 text-emerald-700 border-emerald-200'], warn: ['Warning', 'bg-amber-50 text-amber-700 border-amber-200'], crit: ['Critical', 'bg-red-50 text-red-700 border-red-200'], info: ['Info', 'bg-slate-50 text-slate-600 border-slate-200'] };
  function badge(st) { var b = BADGE[st]; return '<span class="inline-flex items-center text-[11px] font-semibold border rounded-full px-2 py-0.5 ' + b[1] + '">' + b[0] + '</span>'; }
  function tone(score) {
    if (score == null) return { color: '#94a3b8', bar: 'bg-slate-300', text: 'text-slate-400' };
    if (score >= 80) return { color: '#10b981', bar: 'bg-emerald-500', text: 'text-emerald-600', label: 'Good', cls: 'bg-emerald-50 text-emerald-700', blurb: 'Strong SEO foundations. Work through the remaining items to pull ahead of competitors.' };
    if (score >= 50) return { color: '#f59e0b', bar: 'bg-amber-500', text: 'text-amber-600', label: 'Needs improvement', cls: 'bg-amber-50 text-amber-700', blurb: 'Several issues are holding this page back. Start with the action plan.' };
    return { color: '#ef4444', bar: 'bg-red-500', text: 'text-red-600', label: 'Poor', cls: 'bg-red-50 text-red-700', blurb: 'Critical problems are likely stopping this page from ranking. Fix the red items first.' };
  }

  function renderAll() {
    var r = state.report, c = r.ctx;
    $('#auditMeta').textContent = (c.source === 'url' ? c.pageUrl : 'Pasted HTML' + (c.baseHref ? ' (detected URL: ' + c.baseHref + ')' : '')) + ' · ' + c.date.toLocaleString();
    var ext = $('#extStatus');
    if (r.pending) { ext.classList.remove('hidden'); ext.classList.add('flex'); ext.innerHTML ='<span class="spinner spinner-dark"></span><span>Fetching robots.txt, sitemap, llms.txt' + (S.settings.psiEnabled && c.source === 'url' ? ' and PageSpeed' : '') + '… scores will update.</span>'; }
    else { ext.classList.remove('flex'); ext.classList.add('hidden'); }

    var t = tone(r.overall), ring = $('#gaugeRing');
    ring.style.stroke = t.color;
    ring.style.strokeDashoffset = (439.82 * (1 - r.overall / 100)).toFixed(2);
    $('#scoreNum').textContent = r.overall;
    var lbl = $('#scoreLabel'); lbl.className = 'mt-3 text-sm font-semibold px-3 py-1 rounded-full ' + t.cls; lbl.textContent = t.label;
    $('#scoreBlurb').textContent = t.blurb;

    $('#sumPass').textContent = r.counts.pass;
    $('#sumWarn').textContent = r.counts.warn;
    $('#sumCrit').textContent = r.counts.crit;
    $('#sumWords').textContent = c.wordCount.toLocaleString();

    $('#moduleTiles').innerHTML = r.modules.map(function (m) {
      var na = m.applicable === false, tt = tone(na ? null : m.score);
      return '<button type="button" data-module="' + m.id + '" class="module-link text-left rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 p-3 min-w-0 transition">' +
        '<div class="text-xs font-medium text-slate-600 truncate">' + esc(m.name) + '</div>' +
        '<div class="flex items-baseline gap-1 mt-1"><span class="text-xl font-bold ' + tt.text + '">' + (na ? 'N/A' : (m.score == null ? '–' : m.score)) + '</span>' + (na || m.score == null ? '' : '<span class="text-[11px] text-slate-400">/100</span>') + '</div>' +
        '<div class="h-1.5 rounded-full bg-slate-100 mt-1.5"><div class="h-1.5 rounded-full ' + tt.bar + '" style="width:' + (na || m.score == null ? 0 : m.score) + '%"></div></div></button>';
    }).join('');

    renderSerp();
    renderActions();
    renderModuleNav();
    renderModule();
    renderAi();
  }

  function renderSerp() {
    var c = state.ctx;
    var u = S.absUrl(c.urlForChecks), host = u ? u.hostname.replace(/^www\./, '') : 'yourwebsite.com';
    var crumbs = u ? u.pathname.split('/').filter(Boolean).map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } }) : [];
    var site = c.og['og:site_name'] || (host.split('.')[0].charAt(0).toUpperCase() + host.split('.')[0].slice(1));
    var mobile = state.serp === 'mobile';
    var tmax = mobile ? 70 : 60;
    var title = c.title ? S.truncate(c.title, tmax) : host;
    var desc = c.desc || c.bodyText;
    desc = desc ? S.truncate(desc, mobile ? 120 : 158) : 'No description available.';
    var urlLine = 'https://' + host + (crumbs.length ? ' › ' + crumbs.slice(0, 3).join(' › ') : '');
    $('#serpPreview').innerHTML = '<div class="' + (mobile ? 'max-w-[360px] border border-slate-200 rounded-xl p-3' : 'max-w-[600px]') + ' min-w-0">' +
      '<div class="flex items-center gap-3 min-w-0"><div class="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 grid place-items-center text-xs font-bold text-slate-600 shrink-0">' + esc(host.charAt(0).toUpperCase()) + '</div>' +
      '<div class="min-w-0 leading-tight"><div class="text-sm text-[#202124] truncate">' + esc(site) + '</div><div class="text-xs text-[#4d5156] truncate">' + esc(urlLine) + '</div></div></div>' +
      '<div class="serp-title mt-1.5 ' + (mobile ? 'text-[17px]' : 'text-[18px] sm:text-[20px]') + ' leading-snug text-[#1a0dab] break-words">' + esc(title) + '</div>' +
      '<div class="mt-1 text-sm leading-relaxed text-[#4d5156] break-words">' + esc(desc) + '</div></div>' +
      (!c.desc ? '<p class="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">No meta description, so Google picks text from the page itself.</p>' : '') +
      (c.title.length > tmax ? '<p class="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">The title is ' + c.title.length + ' characters, so it is truncated.</p>' : '');
    $$('.serp-btn').forEach(function (b) { var on = b.getAttribute('data-serp') === state.serp; b.classList.toggle('bg-white', on); b.classList.toggle('shadow-sm', on); b.classList.toggle('text-slate-900', on); b.classList.toggle('text-slate-500', !on); });
  }

  function renderActions() {
    var acts = state.report.actions, n = state.allActions ? acts.length : Math.min(8, acts.length);
    $('#actionCount').textContent = acts.length ? acts.length + ' issues' : '';
    $('#actionPlan').innerHTML = acts.length ? acts.slice(0, n).map(function (a, i) {
      return '<li><button type="button" class="action-link w-full text-left flex items-start gap-3 rounded-lg hover:bg-slate-50 px-2 py-2" data-module="' + a.module.id + '" data-check="' + esc(a.check.id) + '">' +
        '<span class="w-5 text-xs font-semibold text-slate-400 pt-0.5 shrink-0">' + (i + 1) + '</span>' + ICON[a.check.status] +
        '<span class="min-w-0 flex-1"><span class="block text-sm font-medium text-slate-800 break-words">' + esc(a.check.title) + ' <span class="text-[11px] font-normal text-slate-400">· ' + esc(a.module.name) + '</span></span><span class="block text-xs text-slate-500 break-words line-clamp-2">' + esc(a.check.msg) + '</span></span>' +
        '<span class="shrink-0 text-[11px] font-semibold text-emerald-700 bg-emerald-50 rounded px-1.5 py-0.5">+' + (a.gain >= 1 ? Math.round(a.gain) : a.gain.toFixed(1)) + '</span></button></li>';
    }).join('') : '<li class="text-sm text-slate-500 px-2 py-4">No issues found. Excellent work.</li>';
    var more = $('#actionMore');
    more.classList.toggle('hidden', acts.length <= 8);
    more.textContent = state.allActions ? 'Show top 8' : 'Show all ' + acts.length;
  }

  function renderModuleNav() {
    $('#moduleNav').innerHTML = state.report.modules.map(function (m) {
      var on = m.id === state.active, na = m.applicable === false, tt = tone(na ? null : m.score);
      return '<button type="button" role="tab" aria-selected="' + on + '" data-module="' + m.id + '" class="module-link shrink-0 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium border ' + (on ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300') + '">' + esc(m.name) +
        '<span class="text-[11px] font-bold rounded-full px-1.5 ' + (on ? 'bg-white/20 text-white' : 'bg-slate-100 ' + tt.text) + '">' + (na ? 'N/A' : (m.score == null ? '–' : m.score)) + '</span></button>';
    }).join('');
  }

  function renderCheck(c, open) {
    var st = c.loading ? 'loading' : c.status;
    var score = c.loading ? '<span class="text-xs text-slate-400">Checking…</span>' : (c.max > 0 ? '<div class="text-base font-bold text-slate-900 leading-none">' + c.points + '<span class="text-xs text-slate-400 font-normal">/' + c.max + '</span></div>' : '');
    var bl = c.backlinkAction ? '<div class="flex flex-wrap items-center gap-2"><button type="button" class="fetch-backlinks rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2">Fetch backlink data</button><span class="text-xs text-slate-500">Uses your DataForSEO login from Settings (paid per request). Target: ' + esc(backlinkTarget() || 'unknown domain') + '</span></div>' : '';
    return '<details class="check bg-white rounded-xl border border-slate-200 overflow-hidden" data-id="' + esc(c.id) + '"' + (open ? ' open' : '') + '>' +
      '<summary class="px-4 py-3 flex items-center gap-3 hover:bg-slate-50">' + ICON[st] +
      '<div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-2"><span class="font-semibold text-slate-900 text-sm">' + esc(c.title) + '</span>' + (c.loading ? '' : badge(c.status)) + '</div>' +
      '<div class="text-xs text-slate-500 mt-0.5 truncate">' + esc(c.msg) + '</div></div>' + score +
      '<svg class="chev w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></summary>' +
      '<div class="px-4 pb-4 pt-3 border-t border-slate-100 text-sm space-y-3">' +
      '<p class="text-slate-700 break-words">' + esc(c.msg) + '</p>' +
      (c.details ? '<div class="min-w-0">' + c.details + '</div>' : '') + bl +
      (c.why || c.fix ? '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
        (c.why ? '<div class="rounded-xl bg-blue-50 border border-blue-100 p-3"><div class="text-xs font-semibold text-blue-800 mb-1">Why it matters</div><p class="text-blue-900/80 text-[13px] leading-relaxed">' + esc(c.why) + '</p></div>' : '') +
        (c.fix ? '<div class="rounded-xl bg-emerald-50 border border-emerald-100 p-3"><div class="text-xs font-semibold text-emerald-800 mb-1">How to fix it</div><p class="text-emerald-900/80 text-[13px] leading-relaxed whitespace-pre-line break-words">' + esc(c.fix) + '</p></div>' : '') + '</div>' : '') +
      '</div></details>';
  }

  function renderModule() {
    var m = state.report.modules.filter(function (x) { return x.id === state.active; })[0] || state.report.modules[0];
    var panel = $('#modulePanel');
    $$('details[open]', panel).forEach(function (d) { state.opened[m.id + ':' + d.getAttribute('data-id')] = true; });
    $$('details:not([open])', panel).forEach(function (d) { if (panel.getAttribute('data-module') === m.id) delete state.opened[m.id + ':' + d.getAttribute('data-id')]; });
    var firstVisit = !state.opened[m.id + ':__seen'];
    if (firstVisit) {
      state.opened[m.id + ':__seen'] = true;
      m.checks.filter(function (c) { return c.status === 'crit' || c.status === 'warn'; }).slice(0, 2).forEach(function (c) { state.opened[m.id + ':' + c.id] = true; });
    }
    var na = m.applicable === false, tt = tone(na ? null : m.score);
    var wTotal = state.report.modules.reduce(function (s, x) { return s + (x.applicable !== false && x.score !== null ? x.weight : 0); }, 0);
    var counts = { pass: 0, warn: 0, crit: 0 };
    m.checks.forEach(function (c) { if (!c.loading && counts[c.status] !== undefined) counts[c.status]++; });
    panel.setAttribute('data-module', m.id);
    panel.innerHTML = '<div class="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">' +
      '<div class="flex items-center gap-4 min-w-0 flex-1"><div class="relative w-16 h-16 shrink-0"><svg viewBox="0 0 44 44" class="w-full h-full -rotate-90"><circle cx="22" cy="22" r="18" fill="none" stroke="#e2e8f0" stroke-width="4"/><circle cx="22" cy="22" r="18" fill="none" stroke="' + tt.color + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="113.1" stroke-dashoffset="' + (na || m.score == null ? 113.1 : (113.1 * (1 - m.score / 100)).toFixed(1)) + '"/></svg><span class="absolute inset-0 grid place-items-center text-base font-bold ' + tt.text + '">' + (na ? 'N/A' : (m.score == null ? '–' : m.score)) + '</span></div>' +
      '<div class="min-w-0"><h3 class="text-lg font-bold text-slate-900">' + esc(m.name) + '</h3><p class="text-sm text-slate-500">' + esc(m.desc) + '</p></div></div>' +
      '<div class="flex gap-2 text-xs shrink-0"><span class="rounded-full bg-emerald-50 text-emerald-700 px-2 py-1">' + counts.pass + ' passed</span><span class="rounded-full bg-amber-50 text-amber-700 px-2 py-1">' + counts.warn + ' warnings</span><span class="rounded-full bg-red-50 text-red-700 px-2 py-1">' + counts.crit + ' critical</span></div></div>' +
      (na ? '' : '<p class="text-xs text-slate-400 mb-3">Weight in overall score: ' + (wTotal ? Math.round(m.weight / wTotal * 100) : 0) + '%</p>') +
      '<div class="space-y-2">' + m.checks.map(function (c) { return renderCheck(c, !!state.opened[m.id + ':' + c.id]); }).join('') + '</div>';
  }

  function goToModule(id, checkId) {
    state.active = id;
    if (checkId) state.opened[id + ':' + checkId] = true;
    renderModuleNav();
    renderModule();
    var target = checkId ? $('#modulePanel details[data-id="' + (window.CSS && CSS.escape ? CSS.escape(checkId) : checkId) + '"]') : $('#modulesCard');
    (target || $('#modulesCard')).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Backlinks ---------- */
  function backlinkTarget() { var c = state.ctx; var u = c && S.absUrl(c.urlForChecks); return u ? S.hostKey(u.hostname) : ''; }
  function fetchBacklinks() {
    var target = backlinkTarget();
    if (!target) { S.toast('No domain known for this page. Audit via URL or include a canonical tag.'); return; }
    if (!S.settings.dfsLogin || !S.settings.dfsPassword) { openSettings('Add your DataForSEO API login and password to fetch backlink data.'); return; }
    var id = state.auditId, ctx = state.ctx;
    ctx.external.backlinks = { loading: true };
    recompute();
    S.fetchBacklinks(target, S.settings.dfsLogin, S.settings.dfsPassword).then(function (d) {
      if (id !== state.auditId) return;
      ctx.external.backlinks = { data: d }; recompute();
    }, function (e) {
      if (id !== state.auditId) return;
      ctx.external.backlinks = { error: e.message }; recompute();
    });
  }

  /* ---------- AI assistant ---------- */
  /* Local Ollama first (private, on this computer); otherwise the hosted Workers AI model. */
  async function checkOllama() {
    state.ai.error = ''; state.ai.provider = ''; state.ai.label = '';
    try {
      var models = await S.ollama.listModels();
      state.ai.models = models;
      state.ai.connected = models.length > 0;
      if (!models.length) state.ai.error = 'Ollama is running but has no models yet.';
      if (models.length && models.indexOf(S.settings.model) === -1) { S.settings.model = models[0]; saveSettings(); }
      if (models.length) { state.ai.provider = 'ollama'; state.ai.label = S.settings.model; }
    } catch (e) {
      state.ai.connected = false; state.ai.models = [];
      state.ai.error = 'Could not reach Ollama at ' + S.ollama.base() + '.';
    }
    if (!state.ai.connected && S.cloudAi.usable()) {
      try {
        var c = await S.cloudAi.check();
        state.ai.connected = true; state.ai.provider = 'cloud'; state.ai.label = c.label || 'Qulift cloud AI';
      } catch (e) { /* hosted AI not available here: stay in instant mode */ }
    }
    state.ai.checked = true;
    renderAiChip();
    if (state.report) renderAi();
    return state.ai.connected;
  }

  function renderAiChip() {
    var chip = $('#aiChip');
    chip.className = 'hidden sm:inline-flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1 border ' + (state.ai.connected ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-slate-600 bg-slate-50 border-slate-200');
    chip.innerHTML = '<span class="w-1.5 h-1.5 rounded-full ' + (state.ai.connected ? 'bg-emerald-500' : 'bg-slate-400') + '"></span><span class="truncate max-w-[140px] sm:max-w-[220px]">' + esc(state.ai.connected ? (state.ai.provider === 'cloud' ? 'AI: Qulift cloud' : 'AI: ' + S.settings.model) : (state.ai.checked ? 'AI offline' : 'Checking AI…')) + '</span>';
  }

  function renderAi() {
    var ok = state.ai.connected;
    var setup = '<ol class="list-decimal pl-5 space-y-1 text-[13px]"><li>Download and install Ollama from <strong>ollama.com</strong> (free).</li><li>Open Terminal and run <code class="bg-white rounded px-1">ollama pull llama3.1:8b</code> (or <code class="bg-white rounded px-1">qwen2.5:7b</code>, <code class="bg-white rounded px-1">gemma3:12b</code>).</li><li>Keep Ollama running, then click "Check again".</li></ol>' +
      (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) ? '' : '<p class="text-xs mt-2">This page is not opened from localhost, so also start Ollama with <code class="bg-white rounded px-1">OLLAMA_ORIGINS="' + esc(location.protocol === 'file:' ? '*' : location.origin) + '"</code> so your browser may connect to it. In Chrome or Edge, also allow <strong>Local network access</strong> for this site: click the icon to the left of the address bar → Site settings → Local network access → Allow, then reload.</p>');
    var cloudOk = ok && state.ai.provider === 'cloud';
    $('#aiStatus').innerHTML = cloudOk
      ? '<div class="flex flex-wrap items-center gap-2 text-sm"><span class="inline-flex items-center gap-1.5 text-emerald-700 font-medium"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>Connected to Qulift cloud AI</span><span class="text-slate-400">·</span><span class="text-slate-600">Model: <code class="text-xs bg-slate-100 rounded px-1.5 py-0.5">' + esc(state.ai.label) + '</code></span></div>' +
        '<p class="text-xs text-slate-400 mt-1">Runs on Cloudflare Workers AI. A summary of this audit (not your pasted HTML) is sent to write each answer and is not stored by us. For fully private AI on your own computer, connect Ollama.</p>' +
        '<details class="mt-1 text-xs text-slate-500"><summary class="cursor-pointer text-indigo-700 font-medium">How to connect Ollama instead</summary><div class="mt-2">' + setup + '</div><button type="button" class="check-ollama mt-2 rounded-lg border border-indigo-200 bg-white hover:bg-indigo-50 text-indigo-800 text-xs font-medium px-3 py-1.5">Check for Ollama</button></details>'
      : ok
      ? '<div class="flex flex-wrap items-center gap-2 text-sm"><span class="inline-flex items-center gap-1.5 text-emerald-700 font-medium"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>Connected to local Ollama</span><span class="text-slate-400">·</span><span class="text-slate-600">Model: <code class="text-xs bg-slate-100 rounded px-1.5 py-0.5">' + esc(S.settings.model) + '</code></span><button type="button" class="open-settings text-xs text-indigo-600 hover:text-indigo-800 font-medium">Change</button></div><p class="text-xs text-slate-400 mt-1">Runs on this computer. The page data never leaves your machine.</p>'
      : '<div class="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm text-slate-700">' +
        '<div class="flex flex-wrap items-center gap-2"><span class="inline-flex items-center gap-1.5 font-semibold text-indigo-800"><span class="w-2 h-2 rounded-full ' + (state.ai.checked ? 'bg-amber-400' : 'bg-slate-300') + '"></span>' + (state.ai.checked ? 'Instant mode' : 'Checking for a local AI model…') + '</span>' +
        (state.ai.checked ? '<span class="text-slate-500 text-xs">No AI model connected (' + esc(state.ai.error) + ')</span>' : '') + '</div>' +
        '<p class="mt-1.5">Every button below works now and gives instant suggestions built from your audit. For AI-written, page-specific answers and free-form questions, connect a free local model with Ollama.</p>' +
        '<details class="mt-2"><summary class="cursor-pointer text-indigo-700 font-medium text-[13px]">How to connect Ollama</summary><div class="mt-2">' + setup + '</div></details>' +
        '<div class="mt-3 flex flex-wrap gap-2"><button type="button" class="check-ollama rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-1.5">Check again</button><button type="button" class="open-settings rounded-lg border border-indigo-200 bg-white hover:bg-indigo-50 text-indigo-800 text-xs font-medium px-3 py-1.5">Settings</button></div></div>';
    $('#aiTasks').innerHTML = S.AI_TASKS.map(function (t) {
      return '<button type="button" data-task="' + t.id + '" class="ai-task text-left rounded-xl border border-slate-200 p-3 hover:border-indigo-300 hover:bg-indigo-50/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-200 min-w-0"' + (state.report ? '' : ' disabled') + '>' +
        '<div class="text-sm font-semibold text-slate-900">' + esc(t.label) + (ok ? '' : ' <span class="ml-1 align-middle text-[10px] font-semibold text-indigo-600 bg-indigo-50 rounded px-1.5 py-0.5">instant</span>') + '</div><div class="text-xs text-slate-500 mt-0.5">' + esc(t.desc) + '</div></button>';
    }).join('');
    $('#aiAskInput').disabled = !(ok && state.report);
    $('#aiAskInput').placeholder = ok ? 'Ask anything about this page, e.g. How do I beat my competitors for this keyword?' : 'Free-form questions need a connected AI model (see "How to connect Ollama")';
    $('#aiAskBtn').disabled = !(ok && state.report);
    renderOutputs();
  }

  function renderOutputs() {
    $('#aiOutputs').innerHTML = state.outputs.map(function (o) {
      var stTxt = { running: '<span class="inline-flex items-center gap-1.5 text-indigo-600"><span class="spinner spinner-dark"></span>Writing…</span>', done: '<span class="text-emerald-600">Done</span>', stopped: '<span class="text-slate-500">Stopped</span>', error: '<span class="text-red-600">Error</span>' }[o.status];
      return '<div class="rounded-xl border border-slate-200 bg-white" data-out="' + o.id + '">' +
        '<div class="flex flex-wrap items-center gap-2 px-4 py-2.5 border-b border-slate-100"><span class="font-semibold text-sm text-slate-900 mr-auto min-w-0 break-words">' + esc(o.label) + '</span><span class="text-xs">' + stTxt + '</span>' +
        (o.status === 'running' ? '<button type="button" class="out-stop text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded px-2 py-1">Stop</button>' : '<button type="button" class="out-copy text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded px-2 py-1">Copy</button><button type="button" class="out-remove text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded px-2 py-1">Remove</button>') + '</div>' +
        '<div class="out-body px-4 py-3 text-sm text-slate-700 leading-relaxed break-words">' + (o.status === 'error' ? '<p class="text-red-700">' + esc(o.error) + '</p>' : (o.text ? S.mdToHtml(o.text) : '<p class="text-slate-400">Waiting for the model…</p>')) + '</div></div>';
    }).join('');
  }

  var pendingBody = {};
  function updateOutputBody(o) {
    if (pendingBody[o.id]) return;
    pendingBody[o.id] = true;
    requestAnimationFrame(function () {
      pendingBody[o.id] = false;
      var el = $('#aiOutputs [data-out="' + o.id + '"] .out-body');
      if (el) el.innerHTML = S.mdToHtml(o.text);
    });
  }

  async function runAiTask(label, prompt, taskId) {
    if (!state.report) return;
    if (!state.ai.connected) {
      if (!taskId) { S.toast('Free-form questions need a connected AI model.'); return; }
      state.outputs.unshift({ id: 'o' + Date.now() + Math.floor(Math.random() * 1000), label: label + ' (instant)', status: 'done', text: S.builtinTask(taskId, state.report), auditId: state.auditId });
      renderOutputs();
      $('#aiOutputs').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    var o = { id: 'o' + Date.now() + Math.floor(Math.random() * 1000), label: label, status: 'running', text: '', ctrl: new AbortController(), auditId: state.auditId };
    state.outputs.unshift(o);
    renderOutputs();
    $('#aiSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    try {
      var tidy = taskId === 'meta' ? S.fixCharCounts : function (t) { return t; };
      var client = state.ai.provider === 'cloud' ? S.cloudAi : S.ollama;
      o.text = tidy(await client.chat(S.aiMessages(state.report, prompt), function (t) { o.text = tidy(t); updateOutputBody(o); }, o.ctrl.signal));
      o.status = 'done';
    } catch (e) {
      if (e.name === 'AbortError') o.status = 'stopped';
      else if (state.ai.provider === 'cloud') { o.status = 'error'; o.error = 'The AI request failed: ' + e.message + '. The instant suggestions still work.'; }
      else { o.status = 'error'; o.error = 'The AI request failed: ' + e.message + '. Check that Ollama is running and the model "' + S.settings.model + '" is installed.'; }
    }
    if (o.auditId === state.auditId) renderOutputs();
  }

  /* ---------- Settings modal ---------- */
  function openSettings(note) {
    $('#setOllamaUrl').value = S.settings.ollamaUrl;
    fillModelSelect();
    $('#setPsiEnabled').checked = !!S.settings.psiEnabled;
    $('#setPsiStrategy').value = S.settings.psiStrategy;
    $('#setPsiKey').value = S.settings.psiKey;
    $('#setDfsLogin').value = S.settings.dfsLogin || '';
    $('#setDfsPassword').value = S.settings.dfsPassword || '';
    $('#setDfsRemember').checked = !!S.settings.dfsRemember;
    var n = $('#settingsNote');
    n.textContent = note || '';
    n.classList.toggle('hidden', !note);
    $('#ollamaMsg').textContent = state.ai.provider === 'ollama' ? 'Connected. ' + state.ai.models.length + ' model(s) available.' : state.ai.provider === 'cloud' ? (state.ai.error || 'Ollama not found') + ' Using Qulift cloud AI meanwhile.' : (state.ai.error || '');
    $('#settingsModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeSettings() { $('#settingsModal').classList.add('hidden'); document.body.style.overflow = ''; }
  function fillModelSelect() {
    var sel = $('#setModel'), models = state.ai.models.slice();
    if (S.settings.model && models.indexOf(S.settings.model) === -1) models.unshift(S.settings.model);
    sel.innerHTML = models.length ? models.map(function (m) { return '<option value="' + esc(m) + '"' + (m === S.settings.model ? ' selected' : '') + '>' + esc(m) + '</option>'; }).join('') : '<option value="">No models found</option>';
  }

  /* ---------- Export ---------- */
  var ST = { pass: 'PASS', warn: 'WARNING', crit: 'CRITICAL', info: 'INFO' };
  function buildMarkdown() {
    var r = state.report, c = r.ctx, L = [];
    L.push('# SEO Audit Report');
    L.push('');
    L.push('- **Page:** ' + (c.source === 'url' ? c.pageUrl : 'Pasted HTML' + (c.baseHref ? ' (' + c.baseHref + ')' : '')));
    L.push('- **Date:** ' + c.date.toLocaleString());
    L.push('- **Overall score:** ' + r.overall + '/100 (' + tone(r.overall).label + ')');
    L.push('- **Passed:** ' + r.counts.pass + ' · **Warnings:** ' + r.counts.warn + ' · **Critical:** ' + r.counts.crit + ' · **Main content words:** ' + c.wordCount);
    if (c.focus.term) L.push('- **Focus keyword:** ' + S.mdEsc(c.focus.term) + (c.focus.auto ? ' (auto-detected)' : ''));
    L.push('');
    L.push('## Scores by area');
    L.push('');
    L.push('| Area | Score | Weight |');
    L.push('|---|---|---|');
    r.modules.forEach(function (m) { L.push('| ' + m.name + ' | ' + (m.applicable === false ? 'N/A' : (m.score == null ? 'pending' : m.score + '/100')) + ' | ' + (m.applicable === false ? '–' : m.weight) + ' |'); });
    L.push('');
    L.push('## Action plan (highest impact first)');
    L.push('');
    r.actions.slice(0, 20).forEach(function (a, i) { L.push((i + 1) + '. **[' + ST[a.check.status] + '] ' + a.check.title + '** (' + a.module.name + ', +' + a.gain.toFixed(1) + ' pts): ' + S.mdEsc(a.check.msg)); });
    r.modules.forEach(function (m) {
      L.push('');
      L.push('## ' + m.name + (m.applicable === false ? ' (not applicable)' : (m.score == null ? '' : ' (' + m.score + '/100)')));
      L.push('');
      m.checks.forEach(function (ch) {
        L.push('### ' + (ch.loading ? 'PENDING' : ST[ch.status]) + ' · ' + ch.title + (ch.max > 0 ? ' (' + ch.points + '/' + ch.max + ')' : ''));
        L.push('');
        L.push(S.mdEsc(ch.msg));
        if (ch.md && ch.md.length) { L.push(''); ch.md.forEach(function (x) { L.push(x); }); }
        if (ch.fix && ch.status !== 'pass') { L.push(''); L.push('**How to fix:** ' + S.mdEsc(ch.fix).replace(/\n/g, ' ')); }
        L.push('');
      });
    });
    var done = state.outputs.filter(function (o) { return o.status === 'done' && o.text; });
    if (done.length) {
      L.push('## AI recommendations (generated ' + (state.ai.provider === 'cloud' ? 'with ' + state.ai.label + ' on Cloudflare Workers AI' : 'locally with ' + S.settings.model) + ')');
      done.slice().reverse().forEach(function (o) { L.push(''); L.push('### ' + o.label); L.push(''); L.push(o.text); });
    }
    L.push('');
    L.push('_Generated by the Qulift All-in-One SEO Audit tool._');
    return L.join('\n');
  }

  function renderPrintView() {
    var r = state.report, c = r.ctx, t = tone(r.overall);
    var col = { pass: 'color:#047857', warn: 'color:#b45309', crit: 'color:#b91c1c', info: 'color:#475569' };
    var html = '<h1 id="pvTitle" class="text-2xl font-bold text-slate-900">SEO Audit Report</h1>' +
      '<p class="text-slate-500 mt-1 break-all">' + esc(c.source === 'url' ? c.pageUrl : 'Pasted HTML' + (c.baseHref ? ' (' + c.baseHref + ')' : '')) + ' · ' + esc(c.date.toLocaleString()) + '</p>' +
      '<div class="pv-section mt-5 flex flex-wrap items-center gap-4 border border-slate-200 rounded-xl p-4"><div class="text-4xl font-extrabold" style="color:' + t.color + '">' + r.overall + '<span class="text-lg text-slate-400 font-medium">/100</span></div><div><div class="font-semibold">' + esc(t.label) + '</div><div class="text-slate-500 text-xs">Passed ' + r.counts.pass + ' · Warnings ' + r.counts.warn + ' · Critical ' + r.counts.crit + ' · ' + c.wordCount + ' words</div></div></div>' +
      '<table class="pv-section w-full mt-5 text-left text-sm border-collapse"><thead><tr class="border-b border-slate-300"><th class="py-2 pr-2">Area</th><th class="py-2">Score</th></tr></thead><tbody>' +
      r.modules.map(function (m) { var tt = tone(m.applicable === false ? null : m.score); return '<tr class="border-b border-slate-100"><td class="py-1.5 pr-2">' + esc(m.name) + '</td><td class="py-1.5 font-semibold" style="color:' + tt.color + '">' + (m.applicable === false ? 'N/A' : (m.score == null ? 'pending' : m.score + '/100')) + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<h2 class="pv-section mt-6 text-base font-bold border-b border-slate-200 pb-1">Action plan</h2><ol class="list-decimal pl-5 mt-2 space-y-1">' +
      r.actions.slice(0, 20).map(function (a) { return '<li class="break-words"><span class="font-semibold text-xs" style="' + col[a.check.status] + '">' + ST[a.check.status] + '</span> <strong>' + esc(a.check.title) + '</strong> <span class="text-slate-500">(' + esc(a.module.name) + ')</span>: ' + esc(a.check.msg) + '</li>'; }).join('') + '</ol>' +
      r.modules.map(function (m) {
        return '<div class="pv-section mt-6"><h2 class="text-base font-bold text-slate-900 border-b border-slate-200 pb-1">' + esc(m.name) + ' <span class="font-normal text-slate-500">' + (m.applicable === false ? '(not applicable)' : (m.score == null ? '' : '(' + m.score + '/100)')) + '</span></h2><ul class="mt-2 space-y-2">' +
          m.checks.map(function (ch) {
            return '<li class="break-words"><span class="font-semibold text-xs" style="' + col[ch.loading ? 'info' : ch.status] + '">' + (ch.loading ? 'PENDING' : ST[ch.status]) + '</span> <strong>' + esc(ch.title) + '</strong>' + (ch.max > 0 ? ' <span class="text-slate-400">(' + ch.points + '/' + ch.max + ')</span>' : '') + '<div class="text-[13px]">' + esc(ch.msg) + '</div>' +
              (ch.fix && (ch.status === 'crit' || ch.status === 'warn') ? '<div class="text-[12px] text-slate-600 whitespace-pre-line"><strong>Fix:</strong> ' + esc(ch.fix) + '</div>' : '') + '</li>';
          }).join('') + '</ul></div>';
      }).join('') +
      state.outputs.filter(function (o) { return o.status === 'done' && o.text; }).slice().reverse().map(function (o) { return '<div class="pv-section mt-6"><h2 class="text-base font-bold border-b border-slate-200 pb-1">AI: ' + esc(o.label) + '</h2><div class="text-[13px] mt-2">' + S.mdToHtml(o.text) + '</div></div>'; }).join('') +
      '<p class="mt-8 text-xs text-slate-400">Generated by the Qulift All-in-One SEO Audit tool.</p>';
    $('#pvBody').innerHTML = html;
    $('#printView').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    $('#pvClose').focus();
  }
  function closePrintView() { $('#printView').classList.add('hidden'); document.body.style.overflow = ''; }

  var LOCAL_PAGE = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  function renderHelperStatus() {
    var el = $('#helperStatus');
    if (S.helper.available) {
      el.className = 'mt-3 text-xs rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 px-3 py-2';
      el.innerHTML = S.helper.hosted ? 'Pages are fetched directly by our server, with status codes, redirects, response time and headers. Speed data comes from Google PageSpeed (can be turned off in Settings).' : '<strong>Direct fetch is on.</strong> The local helper fetches pages straight from this computer, with status codes, redirects, response time and headers. Public proxies are used only as a fallback.' + (S.helper.allowPrivate ? ' Local/private network sites are allowed.' : '') + ' Speed data comes from Google PageSpeed (can be turned off in Settings).';
    } else if (!LOCAL_PAGE) {
      el.className = 'mt-3 text-xs text-slate-500';
      el.innerHTML = 'Pages are fetched through a public proxy, so audits can take a few seconds. Speed data comes from Google PageSpeed (can be turned off in Settings).';
    } else {
      el.className = 'mt-3 text-xs text-slate-500';
      el.innerHTML = 'Pages are fetched through public CORS proxies, which are sometimes slow or down. For faster, more reliable audits, start the local helper: open Terminal in the <code class="bg-slate-100 rounded px-1">seo-audit-tool</code> folder, run <code class="bg-slate-100 rounded px-1">python3 server.py</code>, then open <code class="bg-slate-100 rounded px-1">http://127.0.0.1:8090</code>. Speed data comes from Google PageSpeed (can be turned off in Settings).';
    }
  }

  function setLoading(on) {
    var b = $('#urlBtn');
    b.disabled = on;
    b.innerHTML = on ? '<span class="spinner"></span><span>Fetching…</span>' : '<span>Run Audit</span>';
  }

  /* ---------- Wiring ---------- */
  function init() {
    $$('.tab-btn').forEach(function (b) { b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); }); });

    $('#urlForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      hideAlert();
      var url = normalizeUrl($('#urlInput').value);
      if (!url) { showAlert('error', 'Please enter a valid web address, e.g. https://example.com/page'); $('#urlInput').focus(); return; }
      $('#urlInput').value = url;
      if (isLocalHost(url) && !(S.helper.available && S.helper.allowPrivate)) {
        showAlert('error', 'To audit a local site such as ' + url + ', start the helper with local access: in the seo-audit-tool folder run "python3 server.py --allow-private", then reload this page. (Public proxies cannot reach sites on your computer.)');
        return;
      }
      setLoading(true);
      try {
        var r = await S.fetchViaProxies(url, 'html', 15000);
        if (!r.ok) throw new Error(r.error);
        var finalUrl = r.meta && r.meta.finalUrl && r.meta.finalUrl !== url ? r.meta.finalUrl : url;
        $('#htmlInput').value = r.text;
        updateCharCount();
        runAudit(r.text, finalUrl, false, r.meta);
        showAlert('info', 'Fetched ' + url + (finalUrl !== url ? ' (redirected to ' + finalUrl + ')' : '') + ' via ' + (r.via === 'local helper' ? 'the local helper (direct from this computer)' : r.via === 'Qulift fetch service' ? 'our server (direct fetch)' : r.via + ' (public proxy)') + '. The audited HTML is also in the "Paste Raw HTML" tab.');
      } catch (err) {
        showAlert('error', 'We could not fetch ' + url + ' (' + err.message + '). The site may block automated requests or the proxies may be down. We switched you to "Paste Raw HTML": open the page, view its source (Ctrl/Cmd+U), copy everything and paste it below.');
        setTab('paste');
        $('#htmlInput').focus();
      } finally { setLoading(false); }
    });

    function updateCharCount() { $('#charCount').textContent = $('#htmlInput').value.length.toLocaleString() + ' characters'; }
    $('#htmlInput').addEventListener('input', updateCharCount);
    $('#sampleBtn').addEventListener('click', function () { $('#htmlInput').value = S.SAMPLE_HTML; updateCharCount(); hideAlert(); S.toast('Sample HTML loaded. Click "Run Audit" to analyse it.'); });
    $('#clearBtn').addEventListener('click', function () { $('#htmlInput').value = ''; updateCharCount(); $('#htmlInput').focus(); });
    $('#pasteBtn').addEventListener('click', function () {
      var html = $('#htmlInput').value;
      hideAlert();
      if (!S.clean(html)) { showAlert('error', 'Paste some HTML first, or click "Load Sample HTML" to try the tool.'); return; }
      if (!/<[a-z!][\s\S]*>/i.test(html)) { showAlert('error', 'That does not look like HTML. Paste the full page source, starting with <!DOCTYPE html> or <html>.'); return; }
      runAudit(html, null, false);
    });
    $('#focusInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); if (state.html) runAudit(state.html, state.url, true); } });
    $('#rerunBtn').addEventListener('click', function () { if (state.html) { runAudit(state.html, state.url, true); S.toast('Re-analysed with the current target keyword.'); } });

    document.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t) return;
      if (t.classList.contains('module-link')) goToModule(t.getAttribute('data-module'));
      else if (t.classList.contains('action-link')) goToModule(t.getAttribute('data-module'), t.getAttribute('data-check'));
      else if (t.classList.contains('fetch-backlinks')) fetchBacklinks();
      else if (t.classList.contains('open-settings')) openSettings();
      else if (t.classList.contains('check-ollama')) { S.toast('Checking for Ollama…'); checkOllama().then(function (ok) { S.toast(!ok ? state.ai.error : state.ai.provider === 'cloud' ? 'Ollama not found — using Qulift cloud AI.' : 'Connected to Ollama.'); }); }
      else if (t.classList.contains('ai-task')) { var task = S.AI_TASKS.filter(function (x) { return x.id === t.getAttribute('data-task'); })[0]; if (task) runAiTask(task.label, task.prompt, task.id); }
      else if (t.classList.contains('serp-btn')) { state.serp = t.getAttribute('data-serp'); renderSerp(); }
      else if (t.classList.contains('load-img')) {
        var u = S.absUrl(t.getAttribute('data-src'));
        if (!u || !/^https?:$/.test(u.protocol)) return;
        var img = document.createElement('img');
        img.alt = 'Share image preview';
        img.referrerPolicy = 'no-referrer';
        img.className = 'absolute inset-0 w-full h-full object-cover';
        img.onerror = function () { var s = document.createElement('span'); s.textContent = 'Image failed to load'; img.replaceWith(s); };
        img.src = u.href;
        t.replaceWith(img);
      } else {
        var card = t.closest('[data-out]');
        if (!card) return;
        var o = state.outputs.filter(function (x) { return x.id === card.getAttribute('data-out'); })[0];
        if (!o) return;
        if (t.classList.contains('out-stop')) o.ctrl.abort();
        else if (t.classList.contains('out-copy')) S.copyText(o.text).then(function (ok) { S.toast(ok ? 'Copied to clipboard.' : 'Clipboard not available.'); });
        else if (t.classList.contains('out-remove')) { state.outputs = state.outputs.filter(function (x) { return x !== o; }); renderOutputs(); }
      }
    });

    $('#modulePanel').addEventListener('toggle', function (e) {
      var d = e.target;
      if (d.tagName !== 'DETAILS') return;
      var key = $('#modulePanel').getAttribute('data-module') + ':' + d.getAttribute('data-id');
      if (d.open) state.opened[key] = true; else delete state.opened[key];
    }, true);
    $('#expandAll').addEventListener('click', function () { $$('#modulePanel details').forEach(function (d) { d.open = true; }); });
    $('#collapseAll').addEventListener('click', function () { $$('#modulePanel details').forEach(function (d) { d.open = false; }); });
    $('#actionMore').addEventListener('click', function () { state.allActions = !state.allActions; renderActions(); });

    $('#aiAskForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = S.clean($('#aiAskInput').value);
      if (!q) return;
      $('#aiAskInput').value = '';
      runAiTask('Question: ' + S.truncate(q, 80), 'Answer this question about the page, using the audit data: ' + q);
    });

    $('#settingsBtn').addEventListener('click', function () { openSettings(); });
    $('#closeSettings').addEventListener('click', closeSettings);
    $('#settingsModal').addEventListener('click', function (e) { if (e.target === this) closeSettings(); });
    $('#refreshModels').addEventListener('click', async function () {
      S.settings.ollamaUrl = S.clean($('#setOllamaUrl').value) || DEFAULTS.ollamaUrl;
      $('#ollamaMsg').textContent = 'Checking…';
      await checkOllama();
      fillModelSelect();
      $('#ollamaMsg').textContent = state.ai.provider === 'ollama' ? 'Connected. ' + state.ai.models.length + ' model(s) available.' : state.ai.provider === 'cloud' ? (state.ai.error || 'Ollama not found') + ' Using Qulift cloud AI meanwhile.' : state.ai.error;
    });
    $('#saveSettings').addEventListener('click', function () {
      var urlChanged = S.clean($('#setOllamaUrl').value) !== S.settings.ollamaUrl;
      S.settings.ollamaUrl = S.clean($('#setOllamaUrl').value) || DEFAULTS.ollamaUrl;
      if ($('#setModel').value) S.settings.model = $('#setModel').value;
      S.settings.psiEnabled = $('#setPsiEnabled').checked;
      S.settings.psiStrategy = $('#setPsiStrategy').value;
      S.settings.psiKey = S.clean($('#setPsiKey').value);
      S.settings.dfsLogin = S.clean($('#setDfsLogin').value);
      S.settings.dfsPassword = $('#setDfsPassword').value;
      S.settings.dfsRemember = $('#setDfsRemember').checked;
      saveSettings();
      closeSettings();
      renderAiChip();
      if (urlChanged) checkOllama(); else if (state.report) renderAi();
      S.toast('Settings saved.');
    });

    $('#exportBtn').addEventListener('click', function () {
      if (!state.report) return;
      S.copyText(buildMarkdown()).then(function (ok) { S.toast(ok ? 'Markdown report copied to clipboard.' : 'Clipboard unavailable; use "Download .md".'); });
      renderPrintView();
    });
    $('#pvCopy').addEventListener('click', function () { S.copyText(buildMarkdown()).then(function (ok) { S.toast(ok ? 'Markdown report copied.' : 'Clipboard unavailable.'); }); });
    $('#pvDownload').addEventListener('click', function () {
      var c = state.ctx, u = S.absUrl(c.urlForChecks);
      S.downloadText('seo-audit-' + (u ? S.hostKey(u.hostname).replace(/[^a-z0-9.-]/gi, '') : 'page') + '-' + c.date.toISOString().slice(0, 10) + '.md', buildMarkdown());
    });
    $('#pvPrint').addEventListener('click', function () { window.print(); });
    $('#pvClose').addEventListener('click', closePrintView);
    $('#printView').addEventListener('click', function (e) { if (e.target === this) closePrintView(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!$('#printView').classList.contains('hidden')) closePrintView();
      else if (!$('#settingsModal').classList.contains('hidden')) closeSettings();
    });

    setTab('url');
    updateCharCount();
    renderAiChip();
    checkOllama();
    // Opened from the homepage form (/seo-audit-tool/?url=...): fill in the address and start the audit.
    var startUrl = (new URLSearchParams(location.search).get('url') || '').trim().slice(0, 2000);
    if (startUrl) { history.replaceState(null, '', location.pathname + location.hash); $('#urlInput').value = startUrl; }
    S.detectHelper().then(renderHelperStatus).then(function () { if (startUrl) $('#urlForm').requestSubmit(); });
    var onSite = /^\/seo-audit-tool(\/|$)/.test(location.pathname);
    if (!onSite) $('#backToSite').classList.remove('lg:inline-flex');
    $('#year').textContent = new Date().getFullYear();
    $$('.start-audit').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        setTab('url');
        $('#auditCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(function () { $('#urlInput').focus({ preventScroll: true }); }, 450);
      });
    });
  }

  S.state = state;
  document.addEventListener('DOMContentLoaded', init);
})(window.SEO);
