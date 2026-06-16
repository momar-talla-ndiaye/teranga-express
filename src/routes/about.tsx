import { createFileRoute, Link } from "@tanstack/react-router";
import aboutCraft from "@/assets/about-craft.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "L'agence · Chikory Voyage" },
      { name: "description", content: "Maison de voyage sur mesure depuis 2003. Notre vision du voyage et nos engagements." },
      { property: "og:title", content: "L'agence · Chikory Voyage" },
      { property: "og:description", content: "Maison de voyage sur mesure depuis 2003." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="bg-secondary pt-40 md:pt-44 pb-20">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 grid md:grid-cols-2 gap-16 items-end">
          <div>
            <p className="eyebrow" style={{ color: "var(--gold)" }}>
              <span className="gold-rule mr-3 align-middle" /> Notre maison
            </p>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[0.95] text-balance">
              Depuis 2003, une<br />certaine idée du voyage.
            </h1>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Chikory Voyage est une maison familiale, fondée par Inès Chikory à son retour du Caire. Notre conviction : un voyage ne se vend pas, il se compose, à plusieurs mains, dans une conversation patiente.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-24">
        <div className="img-zoom rounded-sm overflow-hidden mb-20">
          <img src={aboutCraft} alt="Carnet de voyage, boussole et carte du monde" width={1400} height={1000} loading="lazy" className="w-full h-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-6">Notre méthode</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Chaque voyage commence par un entretien d'écoute. Avant le devis, avant le catalogue. Nous prenons le temps de comprendre ce que vous cherchez vraiment — ce qui parfois prend plusieurs conversations.
            </p>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Notre réseau de correspondants locaux, dans 60 pays, partage notre exigence : hospitalité réelle, sourcing éthique, savoir-faire transmis.
            </p>
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-6">Nos engagements</h2>
            <ul className="space-y-5">
              {[
                ["Transparence", "Tous nos prix sont détaillés, sans frais cachés ni surprises."],
                ["Compensation carbone", "100 % des émissions de chaque voyage sont compensées par notre partenaire certifié Gold Standard."],
                ["Économie locale", "Au moins 70 % des dépenses d'un séjour reviennent à des acteurs locaux."],
                ["Disponibilité", "Un concepteur joignable 7j/7 pendant votre voyage."],
              ].map(([t, d]) => (
                <li key={t} className="border-b border-border pb-5">
                  <h3 className="font-display text-2xl">{t}</h3>
                  <p className="mt-2 text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 text-center max-w-2xl mx-auto">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>Une idée en tête ?</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Commençons par une conversation.</h2>
          <Link
            to="/contact"
            className="mt-8 inline-block text-[0.82rem] tracking-[0.22em] uppercase font-medium px-8 py-4 bg-primary text-primary-foreground rounded-full"
          >
            Nous écrire
          </Link>
        </div>
      </section>
    </>
  );
}
