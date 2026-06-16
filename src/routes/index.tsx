import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import heroImage from "@/assets/hero-maldives.jpg";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import aboutCraft from "@/assets/about-craft.jpg";
import { destinations } from "@/lib/data/destinations";
import { posts } from "@/lib/data/blog";
import { DestinationCard } from "@/components/site/DestinationCard";
import { QuickBooking } from "@/components/site/QuickBooking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chikory Voyage — Maison de voyage sur mesure" },
      {
        name: "description",
        content:
          "Composons votre prochain voyage : Cyclades, Marrakech, Kyoto, Serengeti. Itinéraires confidentiels signés Chikory Voyage.",
      },
      { property: "og:title", content: "Chikory Voyage — Maison de voyage sur mesure" },
      {
        property: "og:description",
        content: "Itinéraires confidentiels à travers les Cyclades, Kyoto, le Serengeti et plus encore.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const slides = [
  { image: destinations[0].image, name: destinations[0].name, country: destinations[0].country, slug: destinations[0].slug },
  { image: destinations[2].image, name: destinations[2].name, country: destinations[2].country, slug: destinations[2].slug },
  { image: destinations[3].image, name: destinations[3].name, country: destinations[3].country, slug: destinations[3].slug },
  { image: destinations[5].image, name: destinations[5].name, country: destinations[5].country, slug: destinations[5].slug },
];

function Home() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative h-screen min-h-[680px] w-full overflow-hidden">
        <img
          src={heroImage}
          alt="Lagon turquoise des Maldives à l'aube"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />

        <div className="relative h-full mx-auto max-w-[1320px] px-6 md:px-10 flex flex-col justify-end pb-32 md:pb-40" style={{ color: "var(--cream)" }}>
          <p className="eyebrow animate-fade-up" style={{ color: "var(--gold)", animationDelay: "0.2s" }}>
            <span className="gold-rule mr-3 align-middle" /> Maison de voyage · depuis 2003
          </p>
          <h1 className="mt-6 font-display font-normal text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] text-balance max-w-5xl animate-fade-up" style={{ animationDelay: "0.35s" }}>
            Le monde, composé<br />à votre mesure.
          </h1>
          <p className="mt-8 max-w-xl text-lg md:text-xl leading-relaxed opacity-90 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            Des itinéraires confidentiels, dessinés à la main, pour ceux qui voyagent autrement.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.65s" }}>
            <Link
              to="/destinations"
              className="group inline-flex items-center gap-3 text-[0.82rem] tracking-[0.22em] uppercase font-medium px-7 py-4 bg-gold-gradient rounded-full"
              style={{ color: "var(--ocean-deep)" }}
            >
              Explorer les destinations
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* booking */}
        <div className="absolute bottom-0 inset-x-0 translate-y-1/2 px-6 md:px-10 z-10">
          <div className="mx-auto max-w-[1320px]">
            <QuickBooking />
          </div>
        </div>
      </section>

      <div className="h-32 md:h-40" />

      {/* ───── Slider Destinations ───── */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow" style={{ color: "var(--gold)" }}>
              <span className="gold-rule mr-3 align-middle" /> Destinations populaires
            </p>
            <h2 className="mt-5 font-display text-5xl md:text-6xl text-balance max-w-2xl">
              Cinq continents, une exigence.
            </h2>
          </div>
          <Link to="/destinations" className="text-[0.78rem] tracking-[0.22em] uppercase font-medium inline-flex items-center gap-2 hover:gap-3 transition-all">
            Tout le catalogue <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-[1.6fr_1fr] gap-8 h-[560px]">
          <div className="relative overflow-hidden rounded-sm bg-muted">
            {slides.map((s, i) => (
              <div
                key={s.slug}
                className="absolute inset-0 transition-opacity duration-1000"
                style={{ opacity: i === active ? 1 : 0 }}
              >
                <img src={s.image} alt={s.name} width={1200} height={1500} loading={i === 0 ? "eager" : "lazy"} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-hero-overlay" />
                <div className="absolute bottom-0 inset-x-0 p-8 md:p-12" style={{ color: "var(--cream)" }}>
                  <p className="eyebrow" style={{ color: "var(--gold)" }}>{s.country}</p>
                  <h3 className="mt-3 font-display text-4xl md:text-5xl">{s.name}</h3>
                  <Link
                    to="/destinations/$slug"
                    params={{ slug: s.slug }}
                    className="mt-6 inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase border-b border-current pb-1"
                  >
                    Découvrir
                  </Link>
                </div>
              </div>
            ))}

            <div className="absolute top-6 right-6 flex flex-col gap-2 z-10">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Voir le slide ${i + 1}`}
                  className="w-8 h-[2px] transition-all"
                  style={{ background: i === active ? "var(--gold)" : "rgba(245,241,234,0.4)" }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-rows-2 gap-6">
            {destinations.slice(1, 3).map((d) => (
              <Link
                key={d.slug}
                to="/destinations/$slug"
                params={{ slug: d.slug }}
                className="img-zoom relative overflow-hidden rounded-sm bg-muted group"
              >
                <img src={d.image} alt={d.name} width={1200} height={1500} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-hero-overlay" />
                <div className="absolute bottom-0 inset-x-0 p-6" style={{ color: "var(--cream)" }}>
                  <p className="eyebrow" style={{ color: "var(--gold)" }}>{d.country}</p>
                  <h3 className="mt-2 font-display text-2xl">{d.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───── L'agence ───── */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <p className="eyebrow" style={{ color: "var(--gold)" }}>
              <span className="gold-rule mr-3 align-middle" /> L'art du voyage
            </p>
            <h2 className="mt-5 font-display text-5xl md:text-6xl text-balance">
              Un voyage ne s'improvise pas.<br />Il se compose.
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground max-w-lg">
              Chez Chikory, chaque itinéraire est dessiné par un concepteur dédié, après plusieurs entretiens. Nous travaillons avec un réseau de correspondants locaux triés sur le volet, dans plus de 60 pays.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-8">
              {[
                { v: "22", l: "Années d'expérience" },
                { v: "60+", l: "Pays couverts" },
                { v: "98%", l: "Clients satisfaits" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-5xl" style={{ color: "var(--ocean-deep)" }}>{s.v}</p>
                  <p className="mt-2 text-xs tracking-[0.18em] uppercase text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="mt-12 inline-flex items-center gap-3 text-[0.78rem] tracking-[0.22em] uppercase font-medium px-7 py-4 border border-foreground rounded-full hover:bg-foreground hover:text-background transition-colors"
            >
              Découvrir notre maison <ArrowRight size={14} />
            </Link>
          </div>
          <div className="order-1 md:order-2 img-zoom rounded-sm overflow-hidden">
            <img src={aboutCraft} alt="Carnet de voyage et boussole sur une carte ancienne" width={1400} height={1000} loading="lazy" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* ───── Catalogue full ───── */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-24 md:py-32">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>Le catalogue</p>
          <h2 className="mt-4 font-display text-5xl md:text-6xl text-balance">Offres du moment</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          {destinations.slice(0, 6).map((d) => (
            <DestinationCard key={d.slug} d={d} />
          ))}
        </div>
      </section>

      {/* ───── Témoignages ───── */}
      <section className="bg-primary text-primary-foreground py-24 md:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow" style={{ color: "var(--gold)" }}>Paroles de voyageurs</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl text-balance">
              Ils nous ont confié leurs rêves.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { img: testimonial1, name: "Hélène B.", trip: "Cyclades · août 2025", text: "Une attention au détail bouleversante. Notre concepteur a compris ce que nous cherchions avant même que nous le formulions." },
              { img: testimonial2, name: "Marc D.", trip: "Tanzanie · janvier 2026", text: "Le safari de notre vie. Guides exceptionnels, camps mobiles d'une qualité rare, organisation impeccable." },
              { img: testimonial3, name: "Camille L.", trip: "Japon · avril 2025", text: "Deux semaines hors du temps. Les ryokans, la cérémonie du thé privée, la rencontre avec un maître artisan — inoubliable." },
            ].map((t) => (
              <figure key={t.name} className="flex flex-col">
                <div className="flex gap-1 mb-5" style={{ color: "var(--gold)" }}>
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <blockquote className="font-display text-2xl leading-snug text-balance flex-1">
                  « {t.text} »
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <img src={t.img} alt="" width={56} height={56} loading="lazy" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs opacity-70">{t.trip}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Carnets ───── */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow" style={{ color: "var(--gold)" }}>Le journal</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl text-balance max-w-2xl">Carnets de voyage</h2>
          </div>
          <Link to="/blog" className="text-[0.78rem] tracking-[0.22em] uppercase font-medium inline-flex items-center gap-2 hover:gap-3 transition-all">
            Tous les articles <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {posts.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group block">
              <div className="img-zoom aspect-[4/3] rounded-sm">
                <img src={p.image} alt={p.title} width={1400} height={900} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <p className="mt-5 eyebrow" style={{ color: "var(--gold)" }}>{p.category} · {p.readingTime}</p>
              <h3 className="mt-2 font-display text-2xl group-hover:opacity-70 transition-opacity">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground line-clamp-2 leading-relaxed">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 mb-24 md:mb-32">
        <div className="bg-secondary rounded-sm p-12 md:p-20 text-center">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>Et vous, où rêvez-vous d'aller ?</p>
          <h2 className="mt-6 font-display text-5xl md:text-7xl text-balance max-w-3xl mx-auto">
            Composons votre prochain voyage.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Un échange téléphonique offert avec l'un de nos concepteurs, sans engagement.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 text-[0.82rem] tracking-[0.22em] uppercase font-medium px-8 py-4 bg-primary text-primary-foreground rounded-full hover:bg-foreground transition-colors"
          >
            Prendre rendez-vous <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
