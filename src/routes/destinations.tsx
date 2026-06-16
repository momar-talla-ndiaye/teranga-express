import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { destinations, tripTypeLabel, type TripType } from "@/lib/data/destinations";
import { DestinationCard } from "@/components/site/DestinationCard";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations · Chikory Voyage" },
      { name: "description", content: "Notre catalogue de destinations sur mesure : Cyclades, Marrakech, Kyoto, Serengeti, Amalfi, Bali." },
      { property: "og:title", content: "Destinations · Chikory Voyage" },
      { property: "og:description", content: "Catalogue complet d'itinéraires confidentiels signés Chikory Voyage." },
      { property: "og:url", content: "/destinations" },
    ],
    links: [{ rel: "canonical", href: "/destinations" }],
  }),
  component: Page,
});

const regions = ["Toutes", "Europe", "Asie", "Afrique", "Amériques", "Océanie"] as const;
const types = ["Tous", "relax", "aventure", "culturel"] as const;
const budgets = [
  { label: "Tous budgets", min: 0, max: Infinity },
  { label: "Moins de 2 000 €", min: 0, max: 2000 },
  { label: "2 000 – 4 000 €", min: 2000, max: 4000 },
  { label: "4 000 – 6 000 €", min: 4000, max: 6000 },
  { label: "Plus de 6 000 €", min: 6000, max: Infinity },
];

function Page() {
  const [region, setRegion] = useState<(typeof regions)[number]>("Toutes");
  const [type, setType] = useState<(typeof types)[number]>("Tous");
  const [budgetIdx, setBudgetIdx] = useState(0);
  const [travelers, setTravelers] = useState(2);

  const filtered = useMemo(() => {
    const b = budgets[budgetIdx];
    return destinations.filter((d) => {
      if (region !== "Toutes" && d.region !== region) return false;
      if (type !== "Tous" && d.type !== type) return false;
      if (d.price < b.min || d.price > b.max) return false;
      return true;
    });
  }, [region, type, budgetIdx]);

  return (
    <>
      <section className="bg-secondary pt-40 md:pt-44 pb-20 md:pb-24">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>
            <span className="gold-rule mr-3 align-middle" /> Catalogue
          </p>
          <h1 className="mt-6 font-display text-5xl md:text-7xl text-balance max-w-4xl">
            Choisissez votre prochaine évasion.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Chacun de nos voyages est conçu pour être adapté : durée, hébergements, activités. Le catalogue n'est qu'un point de départ.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-border sticky top-20 bg-background/95 backdrop-blur-md z-30">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 py-5 flex flex-wrap items-center gap-x-8 gap-y-4">
          <FilterGroup label="Région" value={region} options={regions as unknown as string[]} onChange={(v) => setRegion(v as typeof region)} />
          <FilterGroup
            label="Type"
            value={type === "Tous" ? "Tous" : tripTypeLabel[type as TripType]}
            options={types.map((t) => (t === "Tous" ? "Tous" : tripTypeLabel[t as TripType]))}
            onChange={(label) => {
              if (label === "Tous") setType("Tous");
              else {
                const entry = (Object.entries(tripTypeLabel) as [TripType, string][]).find(([, v]) => v === label);
                if (entry) setType(entry[0]);
              }
            }}
          />
          <FilterGroup
            label="Budget"
            value={budgets[budgetIdx].label}
            options={budgets.map((b) => b.label)}
            onChange={(v) => setBudgetIdx(budgets.findIndex((b) => b.label === v))}
          />
          <label className="flex items-center gap-3 text-sm">
            <span className="eyebrow">Voyageurs</span>
            <input
              type="number"
              min={1}
              max={12}
              value={travelers}
              onChange={(e) => setTravelers(Number(e.target.value))}
              className="w-14 bg-transparent border-b border-border py-1 text-base text-center focus:outline-none focus:border-foreground"
            />
          </label>
          <div className="ml-auto text-sm text-muted-foreground">
            {filtered.length} voyage{filtered.length > 1 ? "s" : ""}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-20">
        {filtered.length === 0 ? (
          <p className="text-center py-20 text-muted-foreground">
            Aucun voyage ne correspond à ces critères. Élargissez votre recherche ou contactez-nous pour un sur-mesure.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
            {filtered.map((d) => <DestinationCard key={d.slug} d={d} />)}
          </div>
        )}
      </section>
    </>
  );
}

function FilterGroup({
  label, value, options, onChange,
}: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <label className="flex items-center gap-3 text-sm">
      <span className="eyebrow">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent border-b border-border py-1 pr-6 text-base focus:outline-none focus:border-foreground cursor-pointer"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
