/* Cloudflare Pages Function: /api/ai — hosted AI for the SEO Audit Tool, used when the visitor has no local Ollama.
   Runs Meta Llama (3.2 3B, with fallbacks) on Cloudflare Workers AI through the `AI` binding
   (Pages → Settings → Bindings → Workers AI, variable name AI).
   GET  → { ok, model, label } so the tool can tell whether hosted AI is available.
   POST → { messages: [{role, content}] } → streamed text/event-stream from Workers AI.
   Abuse limits: own-site origin + tool header, small bodies, capped output, and a per-IP minute limit.
   On the Workers Free plan, usage past the daily free allowance fails instead of being billed. */

// Tried in order: if Cloudflare retires a model (error 5028) or it is unavailable, the next one is used.
const MODELS = [
  ["@cf/meta/llama-3.2-3b-instruct", "Llama 3.2 3B (Qulift cloud)"],
  ["@cf/meta/llama-3.1-8b-instruct-fp8", "Llama 3.1 8B (Qulift cloud)"],
  ["@cf/meta/llama-4-scout-17b-16e-instruct", "Llama 4 Scout (Qulift cloud)"],
];
const MAX_BODY = 24000, MAX_CHARS = 20000, MAX_MESSAGES = 6, MAX_TOKENS = 1024;
const PER_MINUTE = 6; // per IP, per Cloudflare location (best effort; the Free plan daily cap is the hard limit)

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
});

function allowedOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return false;
  try {
    const h = new URL(origin).hostname;
    return h === "qulift.com" || h === "www.qulift.com" || h.endsWith(".pages.dev") || h === "localhost" || h === "127.0.0.1";
  } catch { return false; }
}

const hits = new Map(); // best-effort, per isolate
function limited(ip) {
  const now = Date.now(), win = 60000;
  const list = (hits.get(ip) || []).filter(t => now - t < win);
  if (list.length >= PER_MINUTE) { hits.set(ip, list); return true; }
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

export function onRequestGet({ env }) {
  return env.AI ? json({ ok: true, model: MODELS[0][0], label: MODELS[0][1] }) : json({ ok: false, error: "not_configured" }, 503);
}

export async function onRequestPost({ request, env }) {
  if (!env.AI) return json({ ok: false, error: "not_configured" }, 503);
  if (!allowedOrigin(request) || request.headers.get("X-SEO-Tool") !== "1") return json({ ok: false, error: "forbidden" }, 403);
  if (Number(request.headers.get("Content-Length") || 0) > MAX_BODY) return json({ ok: false, error: "too_large" }, 413);
  if (limited(request.headers.get("CF-Connecting-IP") || "unknown")) return json({ ok: false, error: "rate_limited" }, 429);

  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: "bad_request" }, 400); }
  const msgs = Array.isArray(body.messages) ? body.messages : [];
  const messages = msgs.slice(0, MAX_MESSAGES)
    .filter(m => m && ["system", "user", "assistant"].includes(m.role) && typeof m.content === "string")
    .map(m => ({ role: m.role, content: m.content }));
  const chars = messages.reduce((n, m) => n + m.content.length, 0);
  if (!messages.length || chars > MAX_CHARS) return json({ ok: false, error: "bad_request" }, 400);

  let last = "";
  for (const [model, label] of MODELS) {
    try {
      const stream = await env.AI.run(model, { messages, stream: true, max_tokens: MAX_TOKENS, temperature: 0.4 });
      return new Response(stream, { headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store", "X-AI-Model": label } });
    } catch (e) {
      last = String(e && e.message || e);
      console.error("workers ai failed", model, last);
      if (/neuron|daily|allocation|quota|rate limit|429/i.test(last)) return json({ ok: false, error: "daily_limit" }, 429);
      if (!/5028|deprecat|not found|no such model|5007|unknown model/i.test(last)) break; // a real error: don't burn more quota
    }
  }
  // 500, not 502: Cloudflare replaces 502 bodies with its own error page.
  return json({ ok: false, error: "ai_failed" }, 500);
}

export const onRequest = () => json({ ok: false, error: "method_not_allowed" }, 405);
