import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Chikory Voyage" },
      { name: "description", content: "Échangez avec un concepteur de voyage Chikory. Atelier Paris, 14 rue de Castiglione." },
      { property: "og:title", content: "Contact · Chikory Voyage" },
      { property: "og:description", content: "Atelier Paris, 14 rue de Castiglione. +33 1 42 60 88 00." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Page,
});

function Page() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="bg-secondary pt-40 md:pt-44 pb-20">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>
            <span className="gold-rule mr-3 align-middle" /> Prendre rendez-vous
          </p>
          <h1 className="mt-6 font-display text-5xl md:text-7xl text-balance max-w-3xl">
            Parlons de votre prochain voyage.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Notre équipe vous recontacte sous 24h ouvrées pour un premier échange offert et sans engagement.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-20 grid lg:grid-cols-[1.4fr_1fr] gap-16">
        <div>
          {sent ? (
            <div className="bg-secondary rounded-sm p-16 text-center">
              <p className="eyebrow" style={{ color: "var(--gold)" }}>Demande envoyée</p>
              <h2 className="mt-4 font-display text-4xl">Merci, à très bientôt.</h2>
              <p className="mt-4 text-muted-foreground">Un concepteur vous contactera sous 24h.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-8"
            >
              <div className="grid md:grid-cols-2 gap-8">
                <Field label="Prénom" name="firstName" required />
                <Field label="Nom" name="lastName" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Téléphone" name="phone" type="tel" />
              </div>

              <label className="block">
                <span className="eyebrow block mb-3">Sujet</span>
                <select className="w-full bg-transparent border-b border-border py-3 text-base focus:outline-none focus:border-foreground" defaultValue="">
                  <option value="" disabled>Choisir un sujet</option>
                  <option>Demande de voyage sur mesure</option>
                  <option>Renseignement sur une destination du catalogue</option>
                  <option>Voyage de noces</option>
                  <option>Voyage de groupe / entreprise</option>
                  <option>Autre</option>
                </select>
              </label>

              <label className="block">
                <span className="eyebrow block mb-3">Votre message</span>
                <textarea
                  rows={6}
                  required
                  className="w-full bg-transparent border-b border-border py-3 text-base focus:outline-none focus:border-foreground resize-none"
                  placeholder="Racontez-nous votre projet, vos envies, vos contraintes…"
                />
              </label>

              <label className="flex items-start gap-3 text-sm text-muted-foreground">
                <input type="checkbox" required className="mt-1 accent-foreground" />
                <span>
                  J'accepte que mes données soient utilisées pour me recontacter, conformément à notre politique de confidentialité.
                </span>
              </label>

              <button
                type="submit"
                className="text-[0.82rem] tracking-[0.22em] uppercase font-medium px-8 py-4 bg-primary text-primary-foreground rounded-full hover:bg-foreground transition-colors"
              >
                Envoyer ma demande
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-10 lg:pt-2">
          <Info icon={<MapPin size={18} />} title="Atelier Paris">
            14 rue de Castiglione<br />75001 Paris, France
          </Info>
          <Info icon={<Phone size={18} />} title="Téléphone">
            <a href="tel:+33142608800" className="hover:underline">+33 (0)1 42 60 88 00</a>
          </Info>
          <Info icon={<Mail size={18} />} title="Email">
            <a href="mailto:bonjour@chikory.com" className="hover:underline">bonjour@chikory.com</a>
          </Info>
          <Info icon={<Clock size={18} />} title="Horaires">
            Lundi – Vendredi · 10h – 19h<br />Samedi · 11h – 18h<br />Dimanche fermé
          </Info>
        </aside>
      </section>

      {/* Map */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 pb-24">
        <div className="aspect-[21/9] rounded-sm overflow-hidden bg-muted">
          <iframe
            title="Plan d'accès Chikory Voyage"
            src="https://www.openstreetmap.org/export/embed.html?bbox=2.327%2C48.864%2C2.331%2C48.867&layer=mapnik&marker=48.8655%2C2.329"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border-b border-border py-2.5 text-base focus:outline-none focus:border-foreground"
      />
    </label>
  );
}

function Info({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-5">
      <div className="w-10 h-10 shrink-0 rounded-full bg-secondary flex items-center justify-center" style={{ color: "var(--gold)" }}>{icon}</div>
      <div>
        <p className="eyebrow mb-2">{title}</p>
        <p className="text-base leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
