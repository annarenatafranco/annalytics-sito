import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import { QUOTE, MVV, FOUNDER } from "../data/content";

export default function Fondatrice() {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  });

  return (
    <section
      id="fondatrice"
      className="py-20 md:py-28 px-6 md:px-12 lg:px-16"
      style={{
        background: "var(--cream)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="max-w-[1100px] mx-auto">
        <SectionHeader
          index="04" label="Fondatrice"
          heading="La persona <em>dietro i dati</em>"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-16">
          {/* Colonna sinistra — citazione + MVV */}
          <motion.div {...fadeUp(0)}>
            <span className="font-display text-3xl text-navy mb-4 block select-none">—</span>
            <p className="font-display italic text-2xl md:text-3xl text-navy leading-snug mb-12">
              {QUOTE}
            </p>

            <div className="divide-y divide-[var(--border)]">
              {MVV.map((item) => (
                <div key={item.label} className="py-5 first:pt-0">
                  <div className="font-body uppercase text-xs font-semibold tracking-[0.14em] text-muted mb-1">
                    {item.label}
                  </div>
                  <p className="font-body text-sm font-light text-ink leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Colonna destra — bio fondatrice */}
          <motion.div {...fadeUp(0.15)}>
            <h3 className="font-display text-2xl text-navy mb-1">{FOUNDER.name}</h3>
            <p className="font-body text-xs uppercase tracking-wide text-muted mb-8">
              {FOUNDER.credentials}
            </p>

            {FOUNDER.paragraphs.map((p, i) => (
              <p key={i} className="font-body text-sm font-light text-muted leading-relaxed mb-4">
                {p}
              </p>
            ))}

            <p className="font-body italic text-sm font-light text-navy leading-relaxed mb-4">
              {FOUNDER.closing}
            </p>

            <p className="font-body text-sm font-light text-muted leading-relaxed mb-8">
              {FOUNDER.cta}
            </p>

            <button
              onClick={() => document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" })}
              style={{ cursor: "none" }}
              className="font-body font-semibold text-sm uppercase tracking-[0.1em] bg-navy text-silver px-8 py-4 rounded-none hover:bg-navy-deep transition-colors duration-200"
            >
              Scrivimi
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
