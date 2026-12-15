import React, { useState, useEffect, useRef } from "react";
import { lk } from "../router.js";
import { X, ArrowRight, Gift } from "lucide-react";

/* Christmas & New Year season: offer banner, free-proposal pop-up, snow and lights.
   Everything here switches itself off after HOLIDAY_END (the visitor's local time). */
export const HOLIDAY_END = new Date("2027-01-08T00:00:00");
const POPUP_DELAY = 10000;
const POPUP_KEY = "qulift-holiday-popup";

export const holidayOn = () => Date.now() < HOLIDAY_END.getTime();

/* Built pages are made before the season ends; this hides the season's parts on a visitor's
   device once it is over, after hydration so the server and browser markup still match. */
function useSeason() {
  const [on, setOn] = useState(holidayOn());
  useEffect(() => { setOn(holidayOn()); }, []);
  return on;
}

export function HolidayBanner({ nav }) {
  const on = useSeason();
  if (!on) return null;
  return (
    <div className="promo-bar" role="region" aria-label="Holiday offer">
      <div className="wrap promo-inner">
        <span className="promo-tag">40% OFF</span>
        <p><b>Merry Christmas &amp; Happy New Year 2027!</b> <span className="promo-sub">40% off every service this festive season.</span></p>
        <a className="promo-link" {...lk(nav, "contact")}>Claim offer <ArrowRight size={14} aria-hidden="true" /></a>
      </div>
    </div>
  );
}

/* A row of small coloured bulbs hanging under the header. */
export function HolidayLights() {
  const on = useSeason();
  if (!on) return null;
  return <div className="holiday-lights" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <i key={i} />)}</div>;
}

export function ProposalPopup({ nav, page }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!holidayOn() || page === "contact") return;
    let seen = false;
    try { seen = !!sessionStorage.getItem(POPUP_KEY); } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), POPUP_DELAY);
    return () => clearTimeout(t);
  }, [page]);

  useEffect(() => {
    if (!open) return;
    try { sessionStorage.setItem(POPUP_KEY, "1"); } catch {}
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = e => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [open]);

  if (!open) return null;
  const go = (p) => { setOpen(false); nav(p); };
  return (
    <div className="popup-backdrop" onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title">
        <button ref={closeRef} className="popup-close" aria-label="Close" onClick={() => setOpen(false)}><X size={18} /></button>
        <div className="popup-icon" aria-hidden="true"><Gift size={26} /></div>
        <p className="popup-kicker">Christmas &amp; New Year offer</p>
        <h2 id="popup-title">Get a free proposal</h2>
        <p className="popup-text">Tell us about your business and goals. We'll send a free, no-obligation proposal, with <b>40% off every service</b> this festive season.</p>
        <a className="btn btn-primary popup-cta" {...lk(go, "contact")}>Get my free proposal <ArrowRight size={16} aria-hidden="true" /></a>
        <button className="popup-later" onClick={() => setOpen(false)}>Maybe later</button>
      </div>
    </div>
  );
}

/* Light snowfall on a canvas behind clicks. Starts after the page has loaded and gone idle,
   pauses in background tabs and is skipped for people who ask for reduced motion. */
export function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    if (!holidayOn() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current, ctx = cv.getContext("2d");
    let raf = 0, flakes = [], w = 0, h = 0, stopped = false, last = 0;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, w / 16));
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    };
    const make = (anywhere) => ({
      x: Math.random() * w, y: anywhere ? Math.random() * h : -10,
      r: 1 + Math.random() * 2.6, s: 0.35 + Math.random() * 0.9, d: Math.random() * Math.PI * 2,
      o: 0.45 + Math.random() * 0.5,
    });
    const tick = (t) => {
      if (stopped) return;
      const dt = Math.min(48, t - (last || t)) / 16.7; last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = cv.closest("[data-theme]")?.dataset.theme === "dark" ? "#ffffff" : "#9DB3DE";
      for (const f of flakes) {
        f.d += 0.012 * dt; f.y += f.s * dt; f.x += Math.sin(f.d) * 0.4 * dt;
        if (f.y > h + 6) Object.assign(f, make(false));
        ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      size();
      cv.classList.add("on"); raf = requestAnimationFrame(tick);
    };
    const onVis = () => {
      if (document.hidden) { cancelAnimationFrame(raf); last = 0; }
      else if (!stopped) raf = requestAnimationFrame(tick);
    };
    const begin = () => {
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
      setTimeout(() => idle(start), 1500);
    };
    if (document.readyState === "complete") begin(); else window.addEventListener("load", begin, { once: true });
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stopped = true; cancelAnimationFrame(raf);
      window.removeEventListener("load", begin); window.removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
