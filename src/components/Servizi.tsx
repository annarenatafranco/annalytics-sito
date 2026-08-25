import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import Tag from "./ui/Tag";
import NetworkBackground from "./ui/NetworkBackground";
import { SERVICES } from "../data/content";

export default function Servizi() {
  return (
    <section id="servizi" className="relative py-20 md:py-28 px-6 md:px-12 lg:px-16"
             style={{ background: "var(--white, #fff)" }}>
      <NetworkBackground variant="light" />
      <div className="relative z-10 max-w-[1100px] mx-auto">
        <SectionHeader
          index="01" label="Servizi"
          heading="Cosa facciamo <em>per te</em>"
          subtext="Soluzioni su misura che si integrano nei tuoi processi esistenti."
        />

        <div className="flex flex-col" style={{ borderTop: "1px solid var(--border)" }}>
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative grid grid-cols-[auto_1fr] sm:grid-cols-[56px_1.2fr_2fr_auto]
                         items-baseline gap-x-4 gap-y-3 sm:gap-6 md:gap-10 py-8 md:py-9
                         transition-colors duration-300 hover:bg-[#f7f6f2]"
              style={{
                borderBottom: "1px solid var(--border)",
              }}
            >
              {/* Linea sinistra animata */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-navy
                           scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300"
              />

              <span className="font-body text-xs text-muted tabular-nums pl-1">
                {svc.id}
              </span>

              <h3 className="font-display text-xl md:text-2xl text-navy font-normal leading-snug translate-y-[6px] sm:translate-y-[8px]">
                {svc.name}
              </h3>

              <p className="col-span-2 sm:col-span-1 font-body font-light text-sm text-muted leading-relaxed">
                {svc.desc}
              </p>

              <div className="col-span-2 sm:col-span-1 self-start flex flex-wrap gap-2 justify-start sm:justify-end items-start" style={{ marginTop: 0 }}>
                {svc.tags.map(t => <Tag key={t}>{t}</Tag>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}