import React, { useState, useEffect, useRef } from "react";
import { Bot, TrendingUp, Menu, X, Sun, Moon, ChevronDown, ChevronRight, ArrowRight, MessageCircle, ArrowUp, CheckCircle2, Send } from "lucide-react";
import { SERVICE_CATEGORIES } from "../data/services.js";
import { BOT_REPLIES, NAV_PAGES } from "../data/site.js";

export function Nav({ nav, page, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const megaTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const enter = () => { clearTimeout(megaTimer.current); setMegaOpen(true); };
  const leave = () => { megaTimer.current = setTimeout(() => setMegaOpen(false), 160); };
  const go = (p, param) => { nav(p, param); setMegaOpen(false); setMobileOpen(false); };

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <a className="logo" href="#home" onClick={(e) => { e.preventDefault(); go("home"); }}>
            <span className="logo-mark"><TrendingUp size={18} /></span>
            ASHTECH<span style={{ color: "var(--accent)" }}> Technologies</span>
          </a>

          <nav className="nav-links" style={{ position: "relative" }}>
            <button className={`nav-link ${page === "home" ? "active" : ""}`} onClick={() => go("home")}>Home</button>
            <div onMouseEnter={enter} onMouseLeave={leave} style={{ position: "static" }}>
              <button className={`nav-link ${page === "services" || page === "service" ? "active" : ""}`}
                onClick={() => go("services")} aria-expanded={megaOpen}>
                Services <ChevronDown size={15} style={{ transform: megaOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
              </button>
              {megaOpen && (
                <div className="mega" onMouseEnter={enter} onMouseLeave={leave}>
                  {SERVICE_CATEGORIES.map(cat => (
                    <div className="mega-col" key={cat.id}>
                      <h4><cat.icon size={14} /> {cat.label}</h4>
                      {cat.items.map(it => (
                        <button key={it.slug} className="mega-item" onClick={() => go("service", it.slug)}>{it.name}</button>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {NAV_PAGES.map(p => (
              <button key={p.id} className={`nav-link ${page === p.id ? "active" : ""}`} onClick={() => go(p.id)}>{p.label}</button>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="icon-btn" aria-label="Toggle dark mode"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button className="btn btn-primary btn-sm nav-cta" onClick={() => go("contact")}>
              Book Free Consultation
            </button>
            <button className="icon-btn nav-burger" aria-label="Menu"
              onClick={() => setMobileOpen(o => !o)}
              style={{ display: "grid" }}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="drawer">
          <div className="drawer-group">
            <button className="drawer-head" onClick={() => go("home")}>Home <ChevronRight size={17} /></button>
          </div>
          <div className="drawer-group">
            <button className="drawer-head" onClick={() => setOpenGroup(openGroup === "svc" ? null : "svc")}>
              Services <ChevronDown size={17} style={{ transform: openGroup === "svc" ? "rotate(180deg)" : "none" }} />
            </button>
            {openGroup === "svc" && (
              <div style={{ paddingBottom: 14 }}>
                {SERVICE_CATEGORIES.map(cat => (
                  <div key={cat.id} style={{ marginBottom: 12 }}>
                    <div className="mono" style={{ fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--accent)", margin: "8px 0" }}>{cat.label}</div>
                    {cat.items.map(it => (
                      <button key={it.slug} className="mega-item" onClick={() => go("service", it.slug)}>{it.name}</button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
          {NAV_PAGES.map(p => (
            <div className="drawer-group" key={p.id}>
              <button className="drawer-head" onClick={() => go(p.id)}>{p.label} <ChevronRight size={17} /></button>
            </div>
          ))}
          <button className="btn btn-primary" style={{ marginTop: 22, width: "100%", justifyContent: "center" }} onClick={() => go("contact")}>
            Book Free Consultation <ArrowRight size={16} />
          </button>
        </div>
      )}
    </>
  );
}

/* ============================ HERO (signature) ============================ */

export function Footer({ nav }) {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);
  const cols = [
    { h: "Services", links: SERVICE_CATEGORIES.map(c => ({ label: c.label, act: () => nav("service", c.items[0].slug) })) },
    { h: "Company", links: [["About", "about"], ["Portfolio", "portfolio"], ["Case Studies", "case-studies"], ["Industries", "industries"], ["Contact", "contact"]].map(([l, p]) => ({ label: l, act: () => nav(p) })) },
    { h: "Resources", links: [["Blog", "blog"], ["FAQ", "faq"], ["Free SEO Audit", "contact"], ["Get a Proposal", "contact"]].map(([l, p]) => ({ label: l, act: () => nav(p) })) },
  ];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <span className="logo" style={{ marginBottom: 14 }}>
              <span className="logo-mark"><TrendingUp size={18} /></span> ASHTECH<span style={{ color: "var(--accent)" }}> Technologies</span>
            </span>
            <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 12, maxWidth: 260 }}>
              A data-driven digital marketing and AI solutions agency helping ambitious brands rank higher, convert better, and scale faster.
            </p>
          </div>
          {cols.map(c => (
            <div key={c.h}>
              <h4>{c.h}</h4>
              {c.links.map(l => <button key={l.label} className="footer-link" onClick={l.act}>{l.label}</button>)}
            </div>
          ))}
          <div>
            <h4>Growth newsletter</h4>
            <p style={{ color: "var(--muted)", fontSize: 13.5, marginBottom: 12 }}>One actionable growth tactic every week. No fluff.</p>
            {subbed ? (
              <p style={{ color: "var(--accent)", fontSize: 14, fontWeight: 600, display: "flex", gap: 7, alignItems: "center" }}><CheckCircle2 size={16} /> You're subscribed</p>
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <input className="input" style={{ padding: "10px 13px", fontSize: 14 }} placeholder="Work email" value={email} onChange={e => setEmail(e.target.value)} />
                <button className="btn btn-primary btn-sm" onClick={() => /\S+@\S+\.\S+/.test(email) && setSubbed(true)} aria-label="Subscribe"><Send size={15} /></button>
              </div>
            )}
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--border)", marginTop: 44, paddingTop: 22, display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", color: "var(--faint)", fontSize: 13 }}>
          <span>© 2026 ASHTECH Technologies. All rights reserved.</span>
          <span className="mono" style={{ fontSize: 11.5 }}>Privacy · Terms · Sitemap</span>
        </div>
      </div>
    </footer>
  );
}

/* ============================ FLOATING WIDGETS + CHATBOT ============================ */

export function Chatbot({ open, setOpen, nav }) {
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hi! I'm Nova, the ASHTECH Technologies assistant. What can I help you with today?" }]);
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
          <div style={{ fontWeight: 700, fontFamily: "Sora", fontSize: 15 }}>ASHTECH Assistant</div>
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
      <button className="quote-tab" onClick={() => nav("contact")}>GET A QUOTE →</button>
      <Chatbot open={chatOpen} setOpen={setChatOpen} nav={nav} />
      <div className="floaters">
        {showTop && (
          <button className="fab fab-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={18} /></button>
        )}
        <button className="fab fab-wa" aria-label="WhatsApp us" title="WhatsApp us"><MessageCircle size={23} /></button>
        <button className="fab fab-bot" aria-label="Open chat assistant" onClick={() => setChatOpen(o => !o)}>{chatOpen ? <X size={22} /> : <Bot size={23} />}</button>
      </div>
      <div className="consult-bar">
        <span style={{ fontWeight: 700, fontFamily: "Sora", fontSize: 14 }}>Free growth consultation</span>
        <button className="btn btn-primary btn-sm" onClick={() => nav("contact")}>Book now <ArrowRight size={14} /></button>
      </div>
    </>
  );
}

/* ============================ PAGES ============================ */
