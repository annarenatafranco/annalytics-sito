import { useEffect, useRef } from "react";

type Props = {
  variant: "light" | "dark";
  density?: "prominent" | "ambient";
};

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  accent: boolean;
  nextFireAt: number;
  flashStart: number | null;
  flashDuration: number;
};

const COLORS = {
  dark: {
    nodeRGB: "200,210,225",
    nodeAlpha: 0.85,
    accentRGB: "110,95,200",
    accentAlpha: 0.85,
    lineRGB: "140,155,171",
    lineMaxOpacity: 0.22,
  },
  light: {
    nodeRGB: "27,42,74",
    nodeAlpha: 0.75,
    accentRGB: "90,80,180",
    accentAlpha: 0.6,
    lineRGB: "27,42,74",
    lineMaxOpacity: 0.12,
  },
} as const;

const MAX_DIST = 150;
const FIRE_MIN_DELAY = 1500;
const FIRE_MAX_DELAY = 3000;

function scheduleNextFire(now: number) {
  return now + FIRE_MIN_DELAY + Math.random() * (FIRE_MAX_DELAY - FIRE_MIN_DELAY);
}

/** Intensità 0→1→0 del flash di un nodo al tempo `now`: salita rapida, discesa graduale. */
function flashIntensity(n: Node, now: number): number {
  if (n.flashStart === null) return 0;
  const elapsed = now - n.flashStart;
  if (elapsed >= n.flashDuration) return 0;
  const t = elapsed / n.flashDuration;
  const attack = 0.18;
  if (t < attack) return t / attack;
  const decayT = (t - attack) / (1 - attack);
  return Math.pow(1 - decayT, 2);
}

/**
 * Rete di nodi animata su canvas, come sfondo di sezione (position: absolute
 * dentro un antenato relative, scorre col contenuto, non è fissa rispetto al
 * viewport). Va montata come primo figlio della sezione, il cui contenuto
 * deve avere z-index maggiore di questo layer (z-index: 1).
 *
 * Periodicamente un nodo casuale "si accende" (raggio/opacità in flash rapido
 * poi spegnimento graduale, 400-600ms), con le linee collegate leggermente
 * più intense durante il flash.
 *
 * L'animazione gira solo mentre la sezione è visibile in viewport
 * (IntersectionObserver) e si ferma quando la tab non è attiva
 * (visibilitychange) o se l'utente preferisce ridurre le animazioni.
 */
export default function NetworkBackground({ variant, density = "ambient" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    const containerEl = containerRef.current;
    if (!canvasEl || !containerEl) return;
    const context = canvasEl.getContext("2d");
    if (!context) return;

    // Bindings non-null stabili per le closure sotto (TS non propaga il narrowing tra funzioni)
    const canvas: HTMLCanvasElement = canvasEl;
    const container: HTMLDivElement = containerEl;
    const ctx: CanvasRenderingContext2D = context;

    const colors = COLORS[variant];
    const nodeCount = density === "prominent" ? 34 : 16;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let rafId: number | null = null;
    let running = false;
    let isIntersecting = false;

    function initNodes() {
      const now = performance.now();
      nodes = Array.from({ length: nodeCount }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.15 + Math.random() * 0.05;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          accent: i % 6 === 0,
          nextFireAt: scheduleNextFire(now),
          flashStart: null,
          flashDuration: 0,
        };
      });
    }

    function resize() {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) initNodes();
    }

    function draw(now: number) {
      ctx.clearRect(0, 0, width, height);

      const intensities = nodes.map((n) => flashIntensity(n, now));

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const base = colors.lineMaxOpacity * (1 - dist / MAX_DIST);
            const boost = Math.max(intensities[i], intensities[j]) * 0.9;
            const opacity = Math.min(1, base * (1 + boost));
            ctx.strokeStyle = `rgba(${colors.lineRGB},${opacity.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n, i) => {
        const intensity = intensities[i];
        const baseRadius = n.accent ? 2.2 : 1.6;
        const radius = baseRadius + intensity * 1.8;
        const rgb = n.accent ? colors.accentRGB : colors.nodeRGB;
        const baseAlpha = n.accent ? colors.accentAlpha : colors.nodeAlpha;
        const alpha = Math.min(1, baseAlpha + intensity * (1 - baseAlpha));
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
        ctx.fill();
      });
    }

    function tick(now: number) {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;

        if (n.flashStart === null && now >= n.nextFireAt) {
          n.flashStart = now;
          n.flashDuration = 400 + Math.random() * 200;
          n.nextFireAt = scheduleNextFire(now);
        } else if (n.flashStart !== null && now - n.flashStart >= n.flashDuration) {
          n.flashStart = null;
        }
      }
      draw(now);
    }

    function loop(now: number) {
      tick(now);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reducedMotion) return;
      running = true;
      // Ri-pianifica i prossimi flash da adesso, altrimenti dopo una pausa lunga
      // (sezione fuori viewport) tutti i nodi risulterebbero "in ritardo" e
      // si accenderebbero tutti insieme al rientro.
      const now = performance.now();
      for (const n of nodes) {
        n.flashStart = null;
        n.nextFireAt = scheduleNextFire(now);
      }
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    draw(performance.now()); // frame statico iniziale — copre anche il caso prefers-reduced-motion

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!running) draw(performance.now());
    });
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isIntersecting = entries[0].isIntersecting;
        if (isIntersecting && !document.hidden) start();
        else stop();
      },
      { rootMargin: "200px 0px", threshold: 0 }
    );
    io.observe(container);

    function onVisibilityChange() {
      if (document.hidden) stop();
      else if (isIntersecting) start();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [variant, density]);

  return (
    <div ref={containerRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
    </div>
  );
}
