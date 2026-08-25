import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoLungoGrigio from "../assets/logo/annalytics-logo-lungo-grigio.png";

const WORDS = ["Dati.", "Algoritmi.", "Soluzioni."];

type Props = { onComplete: () => void };

export default function LoadingScreen({ onComplete }: Props) {
  const [count, setCount]     = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const startRef              = useRef<number | null>(null);
  const rafRef                = useRef<number>(0);
  const DURATION              = 2700;

  // Counter RAF
  useEffect(() => {
    const tick = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const pct = Math.min((ts - startRef.current) / DURATION, 1);
      const val = Math.floor(pct * 100);
      setCount(val);
      if (pct < 1) { rafRef.current = requestAnimationFrame(tick); }
      else { setTimeout(onComplete, 350); }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [onComplete]);

  // Parole rotanti
  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((i) => (i + 1) % WORDS.length);
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col p-8 md:p-12"
      style={{ background: "#0f111a" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Top row */}
      <div className="flex justify-between items-start">
        <motion.img
          src={logoLungoGrigio}
          alt="Annalytics"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ height: 30, width: "auto", display: "block" }}
        />
        <span className="font-body text-xs text-muted">
          {new Date().getFullYear()}
        </span>
      </div>

      {/* Centro — parola rotante */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={wordIdx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="font-display italic text-5xl md:text-7xl"
            style={{ color: "rgba(220,220,218,0.7)" }}
          >
            {WORDS[wordIdx]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Bottom row */}
      <div className="flex justify-between items-end">
        <div /> {/* spacer */}
        <span
          className="font-display text-8xl md:text-[9rem] leading-none tabular-nums"
          style={{ color: "var(--silver)" }}
        >
          {String(count).padStart(3, "0")}
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[1.5px]"
        style={{ background: "var(--border-dark)" }}
      >
        <div
          className="h-full origin-left accent-gradient"
          style={{ transform: `scaleX(${count / 100})`, transition: "transform 0.05s linear" }}
        />
      </div>
    </motion.div>
  );
}