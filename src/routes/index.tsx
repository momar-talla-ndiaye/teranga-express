import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Bus, MapPinned, BadgePercent, ArrowRight } from "lucide-react";
import { SearchEngine } from "@/components/site/SearchEngine";
import { useI18n } from "@/lib/i18n";
import { cities, routes, formatXOF, formatDuration, getCity } from "@/lib/data/routes";
import heroBus from "@/assets/hero-bus.jpg";
import baobab from "@/assets/baobab.jpg";
import market from "@/assets/market.jpg";
import casamance from "@/assets/casamance.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Téranga Express — Réservez votre bus Sénégal & Afrique de l'Ouest" },
      { name: "description", content: "Réservation en ligne de bus depuis Dakar vers les 14 régions du Sénégal et 5 capitales voisines. Wave, Orange Money, WhatsApp 76 315 97 97." },
      { property: "og:title", content: "Téranga Express — Bus Sénégal & Afrique de l'Ouest" },
      { property: "og:image", content: heroBus },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const popularSlugs = ["saint-louis", "thies", "kaolack", "ziguinchor", "bamako", "nouakchott"];
const cityImage: Record<string, string> = {
  "saint-louis": market,
  "thies": baobab,
  "kaolack": market,
  "ziguinchor": casamance,
  "bamako": baobab,
  "nouakchott": baobab,
};

function Home() {
  const { t, lang } = useI18n();

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-end pb-10 md:pb-16">
        <img
          src={heroBus}
          alt="Car rapide sénégalais à Dakar"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 pattern-wax text-white pointer-events-none" />

        <div className="relative w-full mx-auto max-w-[1320px] px-5 md:px-10 pt-32">
          <div className="max-w-3xl text-white">
            <p className="eyebrow opacity-90 animate-fade-up" style={{ color: "var(--ocre)" }}>
              {t("hero.eyebrow")}
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance animate-fade-up">
              {t("hero.title")}
            </h1>
            <p className="mt-5 md:mt-7 text-base md:text-lg leading-relaxed opacity-90 max-w-2xl animate-fade-up">
              {t("hero.subtitle")}
            </p>
          </div>

          <div className="mt-8 md:mt-12 animate-fade-up">
            <SearchEngine />
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-[1320px] px-5 md:px-10 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-end mb-14">
          <div>
            <p className="eyebrow" style={{ color: "var(--ocre)" }}>{t("home.why")}</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance">
              Le bus qui vous rapproche de chez vous.
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed text-pretty">
            Depuis Dakar, nous opérons une flotte moderne reliant chaque jour les régions du Sénégal et les capitales voisines. Confort, sécurité, ponctualité — voilà notre engagement.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: <Shield />, k: "safety", color: "var(--baobab)" },
            { icon: <Bus />, k: "comfort", color: "var(--atlantique)" },
            { icon: <MapPinned />, k: "network", color: "var(--ocre)" },
            { icon: <BadgePercent />, k: "price", color: "var(--bougainvillier)" },
          ].map((f) => (
            <div key={f.k} className="bg-card border border-border rounded-xl p-6 hover-lift">
              <div className="w-11 h-11 rounded-full flex items-center justify-center text-white" style={{ background: f.color }}>
                {f.icon}
              </div>
              <h3 className="mt-5 font-display text-xl">{t(`home.why.${f.k}`)}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t(`home.why.${f.k}_d`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="eyebrow" style={{ color: "var(--bougainvillier)" }}>{t("home.popular")}</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">{t("home.popular_sub")}</h2>
            </div>
            <Link to="/destinations" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
              {t("nav.destinations")} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularSlugs.map((slug) => {
              const city = getCity(slug)!;
              const rt = routes.find((r) => r.to === slug)!;
              const details = [
                `Dakar → ${city.name}`,
                `${lang === "fr" ? "Durée" : "Duration"}: ${formatDuration(rt.durationMin, lang)}`,
                `${lang === "fr" ? "Tarif" : "Fare"}: ${formatXOF(rt.priceXOF)}`,
                `${lang === "fr" ? "Départs" : "Departures"}: ${rt.departures.join(", ")}`,
              ].join("\n");
              const waText = lang === "fr"
                ? `Bonjour Téranga Express,\n\nJe souhaite réserver un billet pour le trajet suivant :\n\n${details}\n\nMerci de confirmer la disponibilité.`
                : `Hello Téranga Express,\n\nI would like to book a ticket for the following route:\n\n${details}\n\nPlease confirm availability.`;
              const wa = `https://wa.me/221763159797?text=${encodeURIComponent(waText)}`;
              return (
                <div key={slug} className="group bg-card border border-border rounded-xl overflow-hidden hover-lift flex flex-col h-full">
                  <div className="img-zoom aspect-[4/3]">
                    <img src={cityImage[slug] ?? baobab} alt={city.name} loading="lazy" width={800} height={600} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <p className="eyebrow !text-[0.62rem]" style={{ color: "var(--ocre)" }}>
                          Dakar → {city.name}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl">{city.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{city.countryName[lang]}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-display text-xl" style={{ color: "var(--bougainvillier)" }}>{formatXOF(rt.priceXOF)}</p>
                        <p className="text-[0.7rem] text-muted-foreground">{formatDuration(rt.durationMin, lang)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="px-5 pb-5 flex items-center justify-between gap-3">
                    <Link to="/tarifs" className="text-xs font-semibold inline-flex items-center gap-1 hover:underline">
                      Voir <ArrowRight size={12} />
                    </Link>
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener"
                      className="text-[0.7rem] tracking-wide uppercase font-semibold px-3 py-1.5 rounded-full bg-sun-gradient text-white whitespace-nowrap"
                    >
                      {lang === "fr" ? "Réserver" : "Book"}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="bg-wax-gradient text-white py-14">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "14", l: { fr: "Régions du Sénégal", en: "Senegalese regions" } },
            { n: "5", l: { fr: "Pays desservis", en: "Countries served" } },
            { n: "19", l: { fr: "Villes au catalogue", en: "Cities in catalog" } },
            { n: "7j/7", l: { fr: "Service client", en: "Customer support" } },
          ].map((s, i) => (
            <div key={i}>
              <p className="font-display text-5xl md:text-6xl">{s.n}</p>
              <p className="mt-1 text-xs tracking-[0.15em] uppercase opacity-90">{s.l[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1320px] px-5 md:px-10 py-20 md:py-28 text-center">
        <p className="eyebrow" style={{ color: "var(--ocre)" }}>{lang === "fr" ? "Prêt à voyager ?" : "Ready to travel?"}</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance max-w-3xl mx-auto">
          {lang === "fr" ? "Réservez votre place en moins d'une minute sur WhatsApp." : "Book your seat in under a minute on WhatsApp."}
        </h2>
        <a
          href="https://wa.me/221763159797"
          target="_blank"
          rel="noopener"
          className="mt-8 inline-flex items-center gap-2 text-[0.82rem] tracking-[0.16em] uppercase font-semibold px-7 py-4 bg-sun-gradient text-white rounded-full hover:opacity-95"
        >
          WhatsApp · 76 315 97 97
        </a>
      </section>
    </>
  );
}
