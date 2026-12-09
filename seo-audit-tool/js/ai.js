/* AI Assistant: prompts built from the audit, sent to the local Ollama model. */
(function (S) {
  'use strict';

  var SYSTEM = 'You are a senior SEO consultant and copywriter at a digital agency. You give specific, practical advice for the exact page described, in clear British English that a small-business owner understands. ' +
    'Base everything on the audit data provided. Never invent facts about the business (prices, years, awards, locations) that are not in the data; when something is unknown, write a clearly marked placeholder like [your city]. ' +
    'Format answers in Markdown with short headings and bullet points. Be concise.';

  S.aiContext = function (report) {
    var c = report.ctx;
    var lines = [];
    lines.push('PAGE: ' + (c.urlForChecks || '(pasted HTML, URL unknown)'));
    lines.push('TITLE (' + c.title.length + ' chars): ' + (c.title || '(none)'));
    lines.push('META DESCRIPTION (' + c.desc.length + ' chars): ' + (c.desc || '(none)'));
    lines.push('FOCUS KEYWORD: ' + (c.focus.term || '(none)') + (c.focus.auto ? ' (auto-detected)' : ' (set by user)'));
    lines.push('LANGUAGE: ' + (c.lang || 'unknown') + ' | MAIN CONTENT WORDS: ' + c.wordCount);
    lines.push('HEADINGS:\n' + c.headings.slice(0, 30).map(function (h) { return '  '.repeat(h.level - 1) + 'H' + h.level + ': ' + h.text; }).join('\n'));
    lines.push('TOP WORDS: ' + c.kw.uni.slice(0, 10).map(function (k) { return k.term + ' (' + k.count + ')'; }).join(', '));
    lines.push('TOP PHRASES: ' + c.kw.bi.slice(0, 8).map(function (k) { return k.term + ' (' + k.count + ')'; }).join(', '));
    lines.push('SCHEMA TYPES: ' + (c.schemaTypes.join(', ') || 'none'));
    lines.push('OPEN GRAPH: title=' + (c.og['og:title'] || 'none') + ' | description=' + (c.og['og:description'] || 'none') + ' | image=' + (c.og['og:image'] ? 'set' : 'none'));
    lines.push('SCORES: overall ' + report.overall + '/100; ' + report.modules.filter(function (m) { return m.applicable !== false && m.score !== null; }).map(function (m) { return m.name + ' ' + m.score; }).join(', '));
    lines.push('TOP ISSUES:\n' + report.actions.slice(0, 14).map(function (a) { return '- [' + (a.check.status === 'crit' ? 'CRITICAL' : 'WARNING') + '] ' + a.module.name + ' / ' + a.check.title + ': ' + a.check.msg; }).join('\n'));
    var text = c.words.length > 1300 ? c.mainText.split(/\s+/).slice(0, 1300).join(' ') + ' …' : c.mainText;
    lines.push('MAIN CONTENT (truncated):\n"""\n' + text + '\n"""');
    return lines.join('\n');
  };

  S.AI_TASKS = [
    { id: 'summary', label: 'Executive summary', desc: 'Plain-English verdict and the 5 fixes that matter most.',
      prompt: 'Write an executive summary of this page\'s SEO health for the business owner: a 2-sentence verdict, then the 5 highest-impact fixes in priority order (what, why, and exactly how), then 3 quick wins that take under 15 minutes.' },
    { id: 'meta', label: 'Rewrite title & meta', desc: '3 title tags and 3 meta descriptions with character counts.',
      prompt: 'Write 3 alternative title tags (30–60 characters, focus keyword near the start, brand at the end if known) and 3 meta descriptions (120–155 characters, benefit + call to action). Show the character count after each in brackets. Then suggest an improved H1.' },
    { id: 'content', label: 'Content improvement plan', desc: 'Gaps, new sections and an improved outline.',
      prompt: 'Act as a content strategist. Identify what searchers for the focus keyword expect that this page does not cover, propose an improved H1/H2/H3 outline with a one-line brief for each section, and give a target word count. Then rewrite the opening paragraph as a 40–60-word answer-first summary.' },
    { id: 'keywords', label: 'Keyword ideas & clusters', desc: 'Long-tail keywords, questions and search intent.',
      prompt: 'Suggest keywords for this page: 1 primary keyword, 8 secondary/long-tail keywords, and 8 questions people ask, grouped into clusters with the search intent (informational, commercial, transactional, local) for each. Mark which ones should be covered on this page and which deserve their own page. Do not invent search volumes.' },
    { id: 'aivis', label: 'AI visibility (GEO) plan', desc: 'How to get cited by ChatGPT, Perplexity, Gemini and AI Overviews.',
      prompt: 'Give a Generative Engine Optimisation (GEO) plan so ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews are more likely to cite or recommend this business. Cover: answer-first passages to add (write 2 examples), entity/brand signals, schema, facts and citations, crawler access, and off-site mentions to pursue. Prioritise by impact.' },
    { id: 'faq', label: 'FAQ + FAQPage schema', desc: '6 real customer questions with answers and JSON-LD.',
      prompt: 'Write 6 FAQs a real customer would ask about this page\'s topic, each with a direct 2–3 sentence answer based only on the page content (use placeholders for unknown facts). Then output valid FAQPage JSON-LD for them in a ```json code block.' },
    { id: 'schema', label: 'Generate JSON-LD schema', desc: 'Organization / LocalBusiness / page schema ready to paste.',
      prompt: 'Generate the most appropriate schema.org JSON-LD for this page (for example Organization or the most specific LocalBusiness subtype, plus WebPage/Service/Article and BreadcrumbList as relevant) using only facts in the data and [placeholders] for anything unknown. Output one ```json code block containing a single @graph, then list which placeholders must be filled in.' },
    { id: 'social', label: 'Social tags & post copy', desc: 'OG/Twitter tags plus ready-to-post captions.',
      prompt: 'Write improved Open Graph and Twitter card tags for this page as ready-to-paste HTML in a ```html code block (og:title, og:description, og:type, og:url placeholder, og:image placeholder with width/height/alt, twitter:card, twitter:title, twitter:description). Then write one short post each for LinkedIn, Facebook and X promoting the page.' }
  ];

  /* Small models cannot count characters. For title/meta suggestions, replace the model's count on each line
     with the real length of the suggestion, and say whether it fits Google's range. */
  var RANGES = { title: [30, 60], desc: [120, 155] };
  S.fixCharCounts = function (text) {
    var section = '';
    return String(text || '').split('\n').map(function (line) {
      var head = line.replace(/[#*_:]/g, ' ').toLowerCase();
      if (/^\s*#|^\s*\*\*[^*]+\*\*:?\s*$|:\s*$/.test(line) && !/\[\d|\(\d/.test(line)) {
        section = /description|meta desc/.test(head) ? 'desc' : /title/.test(head) ? 'title' : (/\bh1\b|heading/.test(head) ? '' : section);
        return line;
      }
      var m = line.match(/^(\s*(?:\d+[.)]|[-*•])?\s*)(.+?)\s*[\[(]\s*(\d{1,3})(?:\s*(?:chars?|characters))?\s*[\])]\s*\.?\s*$/i);
      if (!m) return line;
      var body = m[2].replace(/^\*\*|\*\*$/g, '').replace(/^\*|\*$/g, '').trim();
      var plain = body.replace(/^["“'‘]+|["”'’]+$/g, '').trim();
      var len = Array.from(plain).length, r = RANGES[section], note = '';
      if (r) note = len < r[0] ? ', too short' : len > r[1] ? ', too long' : ', good length';
      return m[1] + body + ' (' + len + ' characters' + note + ')';
    }).join('\n');
  };

  S.aiMessages = function (report, taskPrompt) {
    return [
      { role: 'system', content: SYSTEM },
      { role: 'user', content: 'AUDIT DATA\n==========\n' + S.aiContext(report) + '\n\nTASK\n====\n' + taskPrompt }
    ];
  };
})(window.SEO);
