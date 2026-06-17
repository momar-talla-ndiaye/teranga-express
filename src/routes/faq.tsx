import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ · Téranga Express" },
      { name: "description", content: "Questions fréquentes : réservation, paiement Wave / Orange Money, bagages, annulation." },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: Page,
});

type QA = { q: { fr: string; en: string }; a: { fr: React.ReactNode; en: React.ReactNode } };

const items: QA[] = [
  {
    q: { fr: "Comment réserver mon billet ?", en: "How do I book my ticket?" },
    a: {
      fr: <>Utilisez le moteur de recherche sur la page d'accueil pour trouver votre trajet, puis cliquez sur "Réserver sur WhatsApp". Notre équipe confirme votre place en quelques minutes au <a href="https://wa.me/221763159797" target="_blank" rel="noopener" className="underline hover:opacity-80">+221 76 315 97 97</a>.</>,
      en: <>Use the search engine on the home page to find your route, then click "Book via WhatsApp". Our team confirms your seat within minutes at <a href="https://wa.me/221763159797" target="_blank" rel="noopener" className="underline hover:opacity-80">+221 76 315 97 97</a>.</>,
    },
  },
  {
    q: { fr: "Quels moyens de paiement acceptez-vous ?", en: "Which payment methods do you accept?" },
    a: {
      fr: "Wave, Orange Money et espèces à l'agence de Scat Urbam. Le paiement en ligne par carte arrivera prochainement.",
      en: "Wave, Orange Money and cash at our Scat Urbam office. Online card payment is coming soon.",
    },
  },
  {
    q: { fr: "Quel est le poids de bagage autorisé ?", en: "What is the luggage allowance?" },
    a: {
      fr: "Un bagage de 20 kg en soute et un bagage à main de 5 kg inclus. Les bagages supplémentaires sont facturés à partir de 1 000 FCFA.",
      en: "One 20 kg hold bag and one 5 kg cabin bag included. Extra luggage charged from 1,000 FCFA.",
    },
  },
  {
    q: { fr: "Puis-je annuler ou modifier ma réservation ?", en: "Can I cancel or modify my booking?" },
    a: {
      fr: "Oui, jusqu'à 24h avant le départ sans frais. Entre 24h et 2h avant le départ : 25% de frais. Moins de 2h avant : non remboursable.",
      en: "Yes, up to 24h before departure free of charge. Between 24h and 2h before: 25% fee. Less than 2h before: non-refundable.",
    },
  },
  {
    q: { fr: "Les enfants paient-ils plein tarif ?", en: "Do children pay full fare?" },
    a: {
      fr: "Les enfants de moins de 4 ans voyagent gratuitement sur les genoux d'un adulte. De 4 à 11 ans : 50% du tarif. Au-delà : plein tarif.",
      en: "Children under 4 travel free on an adult's lap. Ages 4–11: 50% of the fare. Above: full fare.",
    },
  },
  {
    q: { fr: "Les bus sont-ils climatisés ?", en: "Are the coaches air-conditioned?" },
    a: {
      fr: "Oui, l'ensemble de notre flotte est climatisé, avec sièges inclinables et prises USB.",
      en: "Yes, our entire fleet is air-conditioned with reclining seats and USB sockets.",
    },
  },
  {
    q: { fr: "Faut-il un passeport pour voyager vers Bamako, Conakry, Banjul, Nouakchott ou Bissau ?", en: "Do I need a passport for Bamako, Conakry, Banjul, Nouakchott or Bissau?" },
    a: {
      fr: "Pour les ressortissants CEDEAO : carte d'identité biométrique acceptée. Pour Nouakchott (hors CEDEAO) : passeport en cours de validité obligatoire.",
      en: "ECOWAS nationals: biometric ID accepted. For Nouakchott (non-ECOWAS): valid passport required.",
    },
  },
];

function Page() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="bg-secondary pt-32 md:pt-40 pb-16">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <p className="eyebrow" style={{ color: "var(--baobab)" }}>{t("nav.faq")}</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-balance max-w-3xl">
            {lang === "fr" ? "Vos questions, nos réponses." : "Your questions, our answers."}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 md:px-10 py-16">
        <ul className="space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="bg-card border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-secondary/50"
                >
                  <span className="font-display text-lg md:text-xl">{it.q[lang]}</span>
                  <ChevronDown size={18} className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{it.a[lang]}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
