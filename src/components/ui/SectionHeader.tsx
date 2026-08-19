import { motion } from "framer-motion";

type Props = {
  index: string;
  label: string;
  heading: string; // supporta <em> come stringa HTML
  subtext?: string;
  variant?: "light" | "dark"; // light = su cream/white, dark = su navy
};

export default function SectionHeader({
  index,
  label,
  heading,
  subtext,
  variant = "light",
}: Props) {
  const isLight = variant === "light";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      className={`flex items-baseline justify-between flex-wrap gap-4
                  border-b pb-7 mb-16
                  ${isLight ? "border-[var(--border)]" : "border-[var(--border-dark)]"}`}
    >
      <span
        className={`font-body text-[11px] font-medium uppercase tracking-[0.20em]
                    ${isLight ? "text-muted" : "text-[var(--muted-light)]"}`}
      >
        {index} — {label}
      </span>

      <div className="flex flex-col items-end gap-3 text-right">
        <h2
          className={`font-display font-light text-4xl md:text-5xl tracking-tight leading-[1.1]
                      ${isLight ? "text-navy" : "text-silver"}`}
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        {subtext && (
          <p
            className={`font-body font-light text-sm max-w-sm leading-relaxed
                        ${isLight ? "text-muted" : "text-[var(--muted-light)]"}`}
          >
            {subtext}
          </p>
        )}
      </div>
    </motion.div>
  );
}
