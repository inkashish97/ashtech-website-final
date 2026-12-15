import React, { useState, useEffect, useRef } from "react";
import { lk } from "../router.js";
import { Bot, Menu, X, Sun, Moon, ChevronDown, ChevronRight, ArrowRight, ArrowUp } from "lucide-react";
import { SERVICE_CATEGORIES } from "../data/services.js";
import { BOT_REPLIES, INDUSTRY_FOCUS, NAV_RESOURCES, NAV_SERVICES, NAV_TOOLS } from "../data/site.js";
import { SocialLinks } from "./ui.jsx";
import { openCookieSettings } from "./consent.jsx";
import { HolidayLights } from "./holiday.jsx";

/* Link props for a menu entry: a page id, or a plain URL. */
const pageTo = (go) => (id) => lk(go, id);
const urlTo = () => (href) => ({ href });

function Dropdown({ id, label, active, open, setOpen, panel = "", children }) {
  const timer = useRef(null);
  const isOpen = open === id;
  const show = () => { clearTimeout(timer.current); setOpen(id); };
  const hide = () => { timer.current = setTimeout(() => setOpen(o => (o === id ? null : o)), 140); };
  return (
    <div className={`nav-drop ${panel}`} onMouseEnter={show} onMouseLeave={hide}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) hide(); }}
      onKeyDown={e => { if (e.key === "Escape") setOpen(null); }}>
      <button type="button" className={`nav-link ${active ? "active" : ""}`} aria-expanded={isOpen} aria-controls={`menu-${id}`} onClick={show}>
        {label} <ChevronDown size={15} aria-hidden="true" className="nav-chev" />
      </button>
      <div id={`menu-${id}`} className={`nav-panel ${isOpen ? "open" : ""}`} onClick={() => setOpen(null)}>{children}</div>
    </div>
  );
}
const menuItems = (items, to) => items.map(([name, target, note]) => (
  <a key={name} className="nav-item" {...to(target)}><b>{name}</b><span>{note}</span></a>
));

export function Nav({ nav, page, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null);       // open desktop dropdown
  const [mobileOpen, setMobileOpen] = useState(false);
  const [group, setGroup] = useState(null);     // open group in the mobile menu
  const [drawerTop, setDrawerTop] = useState(78); // the menu opens under the header, wherever it sits
  useEffect(() => {
    if (!mobileOpen) return;
    const h = document.querySelector("header.nav");
    const place = () => h && setDrawerTop(Math.round(h.getBoundingClientRect().bottom));
    place(); window.addEventListener("scroll", place, { passive: true });
    return () => window.removeEventListener("scroll", place);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (p, param) => { nav(p, param); setOpen(null); setMobileOpen(false); };
  const drop = { open, setOpen };
  const inResources = ["blog", "post", "case-studies", "case-study", "portfolio", "faq"].includes(page);
  const mobileGroups = [
    ["Services", null],
    ["Tools", NAV_TOOLS, urlTo()],
    ["Resources", NAV_RESOURCES, pageTo(go)],
  ];
  const mobileGroup = ([label, items, to]) => (
    <div className="drawer-group" key={label}>
      <button className="drawer-head" aria-expanded={group === label} onClick={() => setGroup(group === label ? null : label)}>
        {label} <ChevronDown size={18} aria-hidden="true" style={{ transform: group === label ? "rotate(180deg)" : "none" }} />
      </button>
      {group === label && (
        <div className="drawer-items">
          {items ? items.map(([name, target]) => <a key={name} {...to(target)}>{name}</a>) : (
            <>
              {SERVICE_CATEGORIES.map(cat => (
                <React.Fragment key={cat.id}>
                  <p>{cat.label}</p>
                  {cat.items.map(it => <a key={it.slug} {...lk(go, "service", it.slug)}>{it.name}</a>)}
                </React.Fragment>
              ))}
              <a {...lk(go, "services")}>All services</a>
            </>
          )}
        </div>
      )}
    </div>
  );
  const mobileLink = (label, id) => (
    <div className="drawer-group" key={id}><a className="drawer-head" {...lk(go, id)}>{label} <ChevronRight size={18} aria-hidden="true" /></a></div>
  );

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <a className="logo site-logo" {...lk(go, "home")} aria-label="Qulift Technologies home">
            <img className="logo-light" src="/brand/qulift-logo.webp" alt="Qulift Technologies" width="172" height="46" fetchpriority="high" />
            <img className="logo-dark" src="/brand/qulift-logo-dark.webp" alt="" aria-hidden="true" width="172" height="46" />
          </a>

          <nav className="nav-links" aria-label="Main">
            <a className={`nav-link ${page === "home" ? "active" : ""}`} {...lk(go, "home")}>Home</a>
            <Dropdown id="services" label="Services" panel="has-mega" active={page === "services" || page === "service"} {...drop}>
              {SERVICE_CATEGORIES.map(cat => (
                <div className="mega-col" key={cat.id}>
                  <p><cat.icon size={16} aria-hidden="true" /> {cat.label}</p>
                  {cat.items.map(it => <a key={it.slug} {...lk(go, "service", it.slug)}>{it.name}</a>)}
                </div>
              ))}
              <a className="mega-all" {...lk(go, "services")}>See all services <ArrowRight size={15} aria-hidden="true" /></a>
            </Dropdown>
            <a className={`nav-link ${page === "industries" ? "active" : ""}`} {...lk(go, "industries")}>Industries</a>
            <Dropdown id="tools" label="Tools" {...drop}>{menuItems(NAV_TOOLS, urlTo())}</Dropdown>
            <Dropdown id="resources" label="Resources" active={inResources} {...drop}>{menuItems(NAV_RESOURCES, pageTo(go))}</Dropdown>
            <a className={`nav-link ${page === "about" ? "active" : ""}`} {...lk(go, "about")}>About</a>
            <a className={`nav-link ${page === "contact" ? "active" : ""}`} {...lk(go, "contact")}>Contact</a>
          </nav>

          <div className="nav-actions">
            <button className="icon-btn" aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <a className="btn btn-primary nav-cta" {...lk(go, "contact")}><span className="cta-long">Book Free Consultation</span><span className="cta-short">Contact us</span></a>
            <button className="icon-btn nav-burger" aria-label="Menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <HolidayLights />
      </header>

      {mobileOpen && (
        <div className="drawer" style={{ top: drawerTop }}>
          {mobileLink("Home", "home")}
          {mobileGroup(mobileGroups[0])}
          {mobileLink("Industries", "industries")}
          {mobileGroup(mobileGroups[1])}
          {mobileGroup(mobileGroups[2])}
          {mobileLink("About", "about")}
          {mobileLink("Contact", "contact")}
          <a className="btn btn-primary btn-lg" style={{ marginTop: 22, width: "100%", justifyContent: "center" }} {...lk(go, "contact")}>
            Book Free Consultation <ArrowRight size={16} />
          </a>
        </div>
      )}
    </>
  );
}

export function Footer({ nav }) {
  const cols = [
    ["Services", [...NAV_SERVICES.map(([label, slug]) => ({ label, ...lk(nav, "service", slug) })), { label: "All services", ...lk(nav, "services") }]],
    ["Free tools", NAV_TOOLS.map(([label, href]) => ({ label, href })), "Resources", NAV_RESOURCES.map(([label, p]) => ({ label, ...lk(nav, p) }))],
    ["Industries", INDUSTRY_FOCUS.map(x => ({ label: x.name, href: `/industries/#${x.id}` }))],
    ["Company", [{ label: "About Qulift", ...lk(nav, "about") }, { label: "Contact", ...lk(nav, "contact") }, { label: "Get a proposal", ...lk(nav, "contact") }, { label: "hello@qulift.com", href: "mailto:hello@qulift.com" }]],
  ];
  const list = (h, links) => (
    <div className="footer-col" key={h}>
      <p className="footer-h">{h}</p>
      <ul>{links.map(({ label, ...a }) => <li key={label}><a className="footer-link" {...a}>{label}</a></li>)}</ul>
    </div>
  );
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="logo site-logo footer-logo" {...lk(nav, "home")} aria-label="Qulift Technologies home">
              <img className="logo-light" src="/brand/qulift-logo-tagline.webp" alt="Qulift Technologies — Elevate What's Possible" width="200" height="64" loading="lazy" />
              <img className="logo-dark" src="/brand/qulift-logo-tagline-dark.webp" alt="" aria-hidden="true" width="200" height="64" loading="lazy" />
            </a>
            <p className="footer-about">
              Qulift Technologies helps ambitious businesses get found in search and AI answers, win customers through ads, and build websites that convert.
            </p>
            <SocialLinks className="footer-social" />
          </div>
          {cols.map(c => c.length === 2 ? list(c[0], c[1]) : <div key={c[0]} className="footer-stack">{list(c[0], c[1])}{list(c[2], c[3])}</div>)}
        </div>
        <div style={{ borderTop: "1px solid var(--border)", marginTop: 44, paddingTop: 22, display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", color: "var(--faint)", fontSize: 13 }}>
          <span>© 2026 Qulift Technologies. All rights reserved.</span>
          <span className="footer-legal">
            <a {...lk(nav, "privacy-policy")}>Privacy Policy</a>
            <a {...lk(nav, "terms")}>Terms</a>
            <a {...lk(nav, "cookie-policy")}>Cookie Policy</a>
            <button type="button" onClick={openCookieSettings}>Cookie settings</button>
            <a href="/sitemap.xml">Sitemap</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ============================ FLOATING WIDGETS + CHATBOT ============================ */

export function Chatbot({ open, setOpen, nav }) {
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hi! I'm Nova, the Qulift Technologies assistant. What can I help you with today?" }]);
  const bodyRef = useRef(null);
  useEffect(() => { bodyRef.current?.scrollTo({ top: 99999, behavior: "smooth" }); }, [msgs, open]);

  const pick = (q) => {
    setMsgs(m => [...m, { from: "user", text: q }]);
    setTimeout(() => {
      setMsgs(m => [...m, { from: "bot", text: BOT_REPLIES[q] }]);
      if (q === "Get a proposal") setTimeout(() => { nav("contact"); setOpen(false); }, 1400);
    }, 550);
  };

  if (!open) return null;
  return (
    <div className="chat-panel" role="dialog" aria-label="Chat assistant">
      <div className="chat-head">
        <span style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,.2)", display: "grid", placeItems: "center" }}><Bot size={19} /></span>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontFamily: "var(--font-head)", fontSize: 15 }}>Qulift Assistant</div>
          <div style={{ fontSize: 12, opacity: .85 }}>Typically replies instantly</div>
        </div>
        <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "#fff" }} aria-label="Close chat"><X size={19} /></button>
      </div>
      <div className="chat-body" ref={bodyRef}>
        {msgs.map((m, i) => <div key={i} className={`msg ${m.from === "bot" ? "msg-bot" : "msg-user"}`}>{m.text}</div>)}
        <div className="chip-row" style={{ marginTop: 6 }}>
          {Object.keys(BOT_REPLIES).map(q => <button key={q} className="chip" onClick={() => pick(q)}>{q}</button>)}
        </div>
      </div>
      <div className="mono" style={{ padding: "10px 16px", borderTop: "1px solid var(--border)", fontSize: 10.5, color: "var(--faint)", textAlign: "center" }}>
        UI DEMO · AI ENGINE CONNECTS IN PHASE 4
      </div>
    </div>
  );
}

export function Floaters({ nav }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <Chatbot open={chatOpen} setOpen={setChatOpen} nav={nav} />
      <div className="floaters">
        {showTop && (
          <button className="fab fab-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={18} /></button>
        )}
        {/* WhatsApp button returns once a real business number is set (the old one was a placeholder). */}
        <button className="fab fab-bot" aria-label="Open chat assistant" onClick={() => setChatOpen(o => !o)}>{chatOpen ? <X size={22} /> : <Bot size={23} />}</button>
      </div>
      <div className="consult-bar">
        <span style={{ fontWeight: 700, fontFamily: "var(--font-head)", fontSize: 14 }}>Free growth consultation</span>
        <a className="btn btn-primary btn-sm" {...lk(nav, "contact")}>Book now <ArrowRight size={14} /></a>
      </div>
    </>
  );
}

/* ============================ PAGES ============================ */
