# Annalytics — Landing Page
## Stack: React + Vite + TypeScript + Tailwind CSS + GSAP + Framer Motion

---

> **Contesto**
> Questo prompt descrive un sito aziendale reale per Annalytics (annalytics.it),
> una società italiana di data analytics per PMI.
> Le scelte di design qui sotto non sono suggerimenti — sono decisioni già
> approvate su un prototipo HTML funzionante. Non reinterpretarle.
> I testi definitivi sono in `src/data/content.ts` (sezione in fondo).

---

## 1. Setup

```bash
npm create vite@latest annalytics -- --template react-ts
cd annalytics
npm install gsap framer-motion
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 2. Design Tokens — LA FONTE DI VERITÀ

Tutto il sito deve usare esclusivamente questi valori. Nessun colore, font
o spaziatura hardcoded al di fuori di questi token.

### 2.1 Colori

```css
/* globals.css — CSS custom properties */
:root {
  /* Palette principale */
  --navy:        #1e2e4f;   /* colore brand primario */
  --navy-deep:   #141d30;   /* footer, elementi più scuri */
  --silver:      #dcdcda;   /* accenti chiari, testo su navy */
  --cream:       #f7f6f2;   /* sfondo sezioni light */
  --white:       #ffffff;

  /* Toni funzionali (derivati dal navy) */
  --ink:         #1a1a1a;   /* testo su sfondo chiaro */
  --muted:       #7a7a78;   /* testo secondario su sfondo chiaro */
  --muted-light: rgba(220,220,218,0.50); /* testo secondario su sfondo navy */

  /* Superfici */
  --bg-dark:     #0f111a;   /* sfondo sezioni dark */
  --surface:     rgba(30,46,79,0.06); /* card su sfondo chiaro */
  --border:      rgba(30,46,79,0.10); /* bordi su sfondo chiaro */
  --border-dark: rgba(220,220,218,0.10); /* bordi su sfondo navy */

  /* Gradiente brand */
  --gradient: linear-gradient(135deg, #1e2e4f 0%, #2e4a7a 60%, #8a9db5 100%);
}
```

### Tailwind config

```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        navy:    "#1e2e4f",
        "navy-deep": "#141d30",
        silver:  "#dcdcda",
        cream:   "#f7f6f2",
        ink:     "#1a1a1a",
        muted:   "#7a7a78",
      },
    },
  },
};
```

---

### 2.2 Tipografia — REGOLA ASSOLUTA: 2 FONT, RUOLI FISSI

```
font-display  →  Cormorant Garamond  →  SOLO per titoli H1/H2/H3, numeri decorativi, parole in corsivo
font-body     →  Outfit              →  TUTTO il resto: nav, body, label, tag, button, caption, meta
```

**Non usare mai Cormorant per:** paragrafi, descrizioni, label, tag, nav, bottoni, form.
**Non usare mai Outfit per:** headline principali, numeri decorativi grandi, parole in `<em>` stilizzato.

```css
/* globals.css */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap');

body {
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
}
```

```ts
// tailwind.config.ts
fontFamily: {
  display: ["Cormorant Garamond", "serif"],
  body:    ["Outfit", "sans-serif"],
},
```

**Scale tipografica approvata:**

| Elemento               | Font    | Size (tailwind)          | Weight | Style  |
|------------------------|---------|--------------------------|--------|--------|
| H1 hero                | display | `text-6xl md:text-8xl`   | 300    | normal |
| Parola enfatizzata H1  | display | (eredita H1)             | 300    | italic |
| H2 sezione             | display | `text-4xl md:text-5xl`   | 300    | normal |
| H3 card/item           | display | `text-xl md:text-2xl`    | 400    | normal |
| Numero decorativo      | display | `text-6xl md:text-8xl`   | 300    | normal |
| Corpo testo            | body    | `text-sm md:text-base`   | 300    | normal |
| Label/eyebrow          | body    | `text-xs`                | 500    | normal |
| Tag/pill               | body    | `text-[11px]`            | 500    | normal |
| Nav link               | body    | `text-sm`                | 400    | normal |
| Bottone                | body    | `text-xs md:text-sm`     | 600    | normal |
| Meta/caption           | body    | `text-[11px]`            | 400    | normal |

**Letter-spacing:**
- Label/eyebrow/tag/nav: `tracking-[0.12em]` a `tracking-[0.22em]` (sempre uppercase)
- Tutto il resto: default o `tracking-tight` per i titoli grandi

---

### 2.3 Spaziature — Sezioni

Usa sempre questi valori per il padding verticale delle sezioni:

```
sezione standard:     py-20 md:py-28
sezione hero:         min-h-screen
sezione compatta:     py-14 md:py-20
inner container:      max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16
```

---

### 2.4 Motion Principles

Prima di scrivere qualsiasi animazione, applica queste regole:

1. **Sottrazione** — se rimuovi un'animazione e il contenuto si capisce lo stesso, non metterla.
2. **Fisica coerente** — usa sempre `ease: [0.25, 0.1, 0.25, 1]` per Framer Motion e `power3.out` per GSAP. Mai `linear` su elementi visivi.
3. **Durate**: entry animations `0.7–1.2s`, micro-interactions `0.15–0.25s`, stagger massimo `0.12s`.
4. **Una direzione sola** — tutti gli elementi entrano dall'alto o dal basso (y), mai dalla sinistra/destra (x) tranne la sezione Identità.
5. **`once: true`** su tutti i `whileInView` — nessuna animazione si ripete al re-scroll.
6. **`will-change: transform`** solo sugli elementi con GSAP `scrub` o parallax.
7. **Respect `prefers-reduced-motion`**:
   ```ts
   const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   // Se true: salta tutte le animazioni GSAP e Framer Motion
   ```

---

## 3. Struttura File

```
src/
├── components/
│   ├── ui/
│   │   ├── AnnalyticLogo.tsx   # SVG logo con varianti
│   │   ├── Tag.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── GradientBorder.tsx  # HOC per bordo animato su hover
│   │   ├── Field.tsx           # Input/Select/Textarea form
│   │   └── CustomCursor.tsx
│   ├── LoadingScreen.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Servizi.tsx
│   ├── Processo.tsx
│   ├── Identita.tsx
│   ├── ContattoForm.tsx
│   └── Footer.tsx
├── data/
│   └── content.ts              # TUTTI i testi, nessun testo inline nei componenti
├── hooks/
│   ├── useScrollY.ts
│   └── useReducedMotion.ts
└── styles/
    └── globals.css
```

---

## 4. Componenti UI Base

### `<AnnalyticLogo>`

```tsx
// Usa i path SVG esatti dai file brand forniti.
// Icona "A" stilizzata per size="sm" (navbar, 24px height)
// Logo completo con wordmark per size="md"/"lg" (footer, sezione Identità)

type Props = {
  variant: "navy" | "silver";  // fill color
  size: "sm" | "md" | "lg";   // sm=24px, md=120px, lg=240px height
  className?: string;
};

// Fill navy  = "#1e2e4f"
// Fill silver = "#dcdcda"
// Viewbox originale: 2424.24 1800.33
// Usa i path esatti dall'SVG brand — non semplificarli
```

### `<Tag>`

```tsx
// Pill testuale per i servizi
<span className="font-body text-[11px] font-500 uppercase tracking-[0.10em]
                 border border-[var(--border)] text-muted
                 px-3 py-1.5 transition-colors duration-200
                 group-hover:border-navy/20">
  {children}
</span>
```

### `<SectionHeader>`

```tsx
// Usato in ogni sezione tranne Hero e LoadingScreen
// Accetta: index ("01"), label, heading (con HTML per <em>), subtext?, cta?
// whileInView: opacity 0→1, y 24→0, duration 0.9s, ease [0.25,0.1,0.25,1], once

// heading supporta tag <em>: "Cosa facciamo <em>per te</em>"
// <em> dentro heading: font-display italic (stessa size del H2)
// Variante light (su cream): text-navy
// Variante dark (su navy): text-silver
```

### `<GradientBorder>`

```tsx
// HOC che aggiunge un bordo gradiente animato su hover
// Implementazione: position relative, overflow hidden
// ::before assoluto con gradient background, opacity 0→1 on hover, z-0
// Contenuto inner: position relative, z-10, background eredita dal parent
// Usato su: bottoni CTA principali, hover su servizi
// Gradiente: linear-gradient(135deg, #1e2e4f, #2e4a7a, #8a9db5)
```

### `<CustomCursor>`

```tsx
// Solo desktop (pointer: fine)
// dot: 6px × 6px, bg navy/70, border-radius 50%, z-[9998]
// ring: 30px × 30px, border 1.5px navy/25, border-radius 50%, z-[9997]
// Lag: dot segue il mouse direttamente, ring con lerp factor 0.12
// Su hover a/button: ring → 48px, border-color navy/60
// body { cursor: none } quando il componente è montato
// Smonta automaticamente se window.matchMedia("(pointer: coarse)").matches
```

---

## 5. Sezioni

---

### 5.1 LoadingScreen

Full-screen `fixed inset-0 z-[9999] bg-[var(--bg-dark)]`.
Counter `0 → 100` via `requestAnimationFrame`, completamento in **2700ms**.

**Layout:**
- Top-left: `"ANNALYTICS"` — font-body, text-xs, text-muted, uppercase, tracking-[0.35em]. Framer: y -16→0, opacity 0→1.
- Top-right: anno corrente — font-body, text-xs, text-muted.
- Centro: parole rotanti `["Dati.", "Algoritmi.", "Soluzioni."]` ogni 900ms.
  `AnimatePresence mode="wait"`, y 16→0→-16, opacity 0→1→0, duration 0.35s.
  Font: font-display italic, `text-5xl md:text-7xl`, text-silver/70.
- Bottom-right: counter — font-display, `text-8xl md:text-[9rem]`, text-silver, tabular-nums.
  Formato: `String(count).padStart(3, "0")`.
- Bottom progress bar: `h-[1.5px] bg-[var(--border-dark)]`.
  Inner: gradient `var(--gradient)`, `transform-origin: left`, `scaleX(count/100)`.

**Al completamento:** delay 350ms → `onComplete()` → unmount con `opacity 0, duration 0.5s`.

---

### 5.2 Navbar

`fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-4`.

**Inner pill:**
`inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-white/80 backdrop-blur-xl px-2 py-1.5`.
Transizione a `shadow-lg shadow-navy/8` quando `scrollY > 80`.

**Contenuto:**
1. Logo: `<AnnalyticLogo variant="navy" size="sm" />` — scala 1.08 su hover, cursor none.
2. Divider: `w-px h-4 bg-[var(--border)] mx-1` (hidden su mobile)
3. Nav links `["Home", "Servizi", "Processo", "Contatti"]`:
   font-body, text-sm, font-400, rounded-full, px-4 py-2.
   Attivo: `text-navy bg-navy/8`.
   Inattivo: `text-muted hover:text-navy hover:bg-navy/5`.
   Click → `scrollTo(id)` smooth.
4. Divider
5. `"Analisi gratuita ↗"` — `<GradientBorder>`, font-body text-sm font-600, px-4 py-2, rounded-full.
   Click → scroll a `#contatti`.

**Mobile:** nasconde link 3 e dividers, mostra solo logo + "Analisi gratuita".

---

### 5.3 Hero

`min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-cream`.

**Background:**
```tsx
// Layer 1: griglia geometrica sottile (CSS, no JS)
// background-image: linear-gradient(var(--border) 1px, transparent 1px),
//                   linear-gradient(90deg, var(--border) 1px, transparent 1px)
// background-size: 56px 56px

// Layer 2: orb luminoso navy (div assoluto, GSAP)
// Posizione: top-right, -100px outside viewport
// 500px × 500px, border-radius 50%
// background: radial-gradient(circle at 40% 40%, rgba(30,46,79,0.18), transparent 65%)
// GSAP: gsap.to(orbRef, { x:30, y:-25, duration:9, ease:"sine.inOut", yoyo:true, repeat:-1 })

// Layer 3: fade bottom
// h-48 bg-gradient-to-t from-cream to-transparent, absolute bottom-0
```

**Contenuto** (`relative z-10 text-center max-w-4xl mx-auto px-6`):

```tsx
// Eyebrow — .blur-in
<p className="font-body text-xs font-500 uppercase tracking-[0.35em] text-muted mb-12">
  Data Intelligence · Italia
</p>

// Headline — .name-reveal
<h1 className="font-display font-light text-6xl md:text-8xl lg:text-[7.5rem]
               leading-[0.94] tracking-[-0.03em] text-navy mb-8">
  Dati che<br />
  fanno la<br />
  <AnimatePresence mode="wait">
    <motion.em key={roleIndex}
      initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }}
      className="font-display italic font-light not-italic">
      {role}
    </motion.em>
  </AnimatePresence>
</h1>
// roles: ["differenza.", "crescita.", "chiarezza.", "svolta."] — ciclo ogni 2.2s

// Sottotitolo — .blur-in
<p className="font-body font-light text-base text-muted max-w-lg mx-auto mb-14 leading-relaxed">
  Trasformiamo i dati della tua azienda in decisioni concrete —
  dashboard intelligenti, previsioni di vendita, ottimizzazione operativa.
</p>

// CTA — .hero-cta
<div className="flex items-center justify-center gap-4 flex-wrap">
  <GradientBorder>
    <button className="font-body font-600 text-sm uppercase tracking-[0.1em]
                       bg-navy text-silver px-8 py-4 hover:bg-navy-deep transition-colors">
      Analisi gratuita
    </button>
  </GradientBorder>
  <button className="font-body font-500 text-sm uppercase tracking-[0.1em]
                     border border-[var(--border)] text-navy px-8 py-4
                     hover:border-navy/40 transition-colors">
    Scopri i servizi
  </button>
</div>
```

**GSAP Timeline** (eseguita dopo LoadingScreen complete):
```ts
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
tl.from(".name-reveal", { opacity:0, y:56, duration:1.3, delay:0.1 })
  .from(".blur-in",     { opacity:0, filter:"blur(10px)", y:18, duration:1.0, stagger:0.12 }, "-=0.8")
  .from(".hero-cta",    { opacity:0, y:16, duration:0.7 }, "-=0.5");
```

**Scroll indicator** (bottom-center, absolute):
```tsx
<div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
  <span className="font-body text-[10px] font-500 uppercase tracking-[0.28em] text-muted">Scroll</span>
  <div className="w-px h-9 bg-[var(--border)] relative overflow-hidden">
    <div className="absolute inset-0 bg-navy animate-scroll-down" />
  </div>
</div>
```

---

### 5.4 Servizi

`bg-white py-20 md:py-28`. Inner container standard.

**Header:** `<SectionHeader index="01" label="Servizi" heading="Cosa facciamo <em>per te</em>"
subtext="Soluzioni su misura che si integrano nei tuoi processi esistenti." />`.

**Lista servizi** (`flex flex-col divide-y divide-[var(--border)]`):

Ogni riga — Framer Motion `whileInView`, stagger 0.08s, y 20→0, opacity 0→1:
```tsx
<motion.div className="grid grid-cols-[56px_1.2fr_2fr_auto] gap-6 md:gap-10 py-8 md:py-9
                       group relative cursor-default transition-colors duration-300
                       hover:bg-cream/60">
  {/* Linea sinistra animata su hover */}
  <div className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-navy
                  scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />

  <span className="font-body text-xs text-muted tabular-nums pt-1.5 pl-1">00{n}</span>

  <h3 className="font-display text-xl md:text-2xl text-navy font-400 self-start pt-0.5 leading-snug">
    {nome}
  </h3>

  <p className="font-body font-light text-sm text-muted leading-relaxed">
    {descrizione}  {/* testi da content.ts */}
  </p>

  <div className="flex flex-wrap gap-2 justify-end items-start pt-1">
    {tags.map(t => <Tag key={t}>{t}</Tag>)}
  </div>
</motion.div>
```

**Mobile** (`< md`): griglia → `grid-cols-1`, numero nascosto, desc sotto il titolo, tag in fondo.

---

### 5.5 Processo

`bg-cream py-20 md:py-28 border-t border-b border-[var(--border)]`.

**Header:** `<SectionHeader index="02" label="Processo" heading="Dal dato alla <em>decisione</em>" />`.

**4 step** (`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-[var(--border)]`):

Ogni step — Framer Motion stagger 0.14s:
```tsx
<motion.div className="border-r border-[var(--border)] px-8 md:px-10 py-2 md:py-0">
  <div className="font-display text-[5rem] md:text-[6rem] font-light
                  text-[var(--border)] leading-none mb-8 select-none">
    {num}  {/* "01", "02" ... */}
  </div>
  <h3 className="font-display text-xl text-navy font-400 mb-3">{titolo}</h3>
  <p  className="font-body font-light text-sm text-muted leading-relaxed">{desc}</p>
</motion.div>
```

---

### 5.6 Identità

`bg-navy grid grid-cols-1 lg:grid-cols-2` — NO padding esterno, full-bleed.

**Colonna sinistra** (visual):
`flex flex-col items-center justify-center gap-14 p-16 lg:p-20 border-b lg:border-b-0 lg:border-r border-[var(--border-dark)]`.

```tsx
<AnnalyticLogo variant="silver" size="lg" className="w-full max-w-[260px]" />

{/* Mini-stat grid 2×2 */}
<div className="grid grid-cols-2 gap-px bg-[var(--border-dark)] w-full">
  {[
    { num: "PMI",  label: "Focus principale" },
    { num: "100%", label: "Su misura" },
    { num: "IT",   label: "Made in Italy" },
    { num: "∞",    label: "Evoluzione continua" },
  ].map(s => (
    <div key={s.label} className="bg-navy px-6 py-5">
      <p className="font-display text-2xl text-silver font-light mb-1">{s.num}</p>
      <p className="font-body text-[11px] font-500 uppercase tracking-[0.14em] text-[var(--muted-light)]">
        {s.label}
      </p>
    </div>
  ))}
</div>
```

**Colonna destra** (testo):
`flex flex-col justify-center p-12 md:p-16 lg:p-20`.

```tsx
// Framer Motion: x 32→0, opacity 0→1, duration 1s, whileInView once

// Eyebrow
<p className="font-body text-[11px] font-500 uppercase tracking-[0.22em] text-[var(--muted-light)] mb-6
              flex items-center gap-3">
  <span className="w-6 h-px bg-[var(--border-dark)]" />
  04 — Identità
</p>

// Titolo
<h2 className="font-display font-light text-3xl md:text-4xl lg:text-5xl
               text-silver leading-[1.12] tracking-tight mb-7">
  Chi siamo e cosa<br />
  <em className="font-display italic">ci distingue</em>
</h2>

// 3 paragrafi da content.ts
<p className="font-body font-light text-sm text-[var(--muted-light)] leading-[1.9] mb-4">
  {paragrafo}
</p>

// Divider
<div className="w-8 h-px bg-[var(--border-dark)] my-7" />

// Pills
<div className="flex flex-wrap gap-2">
  {pills.map(p => (
    <span key={p} className="font-body text-[11px] font-500 uppercase tracking-[0.12em]
                              border border-[var(--border-dark)] text-[var(--muted-light)]
                              px-4 py-2 transition-colors hover:border-silver/30 hover:text-silver">
      {p}
    </span>
  ))}
</div>
```

---

### 5.7 Form di Contatto

`bg-cream py-20 md:py-28 border-t border-[var(--border)]`.

**Header:** `<SectionHeader index="05" label="Contatti" heading="Parliamo dei <em>tuoi dati</em>"
subtext="Prima analisi gratuita. Rispondiamo entro 24 ore." variant="light" />`.

**Grid** `grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 items-start`:

**Sinistra:**
```tsx
<h3 className="font-display font-light text-2xl md:text-3xl text-navy leading-snug mb-5">
  Prima analisi<br /><em className="italic">gratuita e senza impegno</em>
</h3>
<p className="font-body font-light text-sm text-muted leading-relaxed mb-10">
  {testo da content.ts}
</p>
// Contatti: email, telefono, LinkedIn, Instagram
// Label: font-body text-[10px] font-500 uppercase tracking-[0.18em] text-muted/70
// Value: font-body text-sm font-400 text-navy, anchor con hover:underline
```

**Destra — Form:**
```tsx
<form action="https://formspree.io/f/XXXXXXXX" method="POST"
      className="flex flex-col gap-4">

  {/* Ogni Field usa il componente <Field> */}
  <div className="grid grid-cols-2 gap-4">
    <Field label="Nome e Cognome *" name="nome" required />
    <Field label="Azienda"          name="azienda" />
  </div>
  <div className="grid grid-cols-2 gap-4">
    <Field label="Email *"    name="email"    type="email" required />
    <Field label="Telefono"   name="telefono" type="tel" />
  </div>
  <Field label="Servizio di interesse" name="servizio" type="select"
    options={["Data Analytics","Dashboard Intelligenti","Previsioni AI",
              "Automazioni","Ottimizzazione Ordini","Consulenza Strategica","Non lo so ancora"]} />
  <Field label="Descrivi la tua situazione *" name="messaggio" type="textarea" required rows={5} />
  <Field label="Privacy *" name="privacy" type="checkbox" required>
    Ho letto e accetto la <a href="/privacy" className="underline">privacy policy</a>.
  </Field>

  <button type="submit"
    className="font-body font-600 text-xs uppercase tracking-[0.12em]
               bg-navy text-silver px-8 py-4 self-start
               hover:bg-navy-deep transition-colors duration-200">
    Invia messaggio
  </button>
  {/* Success/error states: fade-in box con border-l-2 */}
</form>
```

**`<Field>` component** — stile unificato per tutti i tipi:
```tsx
// Input/Textarea: bg-white border border-[var(--border)] focus:border-navy/30
//                font-body text-sm text-ink py-4 px-5 outline-none rounded-none
//                placeholder:text-muted/50 transition-colors duration-200
// Label: font-body text-[10px] font-500 uppercase tracking-[0.14em] text-muted/70 mb-1.5
// Select: stessa base + appearance-none, chevron custom SVG navy
// Checkbox: accent-color navy, label inline font-body text-xs text-muted/70
```

**Submit asincrono con Formspree:**
```ts
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus("loading");
  const res = await fetch(action, {
    method: "POST", body: new FormData(e.target as HTMLFormElement),
    headers: { Accept: "application/json" }
  });
  setStatus(res.ok ? "success" : "error");
};
// loading: bottone disabled + "Invio in corso…"
// success: box navy/8 border-l-2 border-navy, testo "✓ Messaggio inviato. Risponderemo entro 24 ore."
// error:   box red/8  border-l-2 border-red-400, testo "Errore — riprova o scrivi a info@annalytics.it"
```

**Animazione form**: ogni `<Field>` entra con Framer Motion stagger 0.06s, y 14→0, opacity 0→1, `whileInView once`.

---

### 5.8 Footer

`bg-navy pt-20 pb-10 overflow-hidden relative`.

**Pattern sfondo:**
```css
/* Puntini sottilissimi su navy */
background-image: radial-gradient(circle, rgba(220,220,218,0.04) 1px, transparent 1px);
background-size: 22px 22px;
```

**GSAP Marquee:**
```ts
// Testo: "DATI · ALGORITMI · SOLUZIONI · ANNALYTICS · " × 10
// font-display italic, text-4xl md:text-6xl, text-silver/8, uppercase, whitespace-nowrap
// gsap.to(ref, { xPercent: -50, duration: 55, ease: "none", repeat: -1 })
```

**CTA centrale** (`relative z-10 text-center mb-24`):
```tsx
<p className="font-body text-[11px] font-500 uppercase tracking-[0.22em] text-[var(--muted-light)] mb-7">
  05 — Inizia ora
</p>
<h2 className="font-display font-light text-5xl md:text-7xl text-silver leading-[0.95]
               tracking-tight mb-6">
  Trasforma i tuoi dati<br />
  in <em className="italic">risultati concreti</em>
</h2>
<p className="font-body font-light text-sm text-[var(--muted-light)] mb-10 max-w-sm mx-auto leading-relaxed">
  Prima analisi gratuita. Senza vincoli.
</p>
<GradientBorder>
  <a href="#contatti" className="font-body font-600 text-xs uppercase tracking-[0.12em]
                                  bg-silver text-navy px-10 py-4 block
                                  hover:bg-white transition-colors">
    Prenota l'analisi gratuita ↗
  </a>
</GradientBorder>
```

**Footer bar** (`flex items-center justify-between border-t border-[var(--border-dark)] pt-8 mt-8`):
```tsx
<AnnalyticLogo variant="silver" size="sm" />

<nav className="hidden md:flex gap-7">
  {["Servizi","Processo","Identità","Contatti"].map(l => (
    <button key={l} onClick={() => scrollTo(l.toLowerCase())}
      className="font-body text-[11px] font-500 uppercase tracking-[0.1em]
                 text-[var(--muted-light)] hover:text-silver transition-colors">
      {l}
    </button>
  ))}
</nav>

<p className="font-body text-[11px] text-[var(--muted-light)]/50 text-right leading-relaxed">
  © 2025 Annalytics<br />P.IVA 04600161024
</p>
```

---

## 6. Dati — `src/data/content.ts`

```ts
// NON inventare testi — usare esattamente questi

export const HERO_ROLES = ["differenza.", "crescita.", "chiarezza.", "svolta."];

export const SERVICES = [
  {
    id: "001", name: "Data Analytics",
    tags: ["KPI", "Report", "Insight"],
    desc: "Trasformiamo i dati grezzi della tua azienda in informazioni azionabili. Analizziamo vendite, comportamenti, flussi operativi e KPI per scoprire pattern nascosti, sprechi non visibili e opportunità di crescita. Ogni analisi è contestualizzata al tuo settore e ai tuoi obiettivi — non report standard, ma letture su misura che supportano decisioni concrete.",
  },
  {
    id: "002", name: "Dashboard Intelligenti",
    tags: ["Real-time", "BI", "Custom"],
    desc: "Progettiamo interfacce interattive che aggregano in un unico punto tutti i dati che contano — vendite, magazzino, produzione, clienti. Aggiornate in tempo reale, accessibili da qualsiasi dispositivo, progettate per essere capite al primo sguardo. Niente tabelle incomprensibili: solo le metriche giuste, visualizzate nel modo più chiaro per il tuo team.",
  },
  {
    id: "003", name: "Previsioni AI",
    tags: ["ML", "Forecast", "Algoritmi"],
    desc: "Utilizziamo modelli di machine learning calibrati sui tuoi dati storici per prevedere vendite future, picchi di domanda e fabbisogni di magazzino. Smetterai di reagire agli eventi e inizierai ad anticiparli. I nostri algoritmi si aggiornano continuamente e migliorano nel tempo, diventando sempre più precisi man mano che raccolgono dati sulla tua realtà.",
  },
  {
    id: "004", name: "Automazioni",
    tags: ["Workflow", "API", "Integrazione"],
    desc: "Eliminiamo le attività ripetitive che consumano tempo senza creare valore. Dall'aggiornamento automatico dei report alla sincronizzazione tra gestionali e fogli di calcolo, fino all'invio di alert intelligenti quando un KPI supera una soglia critica. Ogni automazione viene progettata attorno ai tuoi flussi esistenti, senza stravolgere i processi che già funzionano.",
  },
  {
    id: "005", name: "Ottimizzazione Ordini",
    tags: ["Supply Chain", "Inventory"],
    desc: "Sviluppiamo algoritmi che calcolano il momento e la quantità ottimale per ogni ordine ai fornitori, bilanciando costi di stoccaggio, rischio di rottura stock e variabilità della domanda. Il risultato: meno capitale immobilizzato in magazzino, meno emergenze, meno sprechi. Un sistema che si adatta automaticamente ai cambiamenti stagionali e di mercato.",
  },
  {
    id: "006", name: "Consulenza Strategica",
    tags: ["Strategia", "Roadmap"],
    desc: "Prima di scrivere una riga di codice, capiamo a fondo la tua azienda. Ti affianchiamo nell'identificare le aree dove i dati possono fare la differenza, nel definire una roadmap realistica e nel costruire una cultura data-driven nel tuo team. Non vendiamo soluzioni preconfezionate: ogni progetto parte da un ascolto genuino della tua realtà operativa.",
  },
];

export const PROCESS_STEPS = [
  { num: "01", title: "Analisi",          desc: "Mappiamo i tuoi flussi di dati, identifichiamo le fonti e i colli di bottiglia operativi." },
  { num: "02", title: "Progettazione",    desc: "Progettiamo architettura dati e algoritmi calibrati sulla tua realtà aziendale." },
  { num: "03", title: "Implementazione",  desc: "Sviluppiamo e integriamo le soluzioni nei tuoi sistemi esistenti, senza interruzioni." },
  { num: "04", title: "Evoluzione",       desc: "Monitoriamo i risultati e ottimizziamo continuamente per massimizzare il ROI nel tempo." },
];

export const IDENTITY_PARAGRAPHS = [
  "Annalytics nasce dalla convinzione che ogni azienda — grande o piccola — meriti di prendere decisioni basate su dati reali, non su intuizioni o fogli Excel disordinati.",
  "Lavoriamo fianco a fianco con imprenditori e responsabili operativi che vogliono capire davvero cosa succede nella loro azienda: dove si perde valore, dove si può crescere, e come anticipare i cambiamenti invece di subirli.",
  "Il nostro approccio combina rigore analitico e semplicità operativa. Non costruiamo sistemi complicati che nessuno userà: costruiamo strumenti che il tuo team vuole usare, perché rendono il lavoro più semplice e le decisioni più sicure.",
];

export const IDENTITY_PILLS = ["Data-Driven", "PMI & Aziende", "Made in Italy", "Su misura", "No lock-in"];

export const CONTACTS = {
  email:    "info@annalytics.it",
  phone:    "+39 366 736 8858",
  pec:      "annalytics@pec.it",
  linkedin: "https://www.linkedin.com/company/annalytics-ai",
  instagram:"https://www.instagram.com/annalytics.it",
  vat:      "P.IVA 04600161024",
};
```

---

## 7. SEO — `index.html`

```html
<title>Annalytics — Dati. Algoritmi. Soluzioni.</title>
<meta name="description"
  content="Annalytics trasforma i dati aziendali in decisioni concrete.
           Dashboard intelligenti, previsioni AI, automazioni su misura.
           Prima analisi gratuita." />
<meta name="author" content="Annalytics" />
<link rel="canonical" href="https://annalytics.it" />

<meta property="og:title"       content="Annalytics — Dati. Algoritmi. Soluzioni." />
<meta property="og:description" content="Trasformiamo i dati della tua azienda in decisioni concrete." />
<meta property="og:url"         content="https://annalytics.it" />
<meta property="og:type"        content="website" />
<meta property="og:image"       content="https://annalytics.it/og-image.jpg" />

<meta name="robots" content="index, follow" />
<meta name="theme-color" content="#1e2e4f" />
```

---

## 8. Ordine di Build

```
1.  Setup + tailwind.config + globals.css (tokens, font, keyframes)
2.  src/data/content.ts — copia i testi esatti
3.  ui/AnnalyticLogo.tsx — SVG brand con varianti
4.  ui/Tag.tsx + ui/SectionHeader.tsx + ui/GradientBorder.tsx + ui/Field.tsx
5.  ui/CustomCursor.tsx + hooks/useReducedMotion.ts
6.  LoadingScreen.tsx
7.  Navbar.tsx
8.  Hero.tsx (prima statico, poi GSAP timeline)
9.  Servizi.tsx (Framer Motion whileInView)
10. Processo.tsx
11. Identita.tsx (full-navy, SVG logo grande)
12. ContattoForm.tsx (Field components + fetch Formspree)
13. Footer.tsx (GSAP marquee)
14. App.tsx — assembla tutto, gestisce isLoading state
15. Test mobile, prefers-reduced-motion, form end-to-end
16. Meta tag SEO + og:image 1200×630
```

---

## 9. Checklist pre-lancio

- [ ] Tutti i font usati rispettano la tabella 2.2 (nessun Cormorant su body text)
- [ ] Nessun colore hardcoded fuori dai token CSS/Tailwind
- [ ] `prefers-reduced-motion` disabilita tutte le animazioni
- [ ] Form invia email a info@annalytics.it (testare con email reale)
- [ ] Cursor custom scompare su touch (`pointer: coarse`)
- [ ] Loading screen non si rivede al refresh (solo al primo caricamento)
- [ ] Mobile: navbar mostra solo logo + CTA
- [ ] Mobile: griglia servizi → colonna singola
- [ ] HTTPS attivo (Formspree richiede HTTPS)
- [ ] PageSpeed mobile > 80
