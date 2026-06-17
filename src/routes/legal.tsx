import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Mentions légales · Téranga Express" },
      { name: "description", content: "Mentions légales et conditions générales de Téranga Express." },
    ],
    links: [{ rel: "canonical", href: "/legal" }],
  }),
  component: Page,
});

function Page() {
  return (
    <article className="mx-auto max-w-3xl px-5 md:px-10 pt-32 md:pt-40 pb-20 prose-headings:font-display">
      <p className="eyebrow" style={{ color: "var(--ocre)" }}>Mentions légales</p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">Mentions légales & conditions générales</h1>

      <section className="mt-10 space-y-3">
        <h2 className="font-display text-2xl">Éditeur du site</h2>
        <p className="text-muted-foreground leading-relaxed">
          Téranga Express — Agence de transport interurbain.<br />
          Adresse : Dakar, Scat Urbam, Sénégal.<br />
          Téléphone / WhatsApp : <a href="https://wa.me/221763159797" target="_blank" rel="noopener" className="underline hover:opacity-80">+221 76 315 97 97</a>.<br />
          Email : contact@teranga-express.sn.
        </p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="font-display text-2xl">Conditions générales de vente</h2>
        <p className="text-muted-foreground leading-relaxed">
          La réservation d'un billet emporte acceptation pleine et entière des présentes conditions. Les tarifs sont indiqués en FCFA, par personne, et incluent un bagage en soute de 20 kg ainsi qu'un bagage à main de 5 kg. Le paiement s'effectue par Wave, Orange Money ou en espèces à l'agence.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          <strong>Annulation :</strong> remboursement intégral jusqu'à 24h avant le départ, 75% du tarif entre 24h et 2h, non remboursable en dessous. La modification d'une réservation est gratuite jusqu'à 24h avant le départ, sous réserve de disponibilité.
        </p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="font-display text-2xl">Données personnelles</h2>
        <p className="text-muted-foreground leading-relaxed">
          Les données collectées via le formulaire de contact sont utilisées uniquement pour répondre à vos demandes et organiser votre voyage. Aucune donnée n'est cédée à des tiers à des fins commerciales.
        </p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="font-display text-2xl">Responsabilité</h2>
        <p className="text-muted-foreground leading-relaxed">
          Téranga Express met tout en œuvre pour assurer la ponctualité de ses liaisons. En cas de retard ou d'annulation pour force majeure (intempéries, fermeture de frontière), la responsabilité de l'agence est limitée au remboursement du billet.
        </p>
      </section>
    </article>
  );
}
