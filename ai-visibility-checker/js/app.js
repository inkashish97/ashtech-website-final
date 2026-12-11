/* AI Visibility Checker: form, report dashboard, history, PDF and lead form. */
(function (S) {
  'use strict';
  var V = window.AIV, $ = S.$, $$ = S.$$, e = S.esc;
  var TURNSTILE_KEY = '0x4AAAAAAGo24I1O-8537yip';
  var R = null, A = [], G = null, tab = 'overview', range = { days: 28 }, pFilter = 'All', draft = { platform: 'chatgpt', prompt: '' };
  var TABS = [['overview', 'Overview'], ['answers', 'AI answers'], ['geo', 'GEO'], ['aeo', 'AEO'], ['tech', 'Technical'], ['rivals', 'Competitors'], ['prompts', 'Prompts'], ['traffic', 'Search traffic'], ['plan', 'Action plan']];
  var NAMES = { geo: 'GEO', aeo: 'AEO', tech: 'Technical', crawl: 'AI crawlers' };

  /* ---------- Small helpers ---------- */
  function color(v) { return v === null ? '#8B90AC' : v >= 75 ? '#087A55' : v >= 50 ? '#B86E00' : '#C22F2F'; }
  function ring(v, label, small) { return '<div class="ring' + (small ? ' s' : '') + '" style="--v:' + (v || 0) + ';--c:' + color(v) + '"><b>' + (v === null ? 'n/a' : v) + '</b>' + (small ? '' : '<small>' + e(label) + '</small>') + '</div>'; }
  function tag(t, c) { return '<span class="tag ' + (c || '') + '">' + e(t) + '</span>'; }
  function bar(n, v, c, max, suffix) { return '<div class="bar"><span title="' + e(n) + '">' + e(n) + '</span><i><em style="width:' + (v === null ? 0 : Math.min(100, v / (max || 100) * 100)) + '%;background:' + (c || 'var(--pri)') + '"></em></i><b>' + (v === null ? 'n/a' : v + (suffix || '')) + '</b></div>'; }
  function kpi(v, l) { return '<div class="kpi"><b>' + e(v) + '</b><span>' + e(l) + '</span></div>'; }
  function pct(v) { return v === null ? 'n/a' : v + '%'; }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function link(u) { return /^https?:\/\//i.test(u) ? '<a href="' + e(u) + '" target="_blank" rel="noopener nofollow">' + e(u.replace(/^https?:\/\//, '').slice(0, 90)) + '</a>' : e(u); }
  function table(head, rows, empty) {
    if (!rows.length) return '<p>' + e(empty || 'Nothing to show.') + '</p>';
    return '<div class="table"><table><thead><tr>' + head.map(function (h) { return '<th' + (h[0] === '#' ? ' class="n"' : '') + '>' + e(h.replace(/^#/, '')) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td class="' + (head[i][0] === '#' ? 'n' : i ? '' : 'u') + '">' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function toast(m) { var t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 3500); }
  function copy(t, done) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast(done || 'Copied'); }, function () { toast('Copying is blocked. Select the text and copy it by hand.'); }); }
  function key(k) { return 'aiv.' + k + '.' + R.host + '.' + R.brand.toLowerCase(); }
  function track(ev, extra) { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: ev }, extra || {})); }
  function brandNames() { return [R.brand].concat(R.input.competitors.map(function (c) { return c.brand; })); }
  function sum() { return V.summary(A, brandNames()); }

  /* ---------- Input ---------- */
  function split(s) { var seen = {}; return s.split(/[,;\n]+/).map(S.clean).filter(function (x) { var k = x.toLowerCase(); if (!x || seen[k]) return false; return (seen[k] = 1); }); }
  function competitors(text) {
    var seen = {};
    return text.split(/\n+/).map(function (l) {
      var parts = l.split(/[,|\t]/).map(S.clean).filter(Boolean);
      if (!parts.length) return null;
      var site = parts.filter(function (p) { return /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(p); })[0], url = site ? V.normUrl(site) : null;
      var brand = parts.filter(function (p) { return p !== site; })[0] || (url ? V.brandFromHost(V.host(url)) : '');
      return brand ? { brand: brand.slice(0, 60), url: url, host: url ? V.host(url) : '' } : null;
    }).filter(function (c) { if (!c || seen[c.brand.toLowerCase()]) return false; return (seen[c.brand.toLowerCase()] = 1); }).slice(0, 5);
  }
  function fail(msg) { var b = $('#formErr'); b.textContent = msg; b.hidden = !msg; }
  var running = false;
  $('#check').addEventListener('submit', async function (ev) {
    ev.preventDefault();
    if (running) return;
    fail('');
    var url = V.normUrl($('#fUrl').value);
    if (!url) { fail('Enter a website address, for example yourwebsite.com.'); $('#fUrl').focus(); return; }
    var input = { url: url, brand: S.clean($('#fBrand').value) || V.brandFromHost(V.host(url)), keywords: split($('#fKw').value).slice(0, 8), competitors: competitors($('#fComp').value), country: S.clean($('#fCountry').value), industry: S.clean($('#fInd').value) };
    input.competitors = input.competitors.filter(function (c) { return c.brand.toLowerCase() !== input.brand.toLowerCase(); });
    running = true;
    var btn = $('#goBtn'), pr = $('#progress');
    btn.disabled = true; btn.textContent = 'Checking...'; pr.hidden = false;
    track('ai_visibility_check');
    try {
      R = await V.run(input, function (m) { $('span', pr).textContent = m + '...'; });
      tab = 'overview'; G = null; A = S.store.get(key('answers'), []); draft = { platform: 'chatgpt', prompt: '' }; pFilter = 'All';
      saveHistory();
      S.store.set('aiv.last', { input: input, date: R.date });
      show();
    } catch (er) { fail(er && er.message ? er.message : 'Something went wrong. Please try again.'); }
    finally { running = false; btn.disabled = false; btn.textContent = 'Check my AI visibility'; pr.hidden = true; }
  });
  function saveHistory() {
    var h = S.store.get(key('history'), []);
    h.push({ date: R.date, scores: R.scores, mention: sum().mention });
    S.store.set(key('history'), h.slice(-24));
  }
  function show() {
    $('#landing').hidden = true; $('#report').hidden = false; $('#saved').hidden = true; $('#attachWrap').hidden = false;
    var w = $('#lead [name=company]'); if (!w.value) w.value = R.host;
    draw();
    V.report = R; V.reportSummary = sum;
    document.dispatchEvent(new Event('aiv:report'));
    $('#report').scrollIntoView();
  }

  /* ---------- Report ---------- */
  function draw() {
    var at = $('.tabs') ? $('.tabs').scrollLeft : 0;
    $('#reportBody').innerHTML = '<div class="rep-head"><div><h2>AI visibility report: ' + e(R.brand) + '</h2><p>' + e(R.host) + '. Checked ' + e(new Date(R.date).toLocaleString()) + '. ' + S.plural(R.pages.length, 'page') + ' read.</p></div>' +
      '<div class="acts"><a class="btn ghost small" href="#ai">Ask AI</a><button class="btn small" data-do="pdf">Download PDF</button><button class="btn ghost small" data-do="new">New check</button></div></div>' +
      '<div class="tabs" role="tablist" aria-label="Report sections">' + TABS.map(function (t) { return '<button role="tab" id="tab-' + t[0] + '" aria-controls="p-' + t[0] + '" aria-selected="' + (t[0] === tab) + '" tabindex="' + (t[0] === tab ? 0 : -1) + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      TABS.map(function (t) { return '<div class="tabp" role="tabpanel" id="p-' + t[0] + '" aria-labelledby="tab-' + t[0] + '"' + (t[0] === tab ? '' : ' hidden') + '>' + VIEW[t[0]]() + '</div>'; }).join('') +
      '<p class="ponly">Report by the Qulift AI Visibility Checker, qulift.com/ai-visibility-checker/</p>';
    $('.tabs').scrollLeft = at;
    bindChart();
  }
  function go(t) {
    tab = t;
    $$('.tabp').forEach(function (p) { p.hidden = p.id !== 'p-' + t; });
    $$('[data-tab]').forEach(function (b) { var on = b.getAttribute('data-tab') === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    var b = $('#tab-' + t), bar = $('.tabs');
    bar.scrollLeft = b.offsetLeft - bar.offsetLeft - 60;
    if ($('#report').getBoundingClientRect().top < -60) $('#report').scrollIntoView();
  }
  function act(a) { return '<div class="act">' + tag(a.level, a.level === 'High' ? 'red' : a.level === 'Medium' ? 'amber' : '') + '<div><b>' + e(a.title) + '</b> ' + tag(a.area, 'blue') + '<p>' + e(a.msg) + '</p><p><strong>Fix:</strong> ' + e(a.fix) + '</p><button type="button" class="linkbtn noprint" data-ask="' + e(a.title) + '">Ask AI how to fix this</button></div></div>'; }
  var LABEL = { pass: ['Pass', 'green'], warn: ['Improve', 'amber'], crit: ['Fix', 'red'], info: ['Info', ''] };
  function checks(list) {
    var cats = [];
    list.forEach(function (c) { if (cats.indexOf(c.cat) < 0) cats.push(c.cat); });
    return cats.map(function (cat) {
      var l = list.filter(function (c) { return c.cat === cat; }), s = V.scoreOf(l);
      return '<h4 class="cat">' + e(cat) + (s === null ? '' : ' <span style="color:' + color(s) + '">' + s + '/100</span>') + '</h4>' + l.map(function (c) {
        return '<details class="chk"><summary>' + tag.apply(null, LABEL[c.status]) + '<b>' + e(c.title) + '</b><span class="m">' + e(c.msg) + '</span></summary><div>' +
          (c.why ? '<p><strong>Why it matters:</strong> ' + e(c.why) + '</p>' : '') + (c.fix && c.status !== 'pass' ? '<p><strong>How to fix it:</strong> ' + e(c.fix) + '</p>' : '') +
          (c.max ? '<p>Points: ' + c.pts + ' of ' + c.max + '</p>' : '') + (c.list && c.list.length ? '<ul>' + c.list.slice(0, 8).map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul>' : '') + '</div></details>';
      }).join('');
    }).join('');
  }
  function scorePan(k, intro) { return '<div class="pan long"><div class="scores">' + ring(R.scores[k], NAMES[k]) + '<p style="flex:1;min-width:220px">' + e(intro) + '</p></div>' + checks(R.checks[k]) + '</div>'; }

  var VIEW = {
    overview: function () {
      var s = sum(), h = S.store.get(key('history'), []), prev = h.length > 1 ? h[h.length - 2] : null;
      var diff = prev && prev.scores.overall !== null && R.scores.overall !== null ? R.scores.overall - prev.scores.overall : null;
      return '<div class="pan"><h3>AI readiness</h3><p>How prepared your site is to be found and cited. Measured from your pages today' + (diff === null ? '.' : ', ' + (diff === 0 ? 'with no change' : (diff > 0 ? 'up ' : 'down ') + Math.abs(diff)) + ' since ' + new Date(prev.date).toLocaleDateString() + '.') + '</p><div class="scores">' + ring(R.scores.overall, 'out of 100') +
        '<div class="s4">' + Object.keys(NAMES).map(function (k) { return '<div class="x">' + ring(R.scores[k], '', true) + NAMES[k] + '</div>'; }).join('') + '</div></div></div>' +
        '<div class="pan"><h3>AI answer visibility</h3>' + (s.fair ? '<p>Sample of ' + S.plural(s.fair, 'AI answer') + ' you collected.</p><div class="kpis">' + kpi(pct(s.mention), 'of answers mention you') + kpi(pct(s.cite), 'of answers cite your site') + kpi(s.voiceTotal ? pct(s.voice[0].share) : 'n/a', 'share of AI voice') + '</div>'
          : '<p>Not measured yet. Readiness shows how prepared you are. To see whether AI tools actually name you, test a few prompts.</p>') + '<button class="btn small noprint" data-go="answers">' + (s.fair ? 'See results' : 'Test AI answers') + '</button></div>' +
        '<div class="pan"><h3>Fix these first</h3>' + (R.actions.length ? R.actions.slice(0, 5).map(act).join('') : '<p>Nothing to fix in the checks we ran.</p>') + (R.actions.length > 5 ? '<button class="btn ghost small noprint" data-go="plan">See all ' + R.actions.length + '</button>' : '') + '</div>' +
        '<div class="pan"><h3>Page readiness</h3><p>GEO and AEO readiness of each page we read. This is not a count of AI mentions.</p>' + table(['Page', '#Score', '#GEO', '#AEO', '#Words'], R.pages.slice().sort(function (a, b) { return b.score - a.score; }).map(function (p) { return [link(p.url), '<b>' + p.score + '</b>', p.geo, p.aeo, fmt(p.words)]; })) + '</div>' +
        (h.length > 1 ? '<div class="pan"><h3>History</h3><p>Saved in this browser.</p>' + table(['Date', '#Readiness', '#GEO', '#AEO', '#Technical'], h.slice().reverse().slice(0, 10).map(function (x) { return [e(new Date(x.date).toLocaleString()), x.scores.overall, x.scores.geo, x.scores.aeo, x.scores.tech].map(function (v) { return v === null ? 'n/a' : v; }); })) + '</div>' : '');
    },
    geo: function () { return scorePan('geo', 'Generative engine optimization: can AI systems understand, trust and quote your content?'); },
    aeo: function () { return scorePan('aeo', 'Answer engine optimization: is your content shaped like an answer to a question?'); },
    tech: function () {
      var c = R.crawlers;
      return '<div class="pan long"><h3>AI crawler access</h3><p>From your robots.txt. The score counts search crawlers only, since blocking training crawlers is a fair business choice. Being allowed does not mean being cited, and a firewall can still block a crawler without showing here.</p>' +
        (c.score === null ? '<p>' + e(c.msg) + '</p>' : table(['Crawler', 'Company', 'Used for', 'robots.txt'], c.rows.map(function (r) { return ['<b>' + e(r.ua) + '</b>', e(r.owner), e(r.purpose), tag(r.allowed ? 'Allowed' : 'Blocked', r.allowed ? 'green' : r.kind === 'search' ? 'red' : 'amber')]; }))) + '</div>' +
        '<div class="pan"><h3>Core Web Vitals</h3><p>Runs Google PageSpeed Insights on ' + e(R.host) + ' (mobile). It takes up to a minute and sends the address to Google.</p><div id="psi">' + (R.psi ? psiHtml(R.psi) : '<button class="btn ghost small noprint" data-do="psi">Run speed test</button><span class="ponly">Not run.</span>') + '</div></div>' +
        scorePan('tech', 'The technical basics that let search engines and AI crawlers reach and read your site.');
    },
    rivals: function () {
      if (!R.rivals.length) return '<div class="pan"><h3>No competitors added</h3><p>Start a new check and add up to five competitors to compare scores, topics and AI mentions.</p></div>';
      var ok = [R].concat(R.rivals.filter(function (r) { return !r.error; })), bad = R.rivals.filter(function (r) { return r.error; });
      return '<div class="pan"><h3>Readiness compared</h3><p>We read fewer pages on competitor sites (up to 4) than on yours (up to 7), so treat small gaps as a tie.</p>' + ok.map(function (r, i) { return bar(r.brand, r.scores.overall, i ? '#8B95B8' : 'var(--pri)'); }).join('') +
        table(['Brand', '#Readiness', '#GEO', '#AEO', '#Technical', '#AI crawlers', '#Questions answered'], ok.map(function (r) { return ['<b>' + e(r.brand) + '</b><br>' + e(r.host)].concat(['overall', 'geo', 'aeo', 'tech', 'crawl'].map(function (k) { return r.scores[k] === null ? 'n/a' : r.scores[k]; }), [r.questions.length]); })) +
        bad.map(function (r) { return '<p class="note"><b>' + e(r.brand) + ':</b> ' + e(r.error) + '</p>'; }).join('') + '</div>' +
        '<div class="pan"><h3>Content gaps</h3><p>Phrases competitors repeat that we did not find on the pages we read. Some will not suit your business.</p>' + table(['Topic', 'Used by'], R.gaps.map(function (g) { return [e(g.topic), e(g.who.join(', '))]; }), 'No clear gaps found.') + '</div>' +
        (R.coverage.length ? '<div class="pan"><h3>Keyword coverage</h3><p>Pages we read that use each keyword in a heading.</p>' + table(['Keyword'].concat(ok.map(function (r) { return '#' + r.brand; })), R.coverage.map(function (c, i) { return [e(c.keyword)].concat(ok.map(function (r) { return r.coverage[i].headings + ' of ' + r.pages.length; })); })) + '</div>' : '') +
        '<div class="pan"><h3>Strongest competitor pages</h3>' + table(['Page', '#Readiness'], [].concat.apply([], ok.slice(1).map(function (r) { return r.pages.slice().sort(function (a, b) { return b.score - a.score; }).slice(0, 2); })).map(function (p) { return [link(p.url), p.score]; }), 'No competitor pages could be read.') + '</div>' + voice();
    },
    prompts: function () {
      var list = V.prompts(R.input, R), types = ['All'];
      list.forEach(function (p) { if (types.indexOf(p.type) < 0) types.push(p.type); });
      return '<div class="pan long"><h3>Prompts your customers might use</h3><p>Built from your ' + (R.input.keywords.length ? 'keywords' : 'page topics, because no keywords were given') + (R.input.country ? ' and country' : '') + '. These are ideas to test, with no search volume attached.</p><div class="chips noprint">' + types.map(function (t) { return '<button class="chip" data-type="' + e(t) + '" aria-pressed="' + (t === pFilter) + '">' + e(t) + '</button>'; }).join('') + '<button class="chip" data-do="copyall">Copy all</button></div>' +
        list.filter(function (p) { return pFilter === 'All' || p.type === pFilter; }).map(function (p) { return '<div class="prompt">' + tag(p.type, 'blue') + '<span class="t">' + e(p.text) + '</span><button class="btn ghost small noprint" data-test="' + e(p.text) + '">Test</button></div>'; }).join('') + '</div>';
    },
    answers: function () {
      var s = sum(), p = V.platform(draft.platform), list = V.prompts(R.input, R);
      if (!draft.prompt) draft.prompt = list[0].text;
      return '<div class="pan noprint"><h3>Test an AI answer</h3><p>AI tools do not let other websites read their answers, so you run the prompt and we measure what comes back.</p><div class="tester">' +
        '<div class="chips">' + V.PLATFORMS.map(function (x) { return '<button class="chip" data-plat="' + x.id + '" aria-pressed="' + (x.id === p.id) + '">' + e(x.name) + '</button>'; }).join('') + '</div>' +
        '<label>1. Choose or write a prompt<input id="tPrompt" type="text" list="tList" value="' + e(draft.prompt) + '" maxlength="300"><datalist id="tList">' + list.map(function (x) { return '<option value="' + e(x.text) + '">'; }).join('') + '</datalist></label>' +
        '<div><button class="btn ghost small" data-do="open">2. Copy prompt and open ' + e(p.name) + '</button>' + (p.tip ? '<p class="note">' + e(p.tip) + '</p>' : '') + '</div>' +
        '<div><b id="tLab" style="font-size:14px">3. Paste the full answer</b><div id="tText" class="paste" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="tLab" data-ph="Copy the whole answer with its sources, then paste it here. Links are kept so we can count citations."></div></div>' +
        '<div id="tErr" class="err" role="alert" hidden></div><div class="acts"><button class="btn small" data-do="analyse">Analyse answer</button><button class="btn ghost small" data-do="none">No AI answer shown</button></div></div></div>' +
        (A.length ? results(s) : '<div class="pan"><h3>No answers tested yet</h3><p>For a fair picture, test at least five prompts on two or three platforms. Answers vary between runs, places and accounts.</p></div>');
    },
    traffic: function () { return G ? trafficHtml() : dropHtml(); },
    plan: function () {
      var lv = ['High', 'Medium', 'Low'];
      return '<div class="pan long"><h3>Action plan</h3><p>Ordered by how much each fix would raise your readiness score. It does not predict traffic or citations.</p>' + lv.map(function (l) { var x = R.actions.filter(function (a) { return a.level === l; }); return x.length ? '<h4 class="cat">' + l + ' priority (' + x.length + ')</h4>' + x.map(act).join('') : ''; }).join('') + '</div><div class="pan noprint"><h3>Want us to do this for you?</h3><p>Send your scores to a Qulift specialist for a free review.</p><a class="btn small" href="#expert">Request a free review</a></div>';
    }
  };

  function voice() {
    var s = sum();
    if (!s.voiceTotal) return '<div class="pan"><h3>Share of AI voice</h3><p>Not measured yet. It appears once a tested answer names you or a competitor.</p></div>';
    return '<div class="pan"><h3>Share of AI voice</h3><p>Out of every brand appearance in ' + S.plural(s.fair, 'tested answer') + '. Prompts that already name your brand are left out.</p>' + s.voice.map(function (v, i) { return bar(v.brand, v.share, i ? '#8B95B8' : 'var(--pri)', 100, '%'); }).join('') + table(['Brand', '#Answers naming it', '#Answers citing it'], s.voice.map(function (v) { return [e(v.brand), v.answers + ' of ' + s.fair, v.cited + ' of ' + s.fair]; })) + '</div>';
  }
  function results(s) {
    return '<div class="pan"><h3>Your results</h3><p>A sample of ' + S.plural(s.shown, 'real answer') + '. ' + (s.fair < 10 ? 'This is a small sample, so read it as a hint rather than a trend.' : '') + '</p><div class="kpis">' + kpi(pct(s.mention), 'mention rate') + kpi(pct(s.cite), 'citation rate') + kpi(s.fair, 'answers counted') + '</div>' +
      table(['Platform', '#Mention rate', '#Citation rate', '#Answers counted', '#No AI answer'], s.platforms.filter(function (p) { return p.tests; }).map(function (p) { return ['<b>' + e(p.name) + '</b>', pct(p.mention), pct(p.cite), p.n, p.none]; })) + '<p class="note">Prompts that already name your brand are not counted in these rates.</p></div>' + (R.rivals.length ? voice() : '') +
      '<div class="g2"><div class="pan"><h3>Your cited pages</h3>' + table(['Page', '#Answers'], s.pages.slice(0, 10).map(function (p) { return [link(p.key), p.n]; }), 'No answer has linked to your site yet.') + '</div><div class="pan"><h3>Sources AI relies on</h3>' + table(['Website', '#Answers'], s.hosts.map(function (p) { return [e(p.key), p.n]; }), 'No links were found in the pasted answers.') + '</div></div>' +
      '<div class="g2"><div class="pan"><h3>Brand sentiment</h3><p>Estimated from the words near your name.</p>' + ['positive', 'neutral', 'negative'].map(function (k) { return bar(k[0].toUpperCase() + k.slice(1), s.sentiment[k], { positive: '#087A55', neutral: '#8B95B8', negative: '#C22F2F' }[k], Math.max(1, s.sentiment.positive + s.sentiment.neutral + s.sentiment.negative)); }).join('') + '</div><div class="pan"><h3>By country</h3><p>The country you set for each check.</p>' + table(['Country', '#Mention rate', '#Answers'], s.countries.map(function (c) { return [e(c.name), pct(c.mention), c.n]; })) + '</div></div>' +
      '<div class="pan long"><h3>Answers tested</h3>' + table(['Prompt', 'Platform', 'You', 'Date', ''], A.slice().reverse().map(function (a) { return [e(a.prompt), e((V.platform(a.platform) || {}).name || a.platform), !a.shown ? tag('No AI answer') : (a.brands[0].mentions ? tag('Mentioned' + (a.position ? ', no. ' + a.position : ''), 'green') : tag('Not mentioned', 'red')) + (a.brands[0].cited.length ? ' ' + tag('Cited', 'blue') : ''), e(new Date(a.date).toLocaleDateString()), '<button class="linkbtn noprint" data-del="' + e(a.id) + '" aria-label="Delete this answer">Delete</button>']; })) + '</div>';
  }

  /* ---------- Search traffic ---------- */
  function dropHtml() {
    return '<div class="pan"><h3>Your Google search performance</h3><p>In Search Console, open Performance, choose Export, then Download CSV. Add that ZIP here, plus a GA4 CSV if you have one. The files are read in your browser and are not uploaded.</p><div class="drop noprint" id="drop"><input type="file" id="files" multiple accept=".zip,.csv,.tsv" hidden><button class="btn small" data-do="pick">Choose files</button><p class="note">or drop them here</p></div><div id="fileErr" class="err" role="alert" hidden></div><span class="ponly">No Search Console data was added.</span></div>';
  }
  function trafficHtml() {
    var h = '';
    if (G.gsc) {
      var t = V.gscTotals(G.gsc, range), all = G.gsc.chart || [];
      h += '<div class="pan long"><h3>Search Console</h3><p>Actual data from your export' + (t.rows.length ? ', ' + e(t.rows[0].key) + ' to ' + e(t.rows[t.rows.length - 1].key) : '') + '.</p>' + (t.daily || all.length ? '<div class="chips noprint">' + [7, 28, 90].map(function (d) { return '<button class="chip" data-days="' + d + '" aria-pressed="' + (range.days === d) + '">' + d + ' days</button>'; }).join('') + '<button class="chip" data-days="0" aria-pressed="' + (!range.days && !range.from && !range.to) + '">All</button><span class="custom"><input type="date" id="dFrom" aria-label="From date" value="' + e(range.from || '') + '"><input type="date" id="dTo" aria-label="To date" value="' + e(range.to || '') + '"></span></div>' : '<p class="note">This export has no daily data, so date ranges are not available.</p>') +
        '<div class="kpis">' + kpi(fmt(t.clicks), 'Clicks') + kpi(fmt(t.impressions), 'Impressions') + kpi(t.ctr === null ? 'n/a' : t.ctr.toFixed(1) + '%', 'Average CTR') + kpi(t.position === null ? 'n/a' : t.position.toFixed(1), 'Average position') + '</div>' + (t.rows.length > 1 ? chart(t.rows) : '') + '</div><p class="note">The tables below cover the whole export, not the dates chosen above.</p><br>';
      [['queries', 'Top keywords'], ['pages', 'Top pages'], ['countries', 'Countries'], ['devices', 'Devices']].forEach(function (x) {
        var r = G.gsc[x[0]]; if (!r) return;
        h += '<div class="pan long"><h3>' + x[1] + '</h3>' + table([x[1], '#Clicks', '#Impressions', '#CTR', '#Position'], r.slice().sort(function (a, b) { return b.clicks - a.clicks || b.impressions - a.impressions; }).slice(0, 20).map(function (q) { return [x[0] === 'pages' ? link(q.key) : e(q.key), fmt(q.clicks), fmt(q.impressions), q.impressions ? (q.clicks / q.impressions * 100).toFixed(1) + '%' : 'n/a', q.position === null ? 'n/a' : q.position.toFixed(1)]; })) + '</div>';
      });
    }
    (G.ga || []).forEach(function (g) {
      var has = function (k) { return g.rows.some(function (r) { return r[k] !== null; }); }, cols = ['sessions', 'users'].filter(has);
      h += '<div class="pan long"><h3>Google Analytics: ' + e(g.dim) + '</h3><p>Actual data from your export.' + (has('users') ? ' Users are not added up, because one person can appear in several rows.' : '') + (/organic/i.test(JSON.stringify(g.rows.slice(0, 20))) ? '' : ' This covers every traffic source unless you filtered it to organic first.') + '</p>' + (has('sessions') ? '<div class="kpis">' + kpi(fmt(g.rows.reduce(function (a, r) { return a + r.sessions; }, 0)), 'Sessions') + '</div>' : '') +
        table([g.dim].concat(cols.map(function (c) { return '#' + c[0].toUpperCase() + c.slice(1); })), g.rows.slice().sort(function (a, b) { return (b[cols[0]] || 0) - (a[cols[0]] || 0); }).slice(0, 20).map(function (r) { return [e(r.key)].concat(cols.map(function (c) { return fmt(r[c] || 0); })); })) + '</div>';
    });
    return h + '<button class="btn ghost small noprint" data-do="cleardata">Use different files</button>';
  }
  function chart(rows) {
    var W = 800, H = 210, mc = Math.max(1, Math.max.apply(null, rows.map(function (r) { return r.clicks; }))), mi = Math.max(1, Math.max.apply(null, rows.map(function (r) { return r.impressions; })));
    function path(k, m) { return rows.map(function (r, i) { return (i ? 'L' : 'M') + (i / (rows.length - 1) * W).toFixed(1) + ' ' + (H - 8 - r[k] / m * (H - 20)).toFixed(1); }).join(' '); }
    return '<div class="legend"><span><i style="background:#2453F5"></i>Clicks (peak ' + fmt(mc) + ')</span><span><i style="background:#7A3CFF"></i>Impressions (peak ' + fmt(mi) + ')</span></div><svg class="chart" id="chart" viewBox="0 0 800 210" role="img" aria-label="Daily clicks and impressions, each on its own scale"><path d="M0 ' + (H - 8) + 'H800" stroke="#DFE5F2"/><path d="' + path('impressions', mi) + '" fill="none" stroke="#7A3CFF" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="' + path('clicks', mc) + '" fill="none" stroke="#2453F5" stroke-width="2.5" vector-effect="non-scaling-stroke"/><line id="cur" y1="0" y2="202" stroke="#8B95B8" visibility="hidden"/></svg><p class="read noprint" id="read">Each line uses its own scale. Move over the chart to read a day.</p>';
  }
  function bindChart() {
    var c = $('#chart'); if (!c) return;
    var rows = V.gscTotals(G.gsc, range).rows;
    c.addEventListener('pointermove', function (ev) {
      var b = c.getBoundingClientRect(), i = S.clamp(Math.round((ev.clientX - b.left) / b.width * (rows.length - 1)), 0, rows.length - 1), x = i / (rows.length - 1) * 800;
      var l = $('#cur'); l.setAttribute('x1', x); l.setAttribute('x2', x); l.setAttribute('visibility', 'visible');
      $('#read').textContent = rows[i].key + ': ' + S.plural(rows[i].clicks, 'click') + ', ' + S.plural(rows[i].impressions, 'impression');
    });
  }
  async function loadFiles(files) {
    var box = $('#fileErr');
    try { G = await V.readSearchFiles(Array.prototype.slice.call(files)); range = { days: 28 }; draw(); if (G.skipped.length) toast('Skipped: ' + G.skipped.slice(0, 3).join(', ')); }
    catch (er) { G = null; if (box) { box.textContent = er.message; box.hidden = false; } }
  }
  function psiHtml(d) {
    return '<p>' + (d.field ? 'Real visitor data from Chrome users (last 28 days).' : 'Lab test only. Google has too little visitor data for this site.') + '</p><div class="kpis">' + kpi(d.scores.performance === null ? 'n/a' : d.scores.performance, 'Performance score') + d.cwv.map(function (m) { return kpi(m.display, m.name + ': ' + m.rating.replace('-', ' ')); }).join('') + '</div>';
  }
  async function psi() {
    var rep = R, set = function (h) { var b = $('#psi'); if (b && rep === R) b.innerHTML = h; };
    set('<p>Running the speed test. This can take a minute...</p>');
    try { rep.psi = await S.runPSI(rep.url, 'mobile'); set(psiHtml(rep.psi)); }
    catch (er) { set('<p>Google could not run the test: ' + e(er.message) + '</p><button class="btn ghost small" data-do="psi">Try again</button> <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener">Open PageSpeed Insights</a>'); }
  }

  /* ---------- Actions ---------- */
  var pastedLinks = [];
  function saveAnswer(a) { A.push(a); A = A.slice(-300); S.store.set(key('answers'), A); pastedLinks = []; draw(); go('answers'); }
  function host() { return R.host; }
  var DO = {
    pdf: function () { var old = document.title; document.title = 'AI visibility report - ' + R.host; window.print(); document.title = old; },
    'new': function () { $('#landing').hidden = false; $('#report').hidden = true; V.report = null; document.dispatchEvent(new Event('aiv:report')); window.scrollTo(0, 0); $('#fUrl').focus(); },
    psi: psi,
    copyall: function () { copy(V.prompts(R.input, R).map(function (p) { return p.text; }).join('\n'), 'All prompts copied'); },
    open: function () { if (!draft.prompt.trim()) return toast('Write a prompt first.'); copy(draft.prompt, 'Prompt copied'); window.open(V.platform(draft.platform).open(encodeURIComponent(draft.prompt)), '_blank', 'noopener'); },
    analyse: function () {
      var t = $('#tText').innerText.trim(), b = $('#tErr');
      b.hidden = true;
      if (!draft.prompt.trim() || t.length < 40) { b.textContent = !draft.prompt.trim() ? 'Add the prompt you used.' : 'Paste the full answer first. It needs at least a sentence or two.'; b.hidden = false; return; }
      var a = V.analyse({ text: t, links: pastedLinks, brand: R.brand, host: host(), competitors: R.input.competitors.map(function (c) { return { name: c.brand, host: c.host }; }), platform: draft.platform, prompt: draft.prompt.trim(), country: R.input.country });
      saveAnswer(a);
      toast(a.brands[0].mentions ? 'You were mentioned in this answer.' : 'You were not mentioned in this answer.');
    },
    none: function () {
      if (!draft.prompt.trim()) return toast('Add the prompt you used.');
      saveAnswer({ id: Date.now().toString(36), date: new Date().toISOString(), platform: draft.platform, prompt: draft.prompt.trim(), country: R.input.country, shown: false, brandPrompt: V.namesBrand(draft.prompt, R.brand), brands: brandNames().map(function (n) { return { brand: n, mentions: 0, at: -1, cited: [] }; }), urls: [], sentiment: null });
    },
    pick: function () { $('#files').click(); },
    cleardata: function () { G = null; draw(); }
  };
  var rep = $('#report');
  rep.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    var d = b.dataset;
    if (d.tab) go(d.tab);
    else if (d.go) go(d.go);
    else if (d.do) DO[d.do]();
    else if (d.type) { pFilter = d.type; draw(); }
    else if (d.test) { draft.prompt = d.test; draw(); go('answers'); }
    else if (d.plat) { draft.platform = d.plat; var keep = $('#tText').innerHTML; draw(); $('#tText').innerHTML = keep; }
    else if (d.days) { range = { days: Number(d.days) }; draw(); }
    else if (d.del) { A = A.filter(function (a) { return a.id !== d.del; }); S.store.set(key('answers'), A); draw(); }
  });
  rep.addEventListener('keydown', function (ev) {
    if (!ev.target.dataset || !ev.target.dataset.tab || !/^Arrow(Left|Right)$/.test(ev.key)) return;
    var i = TABS.findIndex(function (t) { return t[0] === tab; }) + (ev.key === 'ArrowRight' ? 1 : -1);
    go(TABS[(i + TABS.length) % TABS.length][0]); $('#tab-' + tab).focus(); ev.preventDefault();
  });
  rep.addEventListener('input', function (ev) { if (ev.target.id === 'tPrompt') draft.prompt = ev.target.value; });
  rep.addEventListener('change', function (ev) {
    if (ev.target.id === 'files') loadFiles(ev.target.files);
    if (ev.target.id === 'dFrom' || ev.target.id === 'dTo') { range = { from: $('#dFrom').value, to: $('#dTo').value }; draw(); }
  });
  /* Paste as plain text, but keep the link targets: they are the citations. */
  rep.addEventListener('paste', function (ev) {
    if (!ev.target.closest || !ev.target.closest('#tText')) return;
    ev.preventDefault();
    var h = ev.clipboardData.getData('text/html'), t = ev.clipboardData.getData('text/plain');
    if (h) $$('a[href]', new DOMParser().parseFromString(h, 'text/html')).forEach(function (a) { if (/^https?:/i.test(a.getAttribute('href'))) pastedLinks.push(a.getAttribute('href')); });
    document.execCommand('insertText', false, t);
  });
  ['dragover', 'dragleave', 'drop'].forEach(function (n) {
    rep.addEventListener(n, function (ev) {
      var d = ev.target.closest && ev.target.closest('#drop'); if (!d) return;
      ev.preventDefault(); d.classList.toggle('on', n === 'dragover');
      if (n === 'drop') loadFiles(ev.dataTransfer.files);
    });
  });

  /* ---------- Returning visitors ---------- */
  var last = S.store.get('aiv.last', null);
  if (last && last.input && last.input.url) {
    var sv = $('#saved');
    sv.hidden = false;
    sv.innerHTML = 'Last check: ' + e(V.host(last.input.url)) + ' on ' + e(new Date(last.date).toLocaleDateString()) + '. <button class="linkbtn" type="button">Check it again</button>';
    $('button', sv).addEventListener('click', function () {
      var n = last.input;
      $('#fUrl').value = n.url; $('#fBrand').value = n.brand; $('#fKw').value = n.keywords.join(', '); $('#fCountry').value = n.country; $('#fInd').value = n.industry;
      $('#fComp').value = n.competitors.map(function (c) { return c.url ? c.brand + ', ' + c.url : c.brand; }).join('\n');
      $('#check').requestSubmit();
    });
  }

  // Opened from the homepage form (/ai-visibility-checker/?url=...): fill in the address and start the check.
  var startUrl = (new URLSearchParams(location.search).get('url') || '').trim().slice(0, 2000);
  if (startUrl) {
    history.replaceState(null, '', location.pathname + location.hash);
    $('#fUrl').value = startUrl;
    window.addEventListener('load', function () { $('#check').requestSubmit(); });
  }

  /* ---------- Lead form ---------- */
  var lead = $('#lead'), ts = { id: null, token: '', failed: false };
  function loadTs() {
    if ($('#cf-ts')) return;
    var s = document.createElement('script');
    s.id = 'cf-ts'; s.async = true; s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__aivTs';
    s.onerror = function () { ts.failed = true; };
    window.__aivTs = function () {
      ts.id = window.turnstile.render('#ts', { sitekey: TURNSTILE_KEY, theme: 'light', size: 'flexible', appearance: 'interaction-only', retry: 'auto', 'refresh-expired': 'auto', callback: function (t) { ts.token = t; ts.failed = false; }, 'expired-callback': function () { ts.token = ''; }, 'error-callback': function () { ts.token = ''; ts.failed = true; } });
    };
    document.head.appendChild(s);
  }
  lead.addEventListener('focusin', loadTs);
  lead.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    var f = new FormData(lead), err = $('.err', lead), btn = $('button', lead);
    var name = S.clean(f.get('name')), email = S.clean(f.get('email'));
    err.hidden = true;
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = 'Add your name and a valid email address.'; err.hidden = false; return; }
    btn.disabled = true; btn.textContent = 'Sending...';
    loadTs();
    var end = Date.now() + 6000;
    while (!ts.token && !ts.failed && Date.now() < end) await new Promise(function (r) { setTimeout(r, 200); });
    var details = 'Request from the AI Visibility Checker.\nWebsite: ' + S.clean(f.get('company'));
    if (R && f.get('attach')) details += '\n\nReport for ' + R.host + ' (' + R.brand + ')\nReadiness: ' + R.scores.overall + '\n' + Object.keys(NAMES).map(function (k) { return NAMES[k] + ': ' + R.scores[k]; }).join('\n') + '\nKeywords: ' + (R.input.keywords.join(', ') || 'none') + '\n\nTop fixes:\n' + R.actions.slice(0, 5).map(function (a) { return '- ' + a.title; }).join('\n');
    try {
      var r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name, email: email, company: S.clean(f.get('company')), service: 'AI visibility review', kind: 'review', country: R ? R.input.country : '', details: details, page: location.pathname, website: f.get('website'), turnstileToken: ts.token, turnstileFailed: !ts.token }) });
      var j = await r.json().catch(function () { return {}; });
      if (!r.ok || !j.ok) throw new Error(j.error);
      track('generate_lead', { form: 'ai_visibility_checker' });
      lead.innerHTML = '<h3>Request received</h3><p style="color:var(--mut)">Thanks. We have emailed you a confirmation, and our team will reply within 24 hours.</p>';
    } catch (er) {
      err.innerHTML = 'Your request could not be sent. Please try again, or use our <a href="/contact/">contact page</a>.'; err.hidden = false;
      btn.disabled = false; btn.textContent = 'Request my free review'; ts.token = '';
      if (ts.id !== null && window.turnstile) window.turnstile.reset(ts.id);
    }
  });
})(window.SEO);
