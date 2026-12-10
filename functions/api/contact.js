/* Cloudflare Pages Function: POST /api/contact — the website enquiry form.
   1. Checks the request (same site, honeypot empty, Turnstile passed, fields valid).
   2. Emails the lead to the team (LEAD_TO, default qulift1@gmail.com), reply-to = the client.
   3. Emails the client a confirmation that the team will contact them within 24 hours.
   Email is sent through Resend (https://resend.com) from hello@qulift.com.

   Settings (Cloudflare Pages → Settings → Variables and Secrets):
     RESEND_API_KEY        secret, required — from resend.com → API Keys
     TURNSTILE_SECRET_KEY  secret, recommended — from Cloudflare → Turnstile (spam protection)
     LEAD_TO               optional, comma-separated team addresses (default qulift1@gmail.com)
     MAIL_FROM             optional (default "Qulift Technologies <hello@qulift.com>") */

const DEFAULT_TO = "qulift1@gmail.com";
const DEFAULT_FROM = "Qulift Technologies <hello@qulift.com>";
const SITE = "https://qulift.com";
const FIELDS = { name: 120, company: 160, email: 200, phone: 40, country: 60, service: 120, budget: 60, details: 4000, kind: 20, page: 300 };

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
});
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const oneLine = (s) => String(s ?? "").replace(/[\r\n]+/g, " ").trim();

function allowedOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  try {
    const h = new URL(origin).hostname;
    return h === "qulift.com" || h === "www.qulift.com" || h.endsWith(".pages.dev") || h === "localhost" || h === "127.0.0.1";
  } catch { return false; }
}

// Leads sent when the visitor's browser could not complete Turnstile: allowed (a real lead is worth more than
// a little spam) but limited per IP and marked [unverified]. Best effort, per Cloudflare isolate.
const unverifiedHits = new Map();
function unverifiedLimited(ip, perHour = 3) {
  const now = Date.now(), list = (unverifiedHits.get(ip) || []).filter(t => now - t < 3600000);
  if (list.length >= perHour) { unverifiedHits.set(ip, list); return true; }
  list.push(now); unverifiedHits.set(ip, list);
  if (unverifiedHits.size > 5000) unverifiedHits.clear();
  return false;
}

async function turnstileOk(secret, token, ip) {
  if (!secret) return true; // not configured yet: rely on the honeypot only
  if (!token) return false;
  const body = new FormData();
  body.append("secret", secret); body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const d = await r.json().catch(() => ({}));
  return d.success === true;
}

async function sendEmail(key, msg) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(msg),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
}

function leadEmail(f, meta) {
  const rows = [
    ["Name", f.name], ["Email", f.email], ["Phone", f.phone], ["Company", f.company], ["Country", f.country],
    ["Service", f.service], ["Budget", f.budget], ["Request type", f.kind === "call" ? "Strategy call" : f.kind === "review" ? "Free AI visibility review" : "Free proposal"],
    ["Page", f.page], ["Spam check", meta.unverified ? "Not completed (visitor's browser could not run Cloudflare Turnstile)" : "Passed"], ["Visitor country (IP)", meta.ipCountry], ["Received", meta.when],
  ].filter(([, v]) => v);
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0A1030">
  <h2 style="margin:0 0 12px">New enquiry from ${esc(f.name)}</h2>
  <table cellpadding="8" style="border-collapse:collapse;border:1px solid #E3E8F4">
    ${rows.map(([k, v]) => `<tr><td style="background:#F6F8FD;font-weight:bold;border:1px solid #E3E8F4">${esc(k)}</td><td style="border:1px solid #E3E8F4">${esc(v)}</td></tr>`).join("")}
  </table>
  ${f.details ? `<h3 style="margin:18px 0 6px">Project details</h3><p style="white-space:pre-wrap;margin:0">${esc(f.details)}</p>` : ""}
  <p style="margin-top:18px;color:#535A78">Reply to this email to answer ${esc(f.name)} directly. They have been told we will contact them within 24 hours.</p>
</div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + (f.details ? `\n\nProject details:\n${f.details}` : "");
  return { html, text };
}

function clientEmail(f) {
  const first = oneLine(f.name).split(" ")[0] || "there";
  const what = f.kind === "call" ? "strategy call request" : f.kind === "review" ? "free AI visibility review request" : "proposal request";
  const service = f.kind === "review" ? "" : f.service; // the review name already says what was requested
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0A1030;max-width:560px">
  <p>Hi ${esc(first)},</p>
  <p>Thank you for contacting <strong>Qulift Technologies</strong>. We have received your ${what}${service ? ` for <strong>${esc(service)}</strong>` : ""}.</p>
  <p><strong>Our team will contact you within 24 hours</strong> to understand your goals and share the next steps.</p>
  <p>If you'd like to add anything in the meantime, simply reply to this email.</p>
  <p style="margin-top:24px">Best regards,<br>Team Qulift Technologies<br><a href="${SITE}" style="color:#2453F5">qulift.com</a></p>
  <hr style="border:none;border-top:1px solid #E3E8F4;margin:24px 0">
  <p style="font-size:12px;color:#8B90AC">You are receiving this because this email address was entered in the enquiry form on qulift.com. If this wasn't you, please ignore this message.</p>
</div>`;
  const text = `Hi ${first},\n\nThank you for contacting Qulift Technologies. We have received your ${what}${service ? ` for ${service}` : ""}.\n\nOur team will contact you within 24 hours to understand your goals and share the next steps.\n\nIf you'd like to add anything in the meantime, simply reply to this email.\n\nBest regards,\nTeam Qulift Technologies\n${SITE}`;
  return { html, text };
}

export async function onRequestPost({ request, env }) {
  if (!allowedOrigin(request)) return json({ ok: false, error: "forbidden" }, 403);
  if ((request.headers.get("Content-Type") || "").split(";")[0] !== "application/json") return json({ ok: false, error: "bad_request" }, 415);
  if (Number(request.headers.get("Content-Length") || 0) > 20000) return json({ ok: false, error: "too_large" }, 413);

  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: "bad_request" }, 400); }
  if (body.website) return json({ ok: true }); // honeypot filled in: a bot. Pretend success, send nothing.

  const f = {};
  for (const [k, max] of Object.entries(FIELDS)) f[k] = String(body[k] ?? "").trim().slice(0, max);
  for (const k of ["name", "company", "email", "phone", "country", "service", "budget", "kind", "page"]) f[k] = oneLine(f[k]);
  if (!f.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email) || !f.service) return json({ ok: false, error: "invalid" }, 422);

  const ip = request.headers.get("CF-Connecting-IP") || "";
  let unverified = false;
  if (env.TURNSTILE_SECRET_KEY && !body.turnstileToken && body.turnstileFailed === true) {
    if (unverifiedLimited(ip || "unknown")) return json({ ok: false, error: "captcha" }, 400);
    unverified = true;
  } else if (!(await turnstileOk(env.TURNSTILE_SECRET_KEY, body.turnstileToken, ip))) {
    return json({ ok: false, error: "captcha" }, 400);
  }
  if (!env.RESEND_API_KEY) return json({ ok: false, error: "not_configured" }, 503);

  const from = env.MAIL_FROM || DEFAULT_FROM;
  const to = (env.LEAD_TO || DEFAULT_TO).split(",").map(s => s.trim()).filter(Boolean);
  const meta = { ipCountry: request.cf?.country || "", when: new Date().toUTCString(), unverified };

  try {
    const lead = leadEmail(f, meta);
    await sendEmail(env.RESEND_API_KEY, {
      from, to, reply_to: f.email,
      subject: `${unverified ? "[unverified] " : ""}New lead: ${f.name}${f.company ? ` (${f.company})` : ""} — ${f.service}`,
      html: lead.html, text: lead.text,
    });
  } catch (e) {
    console.error("lead email failed", e.message);
    return json({ ok: false, error: "send_failed" }, 502);
  }

  // The lead is safe with the team; a failed confirmation should not show the visitor an error.
  try {
    const c = clientEmail(f);
    await sendEmail(env.RESEND_API_KEY, {
      from, to: [f.email], reply_to: to[0],
      subject: "We've received your enquiry — Qulift Technologies",
      html: c.html, text: c.text,
    });
  } catch (e) { console.error("confirmation email failed", e.message); }

  return json({ ok: true });
}

export const onRequest = () => json({ ok: false, error: "method_not_allowed" }, 405);
