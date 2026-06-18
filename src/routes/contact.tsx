import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Loader2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Téranga Express" },
      { name: "description", content: "Téranga Express — Dakar, Scat Urbam. WhatsApp +221 76 315 97 97." },
      { property: "og:title", content: "Contact · Téranga Express" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Page,
});

function Page() {
  const { t, lang } = useI18n();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const email = String(form.get("email") || "").trim()
      || `${(phone.replace(/\D/g, "") || "anon")}@noemail.teranga`;
    const message = String(form.get("message") || "").trim();

    const { error: dbErr } = await supabase.from("contact_messages").insert({
      name, email, phone: phone || null, message, status: "new",
    });

    setLoading(false);
    if (dbErr) {
      setError(lang === "fr" ? "Impossible d'enregistrer votre message. Réessayez." : "Could not save your message. Please try again.");
      return;
    }

    const text = `Bonjour Téranga Express,\n\nNom: ${name}\nTéléphone: ${phone}\n\n${message}`;
    window.open(`https://wa.me/221763159797?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
  };

  return (
    <>
      <section className="bg-secondary pt-32 md:pt-40 pb-16">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <p className="eyebrow" style={{ color: "var(--bougainvillier)" }}>{t("nav.contact")}</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-balance max-w-3xl">{t("contact.title")}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("contact.sub")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 md:px-10 py-16 grid lg:grid-cols-[1.3fr_1fr] gap-12">
        <div>
          {sent ? (
            <div className="bg-secondary rounded-xl p-12 text-center">
              <p className="eyebrow" style={{ color: "var(--baobab)" }}>WhatsApp</p>
              <h2 className="mt-3 font-display text-3xl">{lang === "fr" ? "Conversation ouverte." : "Chat opened."}</h2>
              <p className="mt-3 text-muted-foreground">{lang === "fr" ? "Continuez la discussion dans WhatsApp." : "Continue the conversation in WhatsApp."}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Field label={lang === "fr" ? "Nom complet" : "Full name"} name="name" required />
                <Field label={lang === "fr" ? "Téléphone" : "Phone"} name="phone" type="tel" required />
              </div>
              <Field label="Email" name="email" type="email" />
              <label className="block">
                <span className="eyebrow !text-[0.66rem] block mb-2">Message</span>
                <textarea
                  name="message"
                  rows={6}
                  required
                  className="w-full bg-transparent border border-border rounded-lg p-3 text-sm focus:outline-none focus:border-foreground resize-none"
                  placeholder={lang === "fr" ? "Votre trajet, date souhaitée, nombre de passagers…" : "Your route, preferred date, number of passengers…"}
                />
              </label>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={loading} className="inline-flex items-center gap-2 text-[0.78rem] tracking-[0.14em] uppercase font-semibold px-7 py-3.5 bg-sun-gradient text-white rounded-full disabled:opacity-60">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <MessageCircle size={16} />}
                {loading ? (lang === "fr" ? "Envoi…" : "Sending…") : (lang === "fr" ? "Envoyer sur WhatsApp" : "Send on WhatsApp")}
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-7">
          <Info icon={<MapPin size={18} />} title={t("contact.address")} color="var(--ocre)">
            Dakar, Scat Urbam<br />Sénégal
          </Info>
          <Info icon={<Phone size={18} />} title={t("contact.phone")} color="var(--baobab)">
            <a href="https://wa.me/221763159797" className="hover:underline">+221 76 315 97 97</a>
          </Info>
          <Info icon={<Mail size={18} />} title={t("contact.email")} color="var(--atlantique)">
            <a href="mailto:contact@teranga-express.sn" className="hover:underline">contact@teranga-express.sn</a>
          </Info>
          <Info icon={<Clock size={18} />} title={t("contact.hours")} color="var(--bougainvillier)">
            <span className="whitespace-pre-line">{t("contact.hours_value")}</span>
          </Info>
        </aside>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 md:px-10 pb-20">
        <div className="aspect-[21/9] rounded-xl overflow-hidden bg-muted border border-border">
          <iframe
            title="Plan Téranga Express Dakar Scat Urbam"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-17.470%2C14.720%2C-17.430%2C14.755&layer=mapnik&marker=14.738%2C-17.450"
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
      <span className="eyebrow !text-[0.66rem] block mb-2">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border-b border-border py-2.5 text-base focus:outline-none focus:border-foreground"
      />
    </label>
  );
}

function Info({ icon, title, color, children }: { icon: React.ReactNode; title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-white" style={{ background: color }}>{icon}</div>
      <div>
        <p className="eyebrow !text-[0.66rem] mb-1.5">{title}</p>
        <p className="text-base leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
