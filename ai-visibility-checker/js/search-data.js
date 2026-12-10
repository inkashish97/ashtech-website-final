/* Search Console and GA4 exports, read entirely in the browser (ZIP or CSV). Nothing is uploaded. */
(function (S) {
  'use strict';
  var V = window.AIV, MAX = 25 * 1024 * 1024;

  function parseCsv(text) {
    text = text.replace(/^﻿/, '');
    var firstLine = (text.split(/\r?\n/).filter(function (l) { return l.trim() && l[0] !== '#'; })[0]) || '';
    var sep = firstLine.indexOf('\t') >= 0 ? '\t' : firstLine.split(';').length > firstLine.split(',').length ? ';' : ',';
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
      else if (ch === '"') q = true;
      else if (ch === sep) { row.push(cell); cell = ''; }
      else if (ch === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
    if (cell || row.length) { row.push(cell.replace(/\r$/, '')); rows.push(row); }
    return rows;
  }
  function num(s) { var v = parseFloat(String(s == null ? '' : s).replace(/[%,\s]/g, '')); return isFinite(v) ? v : 0; }

  async function unzip(buf) {
    var d = new DataView(buf), n = buf.byteLength, end = -1;
    for (var i = n - 22; i >= Math.max(0, n - 65557); i--) if (d.getUint32(i, true) === 0x06054b50) { end = i; break; }
    if (end < 0) throw new Error('That file is not a readable ZIP.');
    if (typeof DecompressionStream === 'undefined') throw new Error('This browser cannot open ZIP files. Unzip it and choose the CSV files instead.');
    var files = [], at = d.getUint32(end + 16, true), cnt = d.getUint16(end + 10, true), td = new TextDecoder();
    for (var f = 0; f < cnt && f < 40; f++) {
      var method = d.getUint16(at + 10, true), size = d.getUint32(at + 20, true), real = d.getUint32(at + 24, true), nl = d.getUint16(at + 28, true), off = d.getUint32(at + 42, true);
      var name = td.decode(new Uint8Array(buf, at + 46, nl));
      at += 46 + nl + d.getUint16(at + 30, true) + d.getUint16(at + 32, true);
      if (!/\.csv$/i.test(name) || real > MAX) continue;
      var ds = off + 30 + d.getUint16(off + 26, true) + d.getUint16(off + 28, true), raw = new Uint8Array(buf, ds, size), text;
      if (method === 0) text = td.decode(raw);
      else if (method === 8) text = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
      else continue;
      files.push({ name: name, text: text });
    }
    return files;
  }

  var DIM = [['chart', /^date$/i], ['queries', /^(top )?quer(y|ies)$/i], ['pages', /^(top )?pages?$/i], ['countries', /^countr(y|ies)$/i], ['devices', /^devices?$/i]];
  function readOne(text, out) {
    var rows = parseCsv(text).filter(function (r) { return r.some(function (c) { return c.trim(); }) && !/^#/.test(r[0]); });
    if (rows.length < 2) return false;
    var head = rows[0].map(function (h) { return h.trim(); });
    var col = function (re) { for (var i = 0; i < head.length; i++) if (re.test(head[i])) return i; return -1; };
    var ck = col(/^clicks$/i), im = col(/^impressions$/i);
    if (ck >= 0 && im >= 0) {
      var dim = DIM.filter(function (d) { return d[1].test(head[0]); })[0];
      if (!dim) return false;
      var po = col(/position/i);
      out.gsc = out.gsc || {};
      out.gsc[dim[0]] = rows.slice(1).map(function (r) { return { key: r[0].trim(), clicks: num(r[ck]), impressions: num(r[im]), position: po >= 0 ? num(r[po]) : null }; }).filter(function (r) { return r.key; });
      return true;
    }
    var se = col(/^sessions$/i), us = col(/^(active|total) users$/i);
    if (se < 0 && us < 0) return false;
    out.ga = out.ga || [];
    out.ga.push({ dim: head[0], rows: rows.slice(1).filter(function (r) { return r[0].trim() && !/^(grand )?total$/i.test(r[0].trim()); }).map(function (r) { return { key: r[0].trim(), sessions: se >= 0 ? num(r[se]) : null, users: us >= 0 ? num(r[us]) : null }; }) });
    return true;
  }

  V.readSearchFiles = async function (files) {
    var out = {}, read = 0, skipped = [];
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (f.size > MAX) { skipped.push(f.name + ' (too large)'); continue; }
      var parts = /\.zip$/i.test(f.name) ? await unzip(await f.arrayBuffer()) : [{ name: f.name, text: await f.text() }];
      parts.forEach(function (p) { if (readOne(p.text, out)) read++; else if (!/filters\.csv$/i.test(p.name) && !/search appearance/i.test(p.name)) skipped.push(p.name); });
    }
    if (!read) throw new Error('No Search Console or Analytics tables were found. Use the English export in CSV format.');
    out.skipped = skipped;
    return out;
  };

  /* Totals for a date range, from the daily rows. Position is weighted by impressions. */
  V.gscTotals = function (gsc, range) {
    var rows = gsc.chart || [], daily = rows.length > 0;
    if (!daily) rows = gsc.devices || gsc.countries || gsc.pages || gsc.queries || [];
    if (daily) {
      rows = rows.slice().sort(function (a, b) { return a.key < b.key ? -1 : 1; });
      if (range.days) { var last = Date.parse(rows[rows.length - 1].key), from = new Date(last - (range.days - 1) * 86400000).toISOString().slice(0, 10); rows = rows.filter(function (r) { return r.key >= from; }); }
      else if (range.from || range.to) rows = rows.filter(function (r) { return (!range.from || r.key >= range.from) && (!range.to || r.key <= range.to); });
    }
    var t = { clicks: 0, impressions: 0, w: 0 };
    rows.forEach(function (r) { t.clicks += r.clicks; t.impressions += r.impressions; t.w += (r.position || 0) * r.impressions; });
    return { rows: daily ? rows : [], daily: daily, clicks: t.clicks, impressions: t.impressions, ctr: t.impressions ? t.clicks / t.impressions * 100 : null, position: t.impressions && t.w ? t.w / t.impressions : null };
  };
})(window.SEO);
