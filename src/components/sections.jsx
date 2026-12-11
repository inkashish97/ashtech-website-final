import React, { useState, useEffect, useRef } from "react";
import { lk } from "../router.js";
import { MapPin, Mail, ArrowRight, ArrowUpRight, Phone, Star, Plus, Minus, CheckCircle2, Send } from "lucide-react";
import { Reveal, SectionHead, SocialLinks } from "./ui.jsx";

import { Rich } from "./article.jsx";
import { REVIEWS } from "../data/clients.js";
import { SERVICE_CATEGORIES } from "../data/services.js";
import { BUDGETS, COUNTRIES, TURNSTILE_SITE_KEY, HOME_FAQS } from "../data/site.js";

export function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % REVIEWS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const t = REVIEWS[idx];
  return (
    <section className="section band">
      <div className="wrap reviews">
        <div>
          <SectionHead eyebrow="Reviews" title="What clients say about Qulift" />
          <div className="rating">
            <b>5.0</b>
            <span className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={17} fill="currentColor" />)}</span>
            <span>on Google</span>
          </div>
          <a className="svc-link" href="https://share.google/unekhdzzbDgMLVeIS" target="_blank" rel="noopener noreferrer">See all reviews on Google <ArrowUpRight size={15} /></a>
        </div>
        <div>
          <figure className="review" key={idx}>
            <blockquote>"{t.text}"</blockquote>
            <figcaption><b>{t.name}</b> {t.role}, Google review</figcaption>
          </figure>
          <div className="dots">
            {REVIEWS.map((_, i) => (
              <button key={i} className={`dot ${i === idx ? "on" : ""}`} onClick={() => setIdx(i)} aria-label={`Review ${i + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ faqs = HOME_FAQS, title = "Frequently asked questions", lead, showMore, nav }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section">
      <div className="wrap faq">
        <div className="faq-head">
          <SectionHead eyebrow="FAQs" title={title} lead={lead} />
          {showMore && nav && <a className="btn btn-ghost" {...lk(nav, "faq")}>Show more FAQs <ArrowRight size={16} /></a>}
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {f.q} {open === i ? <Minus size={18} style={{ flexShrink: 0, color: "var(--primary)" }} /> : <Plus size={18} style={{ flexShrink: 0, color: "var(--faint)" }} />}
              </button>
              <div className={`faq-a ${open === i ? "open" : ""}`}><p><Rich t={f.a} nav={nav} /></p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBanner({ nav }) {
  return (
    <section className="section-tight">
      <div className="wrap">
        <Reveal>
          <div className="cta">
            <h2>Ready to turn your website into your best salesperson?</h2>
            <p>Get a free growth audit — we'll show you exactly where your traffic, leads, and revenue are leaking, and how to fix it.</p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
              <a className="btn btn-primary" {...lk(nav, "contact")}>Get Free Proposal <ArrowRight size={16} /></a>
              <a className="btn btn-ghost" {...lk(nav, "contact")}>Book Strategy Call <Phone size={15} /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================ CONTACT FORM ============================ */

/* Cloudflare Turnstile: loads the widget script once, only on pages that show the form.
   "interaction-only" keeps it invisible unless Cloudflare needs the visitor to click. If verification keeps
   failing (some extensions and privacy settings cause error 300xxx), `failed` lets the enquiry go through anyway
   so a real lead is never blocked; the server marks those leads as unverified. */
function useTurnstile(ref) {
  const [token, setToken] = useState("");
  const [failed, setFailed] = useState(false);
  const tokenRef = useRef("");
  const widget = useRef(null);
  const keep = (t) => { tokenRef.current = t || ""; setToken(t || ""); if (t) setFailed(false); };
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !ref.current) return;
    let cancelled = false;
    const render = () => {
      if (cancelled || !ref.current || widget.current != null) return;
      const theme = ref.current.closest("[data-theme]")?.getAttribute("data-theme") === "dark" ? "dark" : "light";
      widget.current = window.turnstile.render(ref.current, {
        sitekey: TURNSTILE_SITE_KEY, theme, size: "flexible", appearance: "interaction-only",
        retry: "auto", "retry-interval": 3000, "refresh-expired": "auto",
        callback: keep, "expired-callback": () => keep(""),
        "error-callback": () => { keep(""); setFailed(true); },
        "unsupported-callback": () => setFailed(true),
      });
    };
    if (window.turnstile) render();
    else {
      window.__tsQueue = window.__tsQueue || [];
      window.__tsQueue.push(render);
      if (!document.getElementById("cf-turnstile-js")) {
        window.__tsLoaded = () => (window.__tsQueue || []).splice(0).forEach(fn => fn());
        const sc = document.createElement("script");
        sc.id = "cf-turnstile-js"; sc.async = true; sc.defer = true;
        sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__tsLoaded";
        sc.onerror = () => setFailed(true);
        document.head.appendChild(sc);
      }
    }
    return () => { cancelled = true; if (widget.current != null && window.turnstile) { window.turnstile.remove(widget.current); widget.current = null; } };
  }, [ref]);
  const reset = () => { keep(""); if (widget.current != null && window.turnstile) window.turnstile.reset(widget.current); };
  // Wait briefly for a token that is still being issued; resolves "" if none arrives.
  const waitForToken = async (ms = 6000) => {
    const end = Date.now() + ms;
    while (!tokenRef.current && Date.now() < end) await new Promise(r => setTimeout(r, 250));
    return tokenRef.current;
  };
  return { token, failed, reset, waitForToken };
}

const SEND_ERRORS = {
  captcha: "The security check didn't pass. Please tick the box above if shown, then send again.",
  invalid: "Add your name, a valid email, and the service you need — then send again.",
};

export function ContactForm({ compact }) {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", country: "", service: "", budget: "", details: "", website: "" });
  const [sent, setSent] = useState(null); // "proposal" | "call"
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const tsRef = useRef(null);
  const ts = useTurnstile(tsRef);
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (kind) => {
    const errs = {};
    if (!form.name.trim()) errs.name = true;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = true;
    if (!form.service) errs.service = true;
    setErrors(errs); setSendError("");
    if (Object.keys(errs).length || sending) return;
    setSending(true);
    try {
      const turnstileToken = TURNSTILE_SITE_KEY ? (ts.token || await ts.waitForToken(ts.failed ? 0 : 6000)) : "";
      const r = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, kind, page: location.pathname, turnstileToken, turnstileFailed: !!TURNSTILE_SITE_KEY && !turnstileToken }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || "send_failed");
      setSent(kind);
      (window.dataLayer = window.dataLayer || []).push({ event: "generate_lead", form_kind: kind, service: form.service });
    } catch (e) {
      setSendError(SEND_ERRORS[e.message] || "Sorry, your enquiry couldn't be sent. Please try again in a minute, or message us on LinkedIn.");
      ts.reset();
    } finally { setSending(false); }
  };

  if (sent) {
    return (
      <div className="card" style={{ padding: 44, textAlign: "center" }}>
        <span style={{ width: 62, height: 62, borderRadius: "50%", background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", margin: "0 auto 18px" }}>
          <CheckCircle2 size={30} />
        </span>
        <h3 style={{ fontSize: 22, marginBottom: 8 }}>{sent === "call" ? "Strategy call requested" : "Proposal request received"}</h3>
        <p style={{ color: "var(--muted)", maxWidth: 420, margin: "0 auto" }}>
          Thanks, {form.name.split(" ")[0]}. We've emailed a confirmation to {form.email}, and our team will contact you within 24 hours
          {sent === "call" ? " to schedule your call." : " to discuss your proposal."}
        </p>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: compact ? 26 : 34, position: "relative" }}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="cf-1">Name *</label>
          <input id="cf-1" className="input" style={errors.name ? { borderColor: "#E5484D" } : {}} value={form.name} onChange={set("name")} placeholder="Your full name" />
        </div>
        <div className="field">
          <label htmlFor="cf-2">Company</label>
          <input id="cf-2" className="input" value={form.company} onChange={set("company")} placeholder="Company name" />
        </div>
        <div className="field">
          <label htmlFor="cf-3">Email *</label>
          <input id="cf-3" className="input" type="email" style={errors.email ? { borderColor: "#E5484D" } : {}} value={form.email} onChange={set("email")} placeholder="you@company.com" />
        </div>
        <div className="field">
          <label htmlFor="cf-4">Phone</label>
          <input id="cf-4" className="input" value={form.phone} onChange={set("phone")} placeholder="Phone with country code" />
        </div>
        <div className="field">
          <label htmlFor="cf-5">Country</label>
          <select id="cf-5" className="select" value={form.country} onChange={set("country")}>
            <option value="">Select country</option>
            {COUNTRIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-6">Service required *</label>
          <select id="cf-6" className="select" style={errors.service ? { borderColor: "#E5484D" } : {}} value={form.service} onChange={set("service")}>
            <option value="">Select a service</option>
            {SERVICE_CATEGORIES.map(cat => (
              <optgroup key={cat.id} label={cat.label}>
                {cat.items.map(it => <option key={it.slug}>{it.name}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="cf-7">Monthly marketing budget</label>
          <select id="cf-7" className="select" value={form.budget} onChange={set("budget")}>
            <option value="">Select a range</option>
            {BUDGETS.map(b => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="field" style={{ gridColumn: "1 / -1" }}>
          <label htmlFor="cf-8">Project details</label>
          <textarea id="cf-8" className="textarea" rows={3} value={form.details} onChange={set("details")} placeholder="Tell us about your goals, timeline, and current challenges…" />
        </div>
      </div>
      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label>
      </div>
      {TURNSTILE_SITE_KEY && <div ref={tsRef} style={{ marginTop: 14 }} />}
      {Object.keys(errors).length > 0 && (
        <p style={{ color: "#E5484D", fontSize: 13.5, marginTop: 12 }}>{SEND_ERRORS.invalid}</p>
      )}
      {sendError && <p role="alert" style={{ color: "#E5484D", fontSize: 13.5, marginTop: 12 }}>{sendError}</p>}
      <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
        <button className="btn btn-primary" disabled={sending} onClick={() => submit("proposal")}>{sending ? "Sending…" : <>Get Free Proposal <Send size={15} /></>}</button>
        <button className="btn btn-ghost" disabled={sending} onClick={() => submit("call")}>Book Strategy Call <Phone size={15} /></button>
      </div>
      <p style={{ fontSize: 12.5, color: "var(--faint)", marginTop: 14 }}>We reply within 24 hours. Your details are used only to answer your enquiry — see our <a href="/privacy-policy/" style={{ color: "inherit", textDecoration: "underline" }}>privacy policy</a>.</p>
    </div>
  );
}

const NEXT_STEPS = [
  ["We read your message", "A specialist looks at your website and your goals."],
  ["We reply within 24 hours", "By email or phone, whichever you prefer."],
  ["You get a clear proposal", "The channels we'd use, the timeline and the cost."],
];

export function ContactSection() {
  return (
    <section className="section band" id="contact-section">
      <div className="wrap">
        <div className="contact">
          <div className="contact-info">
            <h2>Tell us where you want to grow</h2>
            <p>Free proposal, no obligation.</p>
            <ol>
              {NEXT_STEPS.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><b>{t}</b><p>{d}</p></div></li>)}
            </ol>
            <div className="contact-foot">
              <a href="mailto:hello@qulift.com"><Mail size={17} aria-hidden="true" /> hello@qulift.com</a>
              <p><MapPin size={17} aria-hidden="true" /> USA, UK, Canada, Australia, Singapore, Finland and India</p>
              <SocialLinks />
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
