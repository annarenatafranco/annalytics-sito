import logoLungoGrigio from "../assets/logo/annalytics-logo-lungo-grigio.png";
import NetworkBackground from "./ui/NetworkBackground";
import { CONTACTS } from "../data/content";

const NAV_ITEMS = [
  { label: "Servizi", id: "servizi" },
  { label: "Progetti", id: "progetti" },
  { label: "Processo", id: "processo" },
  { label: "Fondatrice", id: "fondatrice" },
  { label: "Identita", id: "identita" },
  { label: "Contatti", id: "contatti" },
];

export default function Footer() {
  function goTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const footerStyle: React.CSSProperties = {
    background: "var(--navy)",
    backgroundImage: "radial-gradient(circle, rgba(220,220,218,0.04) 1px, transparent 1px)",
    backgroundSize: "22px 22px",
    position: "relative",
    overflow: "hidden",
    paddingTop: "5rem",
    paddingBottom: "2.5rem",
  };

  const btnStyle: React.CSSProperties = {
    display: "inline-block",
    fontWeight: 600,
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    padding: "1rem 2.5rem",
    background: "rgba(220,220,218,0.85)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(30,46,79,0.15)",
    color: "var(--navy)",
    cursor: "none",
    transition: "background 0.2s",
    textDecoration: "none",
  };

  return (
    <footer style={footerStyle}>
      <NetworkBackground variant="dark" density="prominent" />

      <div style={{ position: "relative", zIndex: 10, textAlign: "center", marginBottom: "6rem", padding: "0 1.5rem" }}>
        <p className="font-body" style={{ fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: "var(--muted-light)", marginBottom: "1.75rem" }}>05 — Inizia ora</p>
        <h2 className="font-display" style={{ fontWeight: 300, lineHeight: 0.95, letterSpacing: "-0.03em", fontSize: "clamp(3rem,7vw,7rem)", color: "var(--silver)", marginBottom: "1.5rem" }}>
          Trasforma i tuoi dati<br />in <em style={{ fontStyle: "italic", color: "#ffffff" }}>risultati concreti</em>
        </h2>
        <p className="font-body" style={{ fontWeight: 300, fontSize: "0.875rem", color: "var(--muted-light)", maxWidth: "24rem", margin: "0 auto 2.5rem", lineHeight: 1.8 }}>Prima analisi gratuita. Senza vincoli.</p>
        <a href={"mailto:" + CONTACTS.email} className="font-body" style={btnStyle} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.95)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(220,220,218,0.85)"; }}>Prenota analisi gratuita</a>
      </div>

      <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem", padding: "2rem 3rem 0", borderTop: "1px solid var(--border-dark)" }}>
        <img src={logoLungoGrigio} alt="Annalytics" style={{ height: 34, width: "auto", display: "block" }} />
        <nav style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.75rem" }}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => goTo(item.id)} className="font-body" style={{ fontWeight: 500, fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.10em", color: "var(--muted-light)", cursor: "none", background: "none", border: "none", transition: "color 0.2s" }} onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--silver)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-light)"; }}>{item.label}</button>
          ))}
        </nav>
        <p className="font-body" style={{ fontSize: "11px", color: "rgba(220,220,218,0.3)", textAlign: "right", lineHeight: 1.6 }}>{"© 2025 Annalytics"}<br />{CONTACTS.vat}</p>
      </div>
    </footer>
  );
}