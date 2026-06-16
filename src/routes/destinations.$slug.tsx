import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Star } from "lucide-react";
import { destinations, getDestination, tripTypeLabel } from "@/lib/data/destinations";
import { DestinationCard } from "@/components/site/DestinationCard";

export const Route = createFileRoute("/destinations/$slug")({
  loader: ({ params }) => {
    const d = getDestination(params.slug);
    if (!d) throw notFound();
    return d;
  },
  head: ({ loaderData }) => {
    const d = loaderData;
    if (!d) return { meta: [{ title: "Voyage · Chikory Voyage" }] };
    return {
      meta: [
        { title: `${d.name} · Chikory Voyage` },
        { name: "description", content: d.tagline },
        { property: "og:title", content: `${d.name} · ${d.country}` },
        { property: "og:description", content: d.tagline },
        { property: "og:type", content: "article" },
        { property: "og:image", content: d.image },
        { property: "og:url", content: `/destinations/${d.slug}` },
      ],
      links: [{ rel: "canonical", href: `/destinations/${d.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="pt-40 pb-20 text-center px-6">
      <p className="eyebrow" style={{ color: "var(--gold)" }}>Introuvable</p>
      <h1 className="mt-4 font-display text-5xl">Ce voyage n'existe plus.</h1>
      <Link to="/destinations" className="mt-8 inline-block underline underline-offset-4">Voir le catalogue</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="pt-40 pb-20 text-center px-6">
      <h1 className="font-display text-4xl">Erreur de chargement</h1>
    </div>
  ),
  component: Page,
});

function Page() {
  const d = Route.useLoaderData();
  const others = destinations.filter((x) => x.slug !== d.slug).slice(0, 3);
  const [step, setStep] = useState(0);
  const [travelers, setTravelers] = useState(2);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
        <img src={d.image} alt={`${d.name}, ${d.country}`} width={1200} height={1500} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative h-full mx-auto max-w-[1320px] px-6 md:px-10 flex flex-col justify-end pb-16" style={{ color: "var(--cream)" }}>
          <p className="eyebrow" style={{ color: "var(--gold)" }}>
            <span className="gold-rule mr-3 align-middle" /> {tripTypeLabel[d.type]} · {d.country}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] max-w-4xl text-balance">{d.name}</h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl opacity-90">{d.tagline}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-20 md:py-24 grid lg:grid-cols-[1.6fr_1fr] gap-16">
        {/* Left */}
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-border py-8 mb-12">
            {[
              ["Durée", d.duration],
              ["Saison", d.bestSeason],
              ["Voyageurs", d.groupSize],
              ["Note", `${d.rating}/5`],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="eyebrow mb-2">{k}</p>
                <p className="font-display text-xl leading-tight">{v}</p>
              </div>
            ))}
          </div>

          <h2 className="font-display text-4xl md:text-5xl mb-6">À propos du voyage</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">{d.description}</p>

          <h2 className="font-display text-4xl md:text-5xl mt-16 mb-8">Temps forts</h2>
          <ul className="space-y-4">
            {d.highlights.map((h) => (
              <li key={h} className="flex gap-4 items-start">
                <Star size={18} className="mt-1 shrink-0" style={{ color: "var(--gold)" }} fill="currentColor" />
                <span className="text-lg">{h}</span>
              </li>
            ))}
          </ul>

          <h2 className="font-display text-4xl md:text-5xl mt-16 mb-8">Itinéraire</h2>
          <ol className="space-y-8">
            {d.itinerary.map((it) => (
              <li key={it.day} className="grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr] gap-6 pb-8 border-b border-border last:border-0">
                <div>
                  <p className="font-display text-3xl" style={{ color: "var(--gold)" }}>{it.day}</p>
                </div>
                <div>
                  <h3 className="font-display text-2xl">{it.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{it.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid md:grid-cols-2 gap-10 mt-16">
            <div>
              <h3 className="font-display text-3xl mb-5">Inclus</h3>
              <ul className="space-y-3">
                {d.includes.map((i) => (
                  <li key={i} className="flex gap-3 items-start text-sm">
                    <Check size={16} className="mt-1 shrink-0" style={{ color: "var(--gold)" }} />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-3xl mb-5">Non inclus</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {d.excludes.map((i) => <li key={i}>· {i}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* Booking sidebar */}
        <aside className="lg:sticky lg:top-28 self-start bg-secondary rounded-sm p-8">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>À partir de</p>
          <p className="mt-2 font-display text-5xl" style={{ color: "var(--ocean-deep)" }}>
            {d.price.toLocaleString("fr-FR")} €
          </p>
          <p className="text-sm text-muted-foreground">par voyageur · base 2 personnes</p>

          {/* Multi-step form */}
          <div className="mt-8 space-y-5">
            <div className="flex gap-2">
              {["Profil", "Options", "Demande"].map((s, i) => (
                <div key={s} className="flex-1">
                  <div className="h-[2px] rounded-full transition-colors" style={{ background: i <= step ? "var(--gold)" : "var(--border)" }} />
                  <p className="mt-2 text-[0.65rem] tracking-[0.18em] uppercase text-muted-foreground">{s}</p>
                </div>
              ))}
            </div>

            {step === 0 && (
              <div className="space-y-4">
                <Input label="Nom complet" placeholder="Marie Dupont" type="text" />
                <Input label="Email" placeholder="vous@email.com" type="email" />
                <Input label="Téléphone" placeholder="+33" type="tel" />
                <label className="block">
                  <span className="eyebrow block mb-2">Voyageurs</span>
                  <input
                    type="number" min={1} max={12} value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full bg-transparent border-b border-foreground/30 py-2 text-base focus:outline-none focus:border-foreground"
                  />
                </label>
              </div>
            )}
            {step === 1 && (
              <div className="space-y-3">
                {[
                  "Vols privatisés en classe affaires",
                  "Surclassement suite",
                  "Chauffeur dédié toute la durée",
                  "Photographe de voyage (1 journée)",
                ].map((o) => (
                  <label key={o} className="flex items-start gap-3 text-sm cursor-pointer">
                    <input type="checkbox" className="mt-1 accent-foreground" />
                    {o}
                  </label>
                ))}
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <label className="block">
                  <span className="eyebrow block mb-2">Date de départ souhaitée</span>
                  <input type="date" className="w-full bg-transparent border-b border-foreground/30 py-2 text-base focus:outline-none focus:border-foreground" />
                </label>
                <label className="block">
                  <span className="eyebrow block mb-2">Vos envies</span>
                  <textarea rows={4} className="w-full bg-transparent border-b border-foreground/30 py-2 text-sm focus:outline-none focus:border-foreground resize-none" placeholder="Ce qui rendrait ce voyage parfait pour vous…" />
                </label>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Paiement sécurisé via Stripe ou PayPal après validation du devis. Aucun débit avant accord.
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              {step > 0 && (
                <button onClick={() => setStep((s) => s - 1)} className="text-[0.72rem] tracking-[0.2em] uppercase font-medium px-5 py-3 border border-foreground/40 rounded-full">
                  Retour
                </button>
              )}
              <button
                onClick={() => setStep((s) => Math.min(2, s + 1))}
                className="flex-1 text-[0.72rem] tracking-[0.2em] uppercase font-medium px-5 py-3 bg-primary text-primary-foreground rounded-full inline-flex items-center justify-center gap-2"
              >
                {step === 2 ? "Envoyer la demande" : "Continuer"}
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </aside>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 pb-24">
        <h2 className="font-display text-4xl md:text-5xl mb-12">D'autres évasions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {others.map((o) => <DestinationCard key={o.slug} d={o} />)}
        </div>
      </section>
    </>
  );
}

function Input({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      <input
        {...rest}
        className="w-full bg-transparent border-b border-foreground/30 py-2 text-base focus:outline-none focus:border-foreground"
      />
    </label>
  );
}
