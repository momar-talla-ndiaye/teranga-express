import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Mentions légales & confidentialité · Chikory Voyage" },
      { name: "description", content: "Mentions légales, RGPD et politique de cookies de Chikory Voyage." },
      { property: "og:url", content: "/legal" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/legal" }],
  }),
  component: Page,
});

function Page() {
  return (
    <article className="mx-auto max-w-3xl px-6 md:px-10 pt-36 md:pt-44 pb-24 space-y-12">
      <header>
        <p className="eyebrow" style={{ color: "var(--gold)" }}>Mentions légales</p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl">Confidentialité & informations légales</h1>
      </header>

      <section className="space-y-4">
        <h2 className="font-display text-3xl">Éditeur du site</h2>
        <p className="text-muted-foreground leading-relaxed">
          Chikory Voyage SAS — 14 rue de Castiglione, 75001 Paris. RCS Paris 812 345 678.
          Immatriculation Atout France IM075XXXXXX. Garantie financière : APST. Assurance RC Pro : Hiscox.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl">Données personnelles (RGPD)</h2>
        <p className="text-muted-foreground leading-relaxed">
          Les données collectées via nos formulaires sont utilisées uniquement pour traiter votre demande
          et organiser votre voyage. Elles ne sont jamais cédées à des tiers à des fins commerciales.
          Vous disposez d'un droit d'accès, de rectification et de suppression — écrivez-nous à
          <a href="mailto:rgpd@chikory.com" className="underline ml-1">rgpd@chikory.com</a>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl">Cookies</h2>
        <p className="text-muted-foreground leading-relaxed">
          Nous utilisons des cookies essentiels au bon fonctionnement du site et, avec votre consentement,
          des cookies de mesure d'audience anonymisés. Vous pouvez modifier vos préférences à tout moment
          en effaçant le stockage local de votre navigateur.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl">Sécurité des paiements</h2>
        <p className="text-muted-foreground leading-relaxed">
          Les transactions sont opérées via Stripe et PayPal — aucune donnée bancaire n'est stockée sur nos serveurs.
          Chiffrement TLS 1.3 de bout en bout, conformité PCI-DSS niveau 1.
        </p>
      </section>
    </article>
  );
}
