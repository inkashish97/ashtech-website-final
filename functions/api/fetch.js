/* Cloudflare Pages Function: GET /api/fetch?url=https://example.com/page
   Server-side page fetch for the SEO Audit Tool (/seo-audit-tool/), the hosted twin of seo-audit-tool/server.py.
   Returns JSON only (never the raw page), so it cannot be used to serve other sites' content from this domain.
   Limits: same-origin requests from the tool only, http(s) on standard ports, public hostnames, 5 redirects,
   15 s timeout, 5 MB per response. */

const MAX_BYTES = 5 * 1024 * 1024;
const TIMEOUT_MS = 15000;
const MAX_REDIRECTS = 5;
const USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 ASHTECH-SEO-Audit/1.0";
const PASS_HEADERS = ["content-type", "x-robots-tag", "content-encoding", "strict-transport-security", "cache-control", "server", "last-modified", "content-length", "link", "vary"];

class FetchError extends Error {
  constructor(message, blocked = false) { super(message); this.blocked = blocked; }
}

function json(status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

/* Requests must come from the tool itself: custom header plus same-origin fetch metadata (or a matching Origin). */
export function allowed(request) {
  if (request.headers.get("X-SEO-Tool") !== "1") return false;
  const site = request.headers.get("Sec-Fetch-Site");
  if (site) return site === "same-origin";
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}

function isPrivateHost(host) {
  const h = host.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal") || !h.includes(".") && !h.includes(":")) return true;
  const v4 = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (v4) {
    const [a, b] = [Number(v4[1]), Number(v4[2])];
    return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 198 && (b === 18 || b === 19));
  }
  if (h.includes(":")) return true; // IPv6 literals: not needed for public websites
  return false;
}

export function checkUrl(raw) {
  let u;
  try { u = new URL(raw); } catch { throw new FetchError("not a valid URL", true); }
  if (u.protocol !== "http:" && u.protocol !== "https:") throw new FetchError("only http and https addresses can be fetched", true);
  if (u.username || u.password) throw new FetchError("addresses with a username or password are not allowed", true);
  if (u.port && !["80", "443", "8080", "8443"].includes(u.port)) throw new FetchError("only standard web ports are allowed", true);
  if (isPrivateHost(u.hostname)) throw new FetchError("private, local and internal network addresses cannot be audited from the website", true);
  return u;
}

function charsetOf(contentType, bytes) {
  const m = /charset=["']?([\w-]+)/i.exec(contentType || "");
  if (m) return m[1].toLowerCase();
  const head = new TextDecoder("latin1").decode(bytes.slice(0, 4096));
  const meta = /<meta[^>]+charset=["']?([\w-]+)/i.exec(head);
  return meta ? meta[1].toLowerCase() : "utf-8";
}

function decode(bytes, contentType) {
  const cs = charsetOf(contentType, bytes);
  try { return { text: new TextDecoder(cs).decode(bytes), encoding: cs }; }
  catch { return { text: new TextDecoder("utf-8").decode(bytes), encoding: "utf-8" }; }
}

async function readCapped(res) {
  const reader = res.body ? res.body.getReader() : null;
  if (!reader) return { bytes: new Uint8Array(0), truncated: false };
  const chunks = [];
  let size = 0, truncated = false;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > MAX_BYTES) { chunks.push(value.slice(0, MAX_BYTES - size)); size = MAX_BYTES; truncated = true; await reader.cancel(); break; }
    chunks.push(value); size += value.length;
  }
  const out = new Uint8Array(size);
  let off = 0;
  for (const c of chunks) { out.set(c, off); off += c.length; }
  return { bytes: out, truncated };
}

export async function fetchPage(target, fetchImpl = fetch) {
  let url = checkUrl(String(target || "").trim()).href;
  const redirects = [];
  const started = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const t0 = Date.now();
      let res;
      try {
        res = await fetchImpl(url, {
          method: "GET",
          redirect: "manual",
          signal: ctrl.signal,
          headers: {
            "User-Agent": USER_AGENT,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.5",
            "Accept-Language": "en-GB,en;q=0.9",
          },
        });
      } catch (e) {
        throw new FetchError(e.name === "AbortError" ? "the site took longer than 15 seconds to respond" : "could not connect to the site (" + (e.message || "network error") + ")");
      }
      const timeMs = Date.now() - t0;
      const loc = res.headers.get("location");
      if (res.status >= 300 && res.status < 400 && loc) {
        if (res.body) await res.body.cancel();
        const next = new URL(loc, url).href;
        redirects.push({ from: url, to: next, status: res.status });
        if (hop === MAX_REDIRECTS) throw new FetchError("too many redirects (more than " + MAX_REDIRECTS + ")");
        url = checkUrl(next).href;
        continue;
      }
      const { bytes, truncated } = await readCapped(res);
      const ct = res.headers.get("content-type") || "";
      const { text, encoding } = decode(bytes, ct);
      const headers = {};
      PASS_HEADERS.forEach(h => { const v = res.headers.get(h); if (v) headers[h] = v; });
      return { ok: true, status: res.status, finalUrl: url, redirects, timeMs, totalMs: Date.now() - started, headers, encoding, bytes: bytes.length, truncated, text };
    }
    throw new FetchError("too many redirects");
  } finally {
    clearTimeout(timer);
  }
}

export async function onRequestGet({ request }) {
  if (!allowed(request)) return json(403, { ok: false, error: "forbidden" });
  const target = new URL(request.url).searchParams.get("url") || "";
  try {
    return json(200, await fetchPage(target));
  } catch (e) {
    return json(200, { ok: false, error: e.message || "fetch failed", blocked: !!e.blocked });
  }
}
