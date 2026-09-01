import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import Field from "./ui/Field";
import NetworkBackground from "./ui/NetworkBackground";
import { CONTACTS, FORM_SERVICES } from "../data/content";

export default function ContattoForm() {
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      const data = await res.json();
      setStatus(res.ok && data.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contatti"
      className="relative py-20 md:py-28 px-6 md:px-12 lg:px-16"
      style={{ background: "var(--cream)", borderTop: "1px solid var(--border)" }}
    >
      <NetworkBackground variant="light" />
      <div className="relative z-10 max-w-[1100px] mx-auto">
        <SectionHeader
          index="06" label="Contatti"
          heading="Parliamo dei <em>tuoi dati</em>"
          subtext="Prima analisi gratuita. Rispondiamo entro 24 ore."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Sinistra */}
          <div>
            <h3 className="font-display font-light text-2xl md:text-3xl text-navy leading-snug mb-5">
              Prima analisi<br />
              <em className="italic">gratuita e senza impegno</em>
            </h3>
            <p className="font-body font-light text-sm text-muted leading-relaxed mb-10">
              Raccontaci la tua situazione in poche righe. Risponderemo entro 24 ore per fissare
              una chiamata conoscitiva di 30 minuti — senza pitch commerciali, solo ascolto.
            </p>
            <div className="flex flex-col gap-5">
              {[
                { lbl: "Email diretta", val: CONTACTS.email,     href: `mailto:${CONTACTS.email}` },
                { lbl: "PEC",           val: CONTACTS.pec,       href: `mailto:${CONTACTS.pec}` },
                { lbl: "Telefono",      val: CONTACTS.phone,     href: `tel:${CONTACTS.phone}` },
                { lbl: "LinkedIn",      val: "Annalytics AI",    href: CONTACTS.linkedin },
                { lbl: "Instagram",     val: "@annalytics.it",   href: CONTACTS.instagram },
              ].map(c => (
                <div key={c.lbl}>
                  <span className="font-body text-[10px] font-medium uppercase tracking-[0.18em] block mb-1"
                        style={{ color: "var(--silver-d)" }}>
                    {c.lbl}
                  </span>
                  <a href={c.href} target="_blank" rel="noreferrer"
                     className="font-body text-sm font-normal text-navy hover:text-muted transition-colors">
                    {c.val}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Destra — form */}
          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <input type="hidden" name="access_key" value="c39d6be8-b639-48ec-b12b-43eda1d07f33" />

            <div className="grid grid-cols-2 gap-4">
              <Field label="Nome e Cognome *" name="nome" placeholder="Mario Rossi" required />
              <Field label="Azienda"          name="azienda" placeholder="Nome azienda" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Email *"   name="email"    type="email" placeholder="mario@azienda.it" required />
              <Field label="Telefono"  name="telefono" type="tel"   placeholder="+39 …" />
            </div>
            <Field label="Servizio di interesse" name="servizio" type="select" options={FORM_SERVICES} />
            <Field
              label="Descrivi brevemente la tua situazione *"
              name="messaggio" type="textarea"
              placeholder="Es: gestiamo un magazzino con 200 referenze e abbiamo difficoltà a capire quando riordinare…"
              required rows={5}
            />
            <Field label="Privacy *" name="privacy" type="checkbox" required>
              Ho letto e accetto la{" "}
              <a href="#" className="underline text-navy">privacy policy</a>.
              {" "}I dati saranno trattati esclusivamente per rispondere alla tua richiesta.
            </Field>

            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              style={{ cursor: "none" }}
              className="font-body font-semibold text-xs uppercase tracking-[0.12em]
                         text-silver px-8 py-4 self-start rounded-none
                         border border-[rgba(255,255,255,0.15)] bg-[rgba(27,42,74,0.85)] backdrop-blur-[20px]
                         hover:bg-[rgba(20,29,48,0.92)] hover:-translate-y-[1px] transition-all duration-200
                         disabled:opacity-50"
            >
              {status === "loading" ? "Invio in corso…" : "Invia messaggio"}
            </button>

            {status === "success" && (
              <div className="p-5 font-body text-sm font-light text-navy"
                   style={{ background: "rgba(30,46,79,0.06)", borderLeft: "2px solid var(--navy)" }}>
                ✓ &nbsp;Messaggio inviato. Ti risponderemo entro 24 ore.
              </div>
            )}
            {status === "error" && (
              <div className="p-5 font-body text-sm font-light"
                   style={{ background: "rgba(220,50,50,0.06)", borderLeft: "2px solid #dc3232", color: "#dc3232" }}>
                Errore nell'invio — riprova o scrivi a{" "}
                <a href={`mailto:${CONTACTS.email}`} className="underline">{CONTACTS.email}</a>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}