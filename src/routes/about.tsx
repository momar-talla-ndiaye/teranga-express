import { createFileRoute } from "@tanstack/react-router";
import { Bus, Heart, ShieldCheck, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import baobab from "@/assets/baobab.jpg";
import market from "@/assets/market.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos · Téranga Express" },
      { name: "description", content: "Une agence sénégalaise au service des voyageurs depuis le cœur de Dakar." },
      { property: "og:title", content: "À propos · Téranga Express" },
      { property: "og:image", content: baobab },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: Page,
});

function Page() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="bg-secondary pt-32 md:pt-40 pb-16">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <p className="eyebrow" style={{ color: "var(--ocre)" }}>{t("nav.about")}</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-balance max-w-3xl">{t("about.title")}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("about.sub")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 md:px-10 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow" style={{ color: "var(--bougainvillier)" }}>Téranga</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-balance">
            {lang === "fr" ? "L'hospitalité sénégalaise, sur la route." : "Senegalese hospitality, on the road."}
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            {lang === "fr"
              ? "Téranga Express est née d'une conviction simple : voyager entre les régions du Sénégal et les pays voisins doit être confortable, sûr et abordable. Depuis notre agence de Scat Urbam à Dakar, nous opérons une flotte moderne de cars climatisés conduits par des chauffeurs expérimentés."
              : "Téranga Express was born from a simple conviction: travelling between Senegal's regions and neighbouring countries should be comfortable, safe and affordable. From our Scat Urbam office in Dakar, we operate a modern fleet of air-conditioned coaches driven by experienced drivers."}
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {lang === "fr"
              ? "Chaque jour, nous relions les 14 régions du Sénégal et 5 capitales d'Afrique de l'Ouest, avec un objectif : que vous arriviez à destination reposé, à l'heure, et avec le sourire."
              : "Every day we connect Senegal's 14 regions and 5 West African capitals — so you arrive rested, on time, and with a smile."}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img src={baobab} alt="Baobab du Sénégal" loading="lazy" width={800} height={1000} className="rounded-xl object-cover aspect-[4/5] w-full" />
          <img src={market} alt="Marché coloré" loading="lazy" width={800} height={1000} className="rounded-xl object-cover aspect-[4/5] w-full mt-10" />
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <h2 className="font-display text-3xl md:text-4xl mb-10">{lang === "fr" ? "Nos valeurs" : "Our values"}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <ShieldCheck />, t: { fr: "Sécurité", en: "Safety" }, d: { fr: "Bus contrôlés, chauffeurs formés.", en: "Inspected coaches, trained drivers." }, c: "var(--baobab)" },
              { icon: <Bus />, t: { fr: "Ponctualité", en: "Punctuality" }, d: { fr: "Départs respectés, suivi en temps réel.", en: "On-time departures, real-time tracking." }, c: "var(--atlantique)" },
              { icon: <Heart />, t: { fr: "Téranga", en: "Hospitality" }, d: { fr: "Accueil chaleureux à bord et en agence.", en: "Warm welcome on board and in our office." }, c: "var(--bougainvillier)" },
              { icon: <Users />, t: { fr: "Proximité", en: "Proximity" }, d: { fr: "Une équipe joignable 7j/7 sur WhatsApp.", en: "Team reachable 7/7 on WhatsApp." }, c: "var(--ocre)" },
            ].map((v, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6">
                <div className="w-11 h-11 rounded-full flex items-center justify-center text-white" style={{ background: v.c }}>{v.icon}</div>
                <h3 className="mt-5 font-display text-xl">{v.t[lang]}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.d[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
