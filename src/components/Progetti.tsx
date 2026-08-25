import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import NetworkBackground from "./ui/NetworkBackground";
import { PROJECTS } from "../data/content";

export default function Progetti() {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  });

  return (
    <section
      id="progetti"
      className="relative py-20 md:py-28 px-6 md:px-12 lg:px-16"
      style={{
        background: "var(--cream)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <NetworkBackground variant="light" />
      <div className="relative z-10 max-w-[1100px] mx-auto">
        <SectionHeader
          index="02" label="Progetti"
          heading="Cosa ho già <em>costruito</em>"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.label}
              {...fadeUp(i * 0.1)}
              className="hero-data-card bg-white border border-silver-d/60 px-7 py-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5"
              style={{ transition: "all 0.25s ease" }}
            >
              <span className="font-display text-4xl text-navy shrink-0 whitespace-nowrap">
                {p.stat}
              </span>
              <div>
                <div className="font-body uppercase text-xs font-semibold text-muted mb-1" style={{ letterSpacing: "0.12em" }}>
                  {p.label}
                </div>
                <div className="font-body text-sm font-light text-ink leading-relaxed">
                  {p.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-data-card:hover {
          border-color: var(--navy);
          transform: translateX(6px);
          box-shadow: -4px 0 0 var(--navy);
        }
      `}</style>
    </section>
  );
}
