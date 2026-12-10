/* Cloudflare Pages Function: /api/ai — hosted AI for the SEO Audit Tool, used when the visitor has no local Ollama.
   Runs Meta Llama 3.1 8B on Cloudflare Workers AI through the `AI` binding
   (Pages → Settings → Bindings → Workers AI, variable name AI).
   GET  → { ok, model, label } so the tool can tell whether hosted AI is available.
   POST → { messages: [{role, content}] } → streamed text/event-stream from Workers AI.
   Abuse limits: own-site origin + tool header, small bodies, capped output, and a per-IP minute limit.
   On the Workers Free plan, usage past the daily free allowance fails instead of being billed. */

const MODEL = "@cf/meta/llama-3.1-8b-instruct";
const LABEL = "Llama 3.1 8B (Qulift cloud)";
const MAX_BODY = 24000, MAX_CHARS = 20000, MAX_MESSAGES = 6, MAX_TOKENS = 1024;
const PER_MINUTE = 6; // per IP, per Cloudflare location; the Cloudflare rate-limit rule backs this up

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
  return env.AI ? json({ ok: true, model: MODEL, label: LABEL }) : json({ ok: false, error: "not_configured" }, 503);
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

  try {
    const stream = await env.AI.run(MODEL, { messages, stream: true, max_tokens: MAX_TOKENS, temperature: 0.4 });
    return new Response(stream, { headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("workers ai failed", e.message);
    const quota = /limit|quota|neuron|429/i.test(e.message);
    return json({ ok: false, error: quota ? "daily_limit" : "ai_failed" }, quota ? 429 : 502);
  }
}

export const onRequest = () => json({ ok: false, error: "method_not_allowed" }, 405);
