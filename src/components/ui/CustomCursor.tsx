import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Smonta su touch device
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${mx - 3}px`;
        dotRef.current.style.top  = `${my - 3}px`;
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx - 16}px`;
        ringRef.current.style.top  = `${ry - 16}px`;
      }
      raf = requestAnimationFrame(loop);
    };

    const onEnter = () => {
      if (!ringRef.current) return;
      ringRef.current.style.width       = "48px";
      ringRef.current.style.height      = "48px";
      ringRef.current.style.borderColor = "rgba(255,255,255,1)";
      ringRef.current.style.marginLeft  = "-8px";
      ringRef.current.style.marginTop   = "-8px";
    };

    const onLeave = () => {
      if (!ringRef.current) return;
      ringRef.current.style.width       = "32px";
      ringRef.current.style.height      = "32px";
      ringRef.current.style.borderColor = "rgba(255,255,255,0.85)";
      ringRef.current.style.marginLeft  = "0px";
      ringRef.current.style.marginTop   = "0px";
    };

    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    raf = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Non renderizza su touch
  if (typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: "fixed", width: 6, height: 6,
          background: "#ffffff", borderRadius: "50%",
          pointerEvents: "none", zIndex: 9999,
          mixBlendMode: "difference",
          transition: "transform 0.08s",
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: "fixed", width: 32, height: 32,
          border: "1.5px solid rgba(255,255,255,0.85)", borderRadius: "50%",
          pointerEvents: "none", zIndex: 9998,
          mixBlendMode: "difference",
          transition: "width 0.22s, height 0.22s, border-color 0.22s, margin 0.22s",
        }}
      />
    </>
  );
}
