import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type Props = {
  items: string[];
  variant?: "dark" | "footer";
  duration?: number;
};

export default function Marquee({ items, variant = "dark", duration = 28 }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    gsap.to(trackRef.current, { xPercent: -50, duration, ease: "none", repeat: -1 });
  }, [duration]);

  if (variant === "footer") {
    const phrase = items.join(" - ") + " - ";
    const text = Array(10).fill(phrase).join("");

    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", overflow: "hidden", zIndex: 0, pointerEvents: "none" }}>
        <div ref={trackRef} style={{ whiteSpace: "nowrap" }}>
          <span className="font-display italic" style={{ fontSize: "clamp(2rem,5vw,4rem)", color: "rgba(220,220,218,0.07)", textTransform: "uppercase" }}>
            {text}
          </span>
        </div>
      </div>
    );
  }

  const doubled = [...items, ...items];

  return (
    <div className="bg-navy overflow-hidden py-4">
      <div
        ref={trackRef}
        className="flex items-center gap-8 whitespace-nowrap font-body uppercase text-[11px] font-medium tracking-[0.14em]"
        style={{ color: "rgba(220,220,218,.55)" }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-8">
            {i > 0 && <span className="w-1 h-1 rounded-full bg-silver/25 shrink-0" />}
            <span style={{ color: "var(--silver)" }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
