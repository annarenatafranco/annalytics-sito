import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import SectionBackground from "./ui/SectionBackground";
import { PROCESS_STEPS } from "../data/content";

// Nodi al centro di ciascuna delle 4 colonne (12.5%, 37.5%, 62.5%, 87.5%)
const NODE_POSITIONS = PROCESS_STEPS.map((_, i) => `${(i + 0.5) * 25}%`);
const NODE_Y = "4.5rem"; // altezza approssimativa del centro del numero decorativo (font fluido, non misurabile in puro CSS)

export default function Processo() {
  return (
    <section
      id="processo"
      className="relative py-20 md:py-28 px-6 md:px-12 lg:px-16"
      style={{
        background: "var(--cream)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <SectionBackground variant="light" flip />
      <div className="relative z-10 max-w-[1100px] mx-auto">
        <SectionHeader
          index="03" label="Processo"
          heading="Dal dato alla <em>decisione</em>"
        />

        <div
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ borderLeft: "1px solid var(--border)" }}
        >
          {/* Connettore desktop — orizzontale, un nodo per colonna, solo da lg in su */}
          <div
            className="hidden lg:block absolute pointer-events-none"
            style={{ top: NODE_Y, left: 0, right: 0, height: 0, zIndex: 1 }}
          >
            <div className="absolute" style={{ left: 0, right: 0, top: 0, height: 1, background: "rgba(27,42,74,0.15)" }} />
            {NODE_POSITIONS.map((left, i) => (
              <span
                key={i}
                className="absolute rounded-full"
                style={{ left, top: 0, width: 8, height: 8, background: "var(--navy)", transform: "translate(-50%, -50%)" }}
              />
            ))}
            <span
              className="processo-travel-h absolute rounded-full"
              style={{ top: 0, width: 6, height: 6, background: "rgba(90,80,180,0.9)", boxShadow: "0 0 6px rgba(90,80,180,0.6)", transform: "translate(-50%, -50%)" }}
            />
          </div>

          {/* Connettore mobile — verticale, solo sotto sm (1 colonna) */}
          <div
            className="block sm:hidden absolute pointer-events-none"
            style={{ top: NODE_Y, bottom: 0, left: 0, width: 0, zIndex: 1 }}
          >
            <div className="absolute" style={{ top: 0, bottom: 0, left: 0, width: 1, background: "rgba(27,42,74,0.15)" }} />
            <span
              className="processo-travel-v absolute rounded-full"
              style={{ left: 0, width: 6, height: 6, background: "rgba(90,80,180,0.9)", boxShadow: "0 0 6px rgba(90,80,180,0.6)", transform: "translate(-50%, -50%)" }}
            />
          </div>

          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.14, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative px-8 md:px-10 py-8 lg:py-0"
              style={{ borderRight: "1px solid var(--border)" }}
            >
              {/* Nodo mobile — ancorato alla card, solo sotto sm */}
              <span
                className="block sm:hidden absolute rounded-full"
                style={{ top: NODE_Y, left: 0, width: 8, height: 8, background: "var(--navy)", transform: "translate(-50%, -50%)", zIndex: 2 }}
              />

              <div
                className="font-display font-light leading-none mb-8 select-none"
                style={{ fontSize: "clamp(4rem,6vw,6rem)", color: "var(--border)" }}
              >
                {step.num}
              </div>
              <h3 className="font-display text-xl text-navy font-normal mb-3">
                {step.title}
              </h3>
              <p className="font-body font-light text-sm text-muted leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .processo-travel-h { left: 12.5%; opacity: 0; }
        .processo-travel-v { top: 0%; opacity: 0; }
        @media (prefers-reduced-motion: no-preference) {
          .processo-travel-h { animation: processo-travel-h 5s linear infinite; }
          .processo-travel-v { animation: processo-travel-v 5s linear infinite; }
        }
        @keyframes processo-travel-h {
          0%   { left: 12.5%; opacity: 0; }
          5%   { opacity: 1; }
          95%  { opacity: 1; }
          100% { left: 87.5%; opacity: 0; }
        }
        @keyframes processo-travel-v {
          0%   { top: 0%; opacity: 0; }
          5%   { opacity: 1; }
          95%  { opacity: 1; }
          100% { top: 92%; opacity: 0; }
        }
      `}</style>
    </section>
  );
}
