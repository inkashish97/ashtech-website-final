import React, { useEffect, useState } from "react";

/* Cookie consent wired to Google Consent Mode v2. The defaults (denied in EU/EEA/UK/CH, granted
   elsewhere) are set inline in index.html before Google Tag Manager loads; this banner records the
   visitor's choice and sends a consent "update". */
const KEY = "qulift-consent";
const EVT = "qulift:cookie-settings";

export function readConsent() {
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}
function applyConsent(granted) {
  const v = granted ? "granted" : "denied";
  const state = { analytics_storage: v, ad_storage: v, ad_user_data: v, ad_personalization: v };
  try { localStorage.setItem(KEY, JSON.stringify({ analytics: granted, ads: granted, ts: new Date().toISOString() })); } catch {}
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") window.gtag("consent", "update", state);
  window.dataLayer.push({ event: "consent_update", consent_analytics: v, consent_ads: v });
}
export function openCookieSettings() { window.dispatchEvent(new Event(EVT)); }

export function CookieBanner({ nav }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(EVT, show);
    return () => window.removeEventListener(EVT, show);
  }, []);
  if (!open) return null;
  const choose = (g) => { applyConsent(g); setOpen(false); };
  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie preferences">
      <p>
        We use essential storage to run this site and, with your permission, analytics and advertising cookies to measure and improve it.{" "}
        <a href="/cookie-policy/" onClick={(e) => { if (nav) { e.preventDefault(); nav("cookie-policy"); } }}>Cookie Policy</a>
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-ghost" onClick={() => choose(false)}>Reject non-essential</button>
        <button type="button" className="btn btn-primary" onClick={() => choose(true)}>Accept all</button>
      </div>
    </div>
  );
}
