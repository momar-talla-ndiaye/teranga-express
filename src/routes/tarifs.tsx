import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock, Search } from "lucide-react";
import { routes, getCity, formatXOF, formatDuration, cities } from "@/lib/data/routes";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/tarifs")({
  head: () => ({
    meta: [
      { title: "Tarifs & horaires · Téranga Express" },
      { name: "description", content: "Tous nos tarifs et horaires de bus depuis Dakar vers le Sénégal et l'Afrique de l'Ouest." },
      { property: "og:title", content: "Tarifs & horaires · Téranga Express" },
    ],
    links: [{ rel: "canonical", href: "/tarifs" }],
  }),
  component: Page,
});

type Sort = "price" | "duration" | "name";

function Page() {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");
  const [country, setCountry] = useState<"all" | "SN" | "intl">("all");
  const [sort, setSort] = useState<Sort>("price");

  const filtered = useMemo(() => {
    let arr = routes.slice();
    if (country !== "all") {
      arr = arr.filter((r) => {
        const c = getCity(r.to);
        return country === "SN" ? c?.country === "SN" : c?.country !== "SN";
      });
    }
    if (q.trim()) {
      const k = q.trim().toLowerCase();
      arr = arr.filter((r) => getCity(r.to)?.name.toLowerCase().includes(k));
    }
    arr.sort((a, b) => {
      if (sort === "price") return a.priceXOF - b.priceXOF;
      if (sort === "duration") return a.durationMin - b.durationMin;
      return (getCity(a.to)?.name ?? "").localeCompare(getCity(b.to)?.name ?? "");
    });
    return arr;
  }, [q, country, sort]);

  return (
    <>
      <section className="bg-secondary pt-32 md:pt-40 pb-16">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <p className="eyebrow" style={{ color: "var(--ocre)" }}>{t("nav.fares")}</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-balance max-w-3xl">{t("fares.title")}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("fares.sub")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 md:px-10 py-12">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8 items-center">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={lang === "fr" ? "Rechercher une ville…" : "Search a city…"}
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-border rounded-full bg-background focus:outline-none focus:border-foreground"
            />
          </div>
          <select value={country} onChange={(e) => setCountry(e.target.value as "all" | "SN" | "intl")} className="px-4 py-2.5 text-sm border border-border rounded-full bg-background">
            <option value="all">{t("dest.filter_all")}</option>
            <option value="SN">{t("dest.filter_senegal")}</option>
            <option value="intl">{t("dest.filter_sousregion")}</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="px-4 py-2.5 text-sm border border-border rounded-full bg-background">
            <option value="price">{t("fares.sort_price")}</option>
            <option value="duration">{t("fares.sort_duration")}</option>
            <option value="name">{t("fares.sort_name")}</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-card border border-border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-secondary text-secondary-foreground">
              <tr className="text-left">
                <th className="px-5 py-3 font-semibold">{lang === "fr" ? "Destination" : "Destination"}</th>
                <th className="px-5 py-3 font-semibold">{lang === "fr" ? "Pays" : "Country"}</th>
                <th className="px-5 py-3 font-semibold">{t("search.duration")}</th>
                <th className="px-5 py-3 font-semibold">{t("search.departures")}</th>
                <th className="px-5 py-3 font-semibold text-right">{lang === "fr" ? "Tarif" : "Fare"}</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => {
                const c = getCity(r.to)!;
                const stops = r.stops.length > 0 ? r.stops.map((s) => getCity(s)?.name).filter(Boolean).join(", ") : "";
                const details = [
                  `Dakar → ${c.name}`,
                  `${lang === "fr" ? "Durée" : "Duration"}: ${formatDuration(r.durationMin, lang)}`,
                  `${lang === "fr" ? "Tarif" : "Fare"}: ${formatXOF(r.priceXOF)}`,
                  `${lang === "fr" ? "Départs" : "Departures"}: ${r.departures.join(", ")}`,
                  stops ? `${lang === "fr" ? "Arrêts" : "Stops"}: ${stops}` : "",
                ].filter(Boolean).join("\n");
                const waText = lang === "fr"
                  ? `Bonjour Téranga Express,\n\nJe souhaite réserver un billet pour le trajet suivant :\n\n${details}\n\nMerci de confirmer la disponibilité.`
                  : `Hello Téranga Express,\n\nI would like to book a ticket for the following route:\n\n${details}\n\nPlease confirm availability.`;
                const wa = `https://wa.me/221763159797?text=${encodeURIComponent(waText)}`;
                return (
                  <tr key={i} className="border-t border-border hover:bg-secondary/50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-display text-lg">Dakar → {c.name}</p>
                      {r.stops.length > 0 && (
                        <p className="text-xs text-muted-foreground mt-0.5">via {r.stops.map((s) => getCity(s)?.name).join(", ")}</p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{c.countryName[lang]}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-muted-foreground"><Clock size={12} /> {formatDuration(r.durationMin, lang)}</span>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted-foreground">{r.departures.join(" · ")}</td>
                    <td className="px-5 py-4 text-right font-display text-lg" style={{ color: "var(--bougainvillier)" }}>{formatXOF(r.priceXOF)}</td>
                    <td className="px-5 py-4 text-right">
                      <a href={wa} target="_blank" rel="noopener" className="inline-flex text-[0.7rem] tracking-wide uppercase font-semibold px-3 py-2 rounded-full bg-sun-gradient text-white whitespace-nowrap">
                        {t("nav.book")}
                      </a>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">{lang === "fr" ? "Aucun trajet ne correspond." : "No matching route."}</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          {lang === "fr"
            ? `Tarifs indiqués par personne, hors bagage volumineux. ${cities.length} villes desservies. Sous réserve de disponibilité.`
            : `Per-person fares, excluding oversized luggage. ${cities.length} cities served. Subject to availability.`}
        </p>
      </section>
    </>
  );
}
