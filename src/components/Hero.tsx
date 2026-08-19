import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { HERO_ROLES, HERO_SUB, HERO_STATS } from "../data/content";

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx(i => (i + 1) % HERO_ROLES.length), 2200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!orbRef.current) return;
    gsap.to(orbRef.current, { x: 30, y: -25, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1 });
  }, []);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  });

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center relative overflow-hidden" style={{ background: "var(--cream)" }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center relative z-10 max-w-7xl mx-auto px-6 py-32 lg:py-0 gap-16 lg:gap-0 w-full">
        {/* vertical divider, desktop only */}
        <div
          className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, var(--silver-d), var(--silver-d), transparent)" }}
        />

        {/* left column */}
        <div className="relative text-left lg:pr-16">
          <div className="absolute inset-0 pointer-events-none -z-10" style={{ backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
          <div ref={orbRef} className="absolute pointer-events-none -z-10" style={{ top: "-60px", right: "-100px", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle at 40% 40%, rgba(30,46,79,0.14), transparent 65%)" }} />

          <motion.p {...fadeUp(0.1)} className="font-body font-medium uppercase text-muted mb-10" style={{ fontSize: "0.7rem", letterSpacing: "0.35em" }}>
            Data Intelligence · Italia
          </motion.p>

          <motion.h1 {...fadeUp(0.3)} className="font-display font-light text-navy mb-6" style={{ fontSize: "clamp(3.2rem, 6vw, 6rem)", lineHeight: 0.94, letterSpacing: "-0.03em" }}>
            Dati che<br />fanno la<br />
            <AnimatePresence mode="wait">
              <motion.em key={roleIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="font-display italic font-light">
                {HERO_ROLES[roleIdx]}
              </motion.em>
            </AnimatePresence>
          </motion.h1>

          <motion.div {...fadeUp(0.45)} className="h-px bg-navy mb-6" style={{ width: 48, height: "1.5px" }} />

          <motion.p {...fadeUp(0.55)} className="font-body font-light text-base text-muted max-w-lg mb-10 leading-relaxed">
            {HERO_SUB}
          </motion.p>

          <motion.div {...fadeUp(0.75)} className="flex items-center gap-4 flex-wrap">
            <button onClick={() => document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" })} style={{ cursor: "none" }} className="font-body font-semibold text-sm uppercase tracking-[0.1em] bg-navy text-silver px-8 py-4 rounded-none hover:bg-navy-deep hover:-translate-y-[1px] transition-all duration-200">
              Analisi gratuita
            </button>
            <button onClick={() => document.getElementById("servizi")?.scrollIntoView({ behavior: "smooth" })} style={{ cursor: "none", borderColor: "var(--border)" }} className="font-body font-medium text-sm uppercase tracking-[0.1em] border text-navy px-8 py-4 rounded-none hover:border-navy transition-colors duration-200">
              Scopri i miei servizi
            </button>
          </motion.div>
        </div>

        {/* right column */}
        <motion.div {...fadeUp(1)} className="flex flex-col gap-4 lg:pl-16 bg-white lg:bg-transparent">
          {HERO_STATS.map((stat, i) => (
            <div
              key={i}
              className="hero-data-card bg-white border border-silver-d/60 px-7 py-6 flex items-center gap-5"
              style={{ transition: "all 0.25s ease" }}
            >
              <span className="font-display text-4xl text-navy shrink-0">
                {stat.num}<sup className="text-lg">{stat.sup}</sup>
              </span>
              <div>
                <div className="font-body uppercase text-xs font-semibold text-muted mb-1" style={{ letterSpacing: "0.12em" }}>
                  {stat.label}
                </div>
                <div className="font-body text-sm font-light text-ink">
                  {stat.desc}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="font-body font-medium uppercase text-muted" style={{ fontSize: "10px", letterSpacing: "0.28em" }}>Scroll</span>
        <div className="w-px h-9 relative overflow-hidden" style={{ background: "var(--border)" }}>
          <div className="absolute inset-0 bg-navy" style={{ animation: "scroll-down 1.4s ease infinite" }} />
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