import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import { PROCESS_STEPS } from "../data/content";

export default function Processo() {
  return (
    <section
      id="processo"
      className="py-20 md:py-28 px-6 md:px-12 lg:px-16"
      style={{
        background: "var(--cream)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="max-w-[1100px] mx-auto">
        <SectionHeader
          index="03" label="Processo"
          heading="Dal dato alla <em>decisione</em>"
        />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ borderLeft: "1px solid var(--border)" }}
        >
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.14, ease: [0.25, 0.1, 0.25, 1] }}
              className="px-8 md:px-10 py-8 lg:py-0"
              style={{ borderRight: "1px solid var(--border)" }}
            >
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
    </section>
  );
}