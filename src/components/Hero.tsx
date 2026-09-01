import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_ROLES, HERO_SUB, HERO_STATS } from "../data/content";
import NetworkBackground from "./ui/NetworkBackground";
import logoLungoGrigio from "../assets/logo/annalytics-logo-lungo-grigio.png";

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx(i => (i + 1) % HERO_ROLES.length), 2200);
    return () => clearInterval(id);
  }, []);

  // Mostra l'indicatore "Scroll" solo mentre la Hero è (anche parzialmente) in vista
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  });

  return (
    <>
    <section ref={sectionRef} id="hero" className="min-h-screen flex flex-col justify-center relative overflow-hidden" style={{ background: "var(--navy)" }}>
      <NetworkBackground variant="dark" density="prominent" />

      <div className="relative z-10 flex justify-center px-6 pt-20 lg:pt-0 mb-12 lg:mb-16">
        <img src={logoLungoGrigio} alt="Annalytics" style={{ width: 240, height: "auto", display: "block" }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 items-center relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-0 gap-16 lg:gap-0 w-full">
        {/* vertical divider, desktop only */}
        <div
          className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, var(--silver-d), var(--silver-d), transparent)" }}
        />

        {/* left column */}
        <div className="relative text-left lg:pr-16">
          <motion.h1 {...fadeUp(0.3)} className="font-display font-light mb-6" style={{ fontSize: "clamp(3.2rem, 6vw, 6rem)", lineHeight: 0.94, letterSpacing: "-0.03em", color: "var(--silver)" }}>
            Dati che<br />fanno la<br />
            <AnimatePresence mode="wait">
              <motion.em key={roleIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="font-display italic font-light" style={{ color: "#ffffff" }}>
                {HERO_ROLES[roleIdx]}
              </motion.em>
            </AnimatePresence>
          </motion.h1>

          <motion.div {...fadeUp(0.45)} className="h-px mb-6" style={{ width: 48, height: "1.5px", background: "var(--silver)" }} />

          <motion.p {...fadeUp(0.55)} className="font-body font-light text-base max-w-lg mb-10 leading-relaxed" style={{ color: "var(--muted-light)" }}>
            {HERO_SUB}
          </motion.p>

          <motion.div {...fadeUp(0.75)} className="flex items-center gap-4 flex-wrap">
            <button onClick={() => document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" })} style={{ cursor: "none" }} className="font-body font-semibold text-sm uppercase tracking-[0.1em] text-navy px-8 py-4 rounded-none border border-[rgba(30,46,79,0.15)] bg-[rgba(220,220,218,0.85)] backdrop-blur-[20px] hover:bg-[rgba(255,255,255,0.95)] hover:-translate-y-[1px] transition-all duration-200">
              Analisi gratuita
            </button>
            <button onClick={() => document.getElementById("servizi")?.scrollIntoView({ behavior: "smooth" })} style={{ cursor: "none" }} className="font-body font-medium text-sm uppercase tracking-[0.1em] text-silver px-8 py-4 rounded-none border border-[var(--border-dark)] bg-[rgba(255,255,255,0.06)] backdrop-blur-[20px] hover:border-[var(--silver)] hover:bg-[rgba(255,255,255,0.16)] transition-all duration-200">
              Scopri i miei servizi
            </button>
          </motion.div>
        </div>

        {/* right column */}
        <motion.div {...fadeUp(1)} className="flex flex-col gap-4 lg:pl-16">
          {HERO_STATS.map((stat, i) => (
            <div
              key={i}
              className="hero-stat-card px-7 py-6 flex items-center gap-5"
              style={{
                background: "rgba(242,243,245,0.05)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(140,155,171,0.25)",
                transition: "all 0.25s ease",
              }}
            >
              <span className="font-display text-4xl shrink-0" style={{ color: "#ffffff" }}>
                {stat.num}<sup className="text-lg">{stat.sup}</sup>
              </span>
              <div>
                <div className="font-body uppercase text-xs font-semibold mb-1" style={{ letterSpacing: "0.12em", color: "rgba(220,220,218,0.8)" }}>
                  {stat.label}
                </div>
                <div className="font-body text-sm font-light" style={{ color: "rgba(220,220,218,0.75)" }}>
                  {stat.desc}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .hero-stat-card:hover {
          border-color: var(--silver);
          background: rgba(242,243,245,0.09);
          transform: translateX(6px);
          box-shadow: -4px 0 0 var(--silver);
        }
      `}</style>
    </section>

    <div
      className="fixed bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      style={{ opacity: heroInView ? 1 : 0, pointerEvents: heroInView ? "auto" : "none", transition: "opacity 0.4s ease" }}
    >
      <span className="font-body font-medium uppercase" style={{ fontSize: "10px", letterSpacing: "0.28em", color: "rgba(220,220,218,0.75)" }}>Scroll</span>
      <div className="w-px h-9 relative overflow-hidden" style={{ background: "var(--border-dark)" }}>
        <div className="absolute inset-0" style={{ background: "var(--silver)", animation: "scroll-down 1.4s ease infinite" }} />
      </div>
    </div>
    </>
  );
}