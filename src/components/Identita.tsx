import { motion } from "framer-motion";
import AnnalyticLogo from "./ui/AnnalyticLogo";
import NetworkBackground from "./ui/NetworkBackground";
import { IDENTITY_PARAGRAPHS, IDENTITY_STATS, IDENTITY_PILLS } from "../data/content";

export default function Identita() {
  return (
    <section id="identita" className="relative grid grid-cols-1 lg:grid-cols-2" style={{ background: "var(--navy)" }}>
      <NetworkBackground variant="dark" density="ambient" />
      {/* Colonna sinistra — visual */}
      <div
        className="relative z-10 flex flex-col items-center justify-center gap-12 p-16 lg:p-20"
        style={{ borderBottom: "1px solid var(--border-dark)" }}
      >
        <AnnalyticLogo variant="silver" size="lg" mark className="w-full max-w-[220px]" />

        <div
          className="grid grid-cols-2 w-full"
          style={{ gap: "1px", background: "var(--border-dark)" }}
        >
          {IDENTITY_STATS.map(s => (
            <div key={s.label} className="px-6 py-5" style={{ background: "var(--navy)" }}>
              <p className="font-display text-2xl font-light mb-1" style={{ color: "var(--silver)" }}>
                {s.num}
              </p>
              <p className="font-body text-[11px] font-medium uppercase tracking-[0.14em]"
                 style={{ color: "var(--muted-light)" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Colonna destra — testo */}
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-10 flex flex-col justify-center p-12 md:p-16 lg:p-20"
        style={{ borderLeft: "1px solid var(--border-dark)" }}
      >
        <p className="font-body text-[11px] font-medium uppercase tracking-[0.22em] mb-6 flex items-center gap-3"
           style={{ color: "var(--muted-light)" }}>
          <span className="w-6 h-px" style={{ background: "var(--border-dark)" }} />
          05 — Identità
        </p>

        <h2 className="font-display font-light text-3xl md:text-4xl lg:text-5xl leading-[1.12] tracking-tight mb-7"
            style={{ color: "var(--silver)" }}>
          Chi sono e cosa<br />
          <em className="font-display italic" style={{ color: "var(--white, #fff)" }}>
            mi distingue
          </em>
        </h2>

        {IDENTITY_PARAGRAPHS.map((p, i) => (
          <p key={i} className="font-body font-light text-sm leading-[1.9] mb-4"
             style={{ color: "rgba(220,220,218,0.65)" }}>
            {p}
          </p>
        ))}

        <div className="w-8 h-px my-7" style={{ background: "var(--border-dark)" }} />

        <div className="flex flex-wrap gap-2">
          {IDENTITY_PILLS.map(pill => (
            <span key={pill}
              className="font-body text-[11px] font-medium uppercase tracking-[0.12em] px-4 py-2
                         transition-colors duration-200 hover:border-silver/30"
              style={{
                border: "1px solid var(--border-dark)",
                color: "var(--muted-light)",
              }}
            >
              {pill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}