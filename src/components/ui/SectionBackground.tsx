import { useId } from "react";

type Props = {
  variant: "light" | "dark";
  /** Non più usata dalla variante "light" (niente più ellissi lì) — resta per non rompere le chiamate esistenti */
  flip?: boolean;
};

const DARK_GRADIENTS: string[] = [
  "radial-gradient(ellipse 480px 400px at 80% 10%, rgba(140,155,171,0.22), transparent 55%)",
  "radial-gradient(ellipse 520px 460px at 10% 85%, rgba(90,110,150,0.30), transparent 58%)",
  "radial-gradient(ellipse 400px 380px at 50% 40%, rgba(140,155,171,0.10), transparent 60%)",
];

/**
 * Layer decorativo per sezione: grana SVG (feTurbulence) su tutte le varianti,
 * più 3 ellissi di gradient radiale solo sulla variante "dark" (Identità).
 * La variante "light" (Servizi, Progetti, Processo, Fondatrice, ContattoForm)
 * è solo grana sopra il bianco/cream esistente, nessun gradiente.
 * Scorre col contenuto della sezione (position: absolute dentro un antenato
 * relative), non è fisso rispetto al viewport. Va montato come primo figlio
 * della sezione, il cui contenuto deve avere z-index maggiore di questo
 * layer (z-index: 1).
 */
export default function SectionBackground({ variant }: Props) {
  const filterId = useId();
  const backgroundImage = variant === "dark" ? DARK_GRADIENTS.join(", ") : undefined;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1, backgroundImage }}
    >
      <svg width="100%" height="100%" style={{ display: "block", opacity: 0.045, mixBlendMode: "soft-light" }}>
        <filter id={filterId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    </div>
  );
}
