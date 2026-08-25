import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import logoCortoGrigio from "../assets/logo/annalytics-logo-corto-grigio.png";

const LINKS = [
  { label: "Servizi",    id: "servizi" },
  { label: "Progetti",   id: "progetti" },
  { label: "Processo",   id: "processo" },
  { label: "Fondatrice", id: "fondatrice" },
  { label: "Identità",   id: "identita" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Chiude il menu mobile se la finestra torna a dimensione desktop, e blocca lo scroll del body mentre è aperto
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  function handleLinkClick(id: string) {
    setMenuOpen(false);
    scrollTo(id);
  }

  return (
    <>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, display: "flex", justifyContent: "center", paddingTop: "1.25rem", padding: "1.25rem 1rem 0" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem", border: "1px solid var(--border-dark)", padding: "0.375rem 0.5rem", backdropFilter: "blur(20px)", background: scrolled ? "rgba(27,42,74,0.92)" : "rgba(27,42,74,0.75)", boxShadow: scrolled ? "0 4px 24px rgba(30,46,79,0.08)" : "none", transition: "all 0.3s" }}>
          <button onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ cursor: "none", padding: "0.375rem 0.75rem", background: "none", border: "none" }}>
            <img src={logoCortoGrigio} alt="Annalytics" style={{ height: 38, width: "auto", display: "block" }} />
          </button>

          <div style={{ width: 1, height: 16, background: "var(--border-dark)", margin: "0 0.25rem" }} />

          {/* Link centrali — visibili solo da lg in su */}
          <div className="hidden lg:flex" style={{ alignItems: "center", gap: "0.25rem" }}>
            {LINKS.map((l) => (
              <button key={l.id} onClick={() => scrollTo(l.id)} style={{ cursor: "none", background: "none", border: "none", padding: "0.5rem 1rem", fontFamily: "Outfit, sans-serif", fontSize: "0.875rem", fontWeight: 400, color: "var(--muted-light)", transition: "color 0.2s, background 0.2s", borderRadius: 0, whiteSpace: "nowrap" }} onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--silver)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-light)"; (e.currentTarget as HTMLButtonElement).style.background = "none"; }}>
                {l.label}
              </button>
            ))}
          </div>

          {/* Hamburger — visibile solo sotto lg */}
          <button
            className="flex lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={menuOpen}
            style={{ cursor: "none", background: "none", border: "none", padding: "0.5rem 0.75rem", alignItems: "center", justifyContent: "center" }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              {menuOpen ? (
                <>
                  <line x1="3" y1="3" x2="15" y2="15" stroke="var(--silver)" strokeWidth="1.5" />
                  <line x1="15" y1="3" x2="3" y2="15" stroke="var(--silver)" strokeWidth="1.5" />
                </>
              ) : (
                <>
                  <line x1="2" y1="5" x2="16" y2="5" stroke="var(--silver)" strokeWidth="1.5" />
                  <line x1="2" y1="9" x2="16" y2="9" stroke="var(--silver)" strokeWidth="1.5" />
                  <line x1="2" y1="13" x2="16" y2="13" stroke="var(--silver)" strokeWidth="1.5" />
                </>
              )}
            </svg>
          </button>

          <div style={{ width: 1, height: 16, background: "var(--border-dark)", margin: "0 0.25rem" }} />

          <button onClick={() => { setMenuOpen(false); scrollTo("contatti"); }} style={{ cursor: "none", background: "rgba(220,220,218,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(30,46,79,0.15)", color: "var(--navy)", padding: "0.5rem 1rem", fontFamily: "Outfit, sans-serif", fontSize: "0.875rem", fontWeight: 600, transition: "background 0.2s", borderRadius: 0, whiteSpace: "nowrap" }} onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.95)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(220,220,218,0.85)"; }}>
            Analisi gratuita
          </button>
        </div>
      </nav>

      {/* Menu mobile — overlay + drawer a tendina, solo sotto lg */}
      <div className="lg:hidden">
        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMenuOpen(false)}
                style={{ position: "fixed", inset: 0, background: "rgba(20,29,48,0.55)", zIndex: 40 }}
              />
              <motion.div
                key="panel"
                initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ position: "fixed", top: "5.5rem", left: "1rem", right: "1rem", zIndex: 45, background: "var(--navy)", border: "1px solid var(--border-dark)" }}
              >
                {LINKS.map((l, i) => (
                  <button
                    key={l.id}
                    onClick={() => handleLinkClick(l.id)}
                    style={{
                      display: "block", width: "100%", textAlign: "left", cursor: "none",
                      padding: "1.1rem 1.4rem", background: "none", border: "none",
                      borderBottom: i < LINKS.length - 1 ? "1px solid var(--border-dark)" : "none",
                      color: "var(--silver)", fontFamily: "Outfit, sans-serif", fontSize: "1rem", fontWeight: 400,
                      borderRadius: 0,
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
