import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { cities, routes, formatXOF, formatDuration, getCity, type City } from "@/lib/data/routes";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations · Téranga Express" },
      { name: "description", content: "14 régions du Sénégal et 5 capitales d'Afrique de l'Ouest desservies depuis Dakar." },
      { property: "og:title", content: "Destinations · Téranga Express" },
    ],
    links: [{ rel: "canonical", href: "/destinations" }],
  }),
  component: Page,
});

type Filter = "all" | "senegal" | "sousregion";

function Page() {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");

  const list = cities.filter((c) => filter === "all" || c.type === filter);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t("dest.filter_all") },
    { id: "senegal", label: t("dest.filter_senegal") },
    { id: "sousregion", label: t("dest.filter_sousregion") },
  ];

  return (
    <>
      <section className="bg-secondary pt-32 md:pt-40 pb-16">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <p className="eyebrow" style={{ color: "var(--bougainvillier)" }}>{t("nav.destinations")}</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-balance max-w-3xl">{t("dest.title")}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("dest.sub")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 md:px-10 py-12">
        <div className="flex gap-2 flex-wrap mb-8">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 text-xs font-semibold tracking-wide uppercase rounded-full border transition-colors ${
                filter === f.id ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-secondary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((c) => (
            <CityCard key={c.slug} city={c} lang={lang} />
          ))}
        </ul>
      </section>
    </>
  );
}

function CityCard({ city, lang }: { city: City; lang: "fr" | "en" }) {
  const rt = routes.find((r) => r.to === city.slug);
  return (
    <Link
      to="/tarifs"
      className="group block bg-card border border-border rounded-xl p-5 hover-lift"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow !text-[0.62rem] flex items-center gap-1.5" style={{ color: "var(--ocre)" }}>
            <MapPin size={11} /> Dakar → {city.name}
          </p>
          <h3 className="mt-2 font-display text-2xl">{city.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{city.region} · {city.countryName[lang]}</p>
        </div>
        <span className="text-[0.62rem] tracking-wider uppercase font-semibold px-2 py-1 rounded" style={{
          background: city.type === "senegal" ? "color-mix(in oklab, var(--baobab) 12%, transparent)" : "color-mix(in oklab, var(--atlantique) 14%, transparent)",
          color: city.type === "senegal" ? "var(--baobab)" : "var(--atlantique)",
        }}>
          {city.type === "senegal" ? "SN" : city.country}
        </span>
      </div>
      {rt && (
        <div className="mt-5 pt-4 border-t border-border flex items-end justify-between">
          <div>
            <p className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">{formatDuration(rt.durationMin, lang)}</p>
            <p className="font-display text-xl mt-0.5" style={{ color: "var(--bougainvillier)" }}>{formatXOF(rt.priceXOF)}</p>
          </div>
          <span className="text-xs font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Voir <ArrowRight size={12} />
          </span>
        </div>
      )}
    </Link>
  );
}
