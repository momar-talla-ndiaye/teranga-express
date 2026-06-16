import { createFileRoute, Link } from "@tanstack/react-router";
import { posts } from "@/lib/data/blog";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Carnets de voyage · Chikory Voyage" },
      { name: "description", content: "Récits, conseils et inspirations signés Chikory Voyage." },
      { property: "og:title", content: "Carnets de voyage · Chikory Voyage" },
      { property: "og:description", content: "Récits, conseils et inspirations signés Chikory Voyage." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Page,
});

function Page() {
  const [hero, ...rest] = posts;
  return (
    <>
      <section className="bg-secondary pt-40 md:pt-44 pb-20">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>
            <span className="gold-rule mr-3 align-middle" /> Le journal
          </p>
          <h1 className="mt-6 font-display text-5xl md:text-7xl text-balance max-w-4xl">
            Carnets, conseils, inspirations.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-20">
        <Link to="/blog/$slug" params={{ slug: hero.slug }} className="group grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="img-zoom aspect-[4/3] rounded-sm">
            <img src={hero.image} alt={hero.title} width={1400} height={900} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="eyebrow" style={{ color: "var(--gold)" }}>{hero.category} · {hero.readingTime} · {hero.date}</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-balance group-hover:opacity-70 transition-opacity">
              {hero.title}
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{hero.excerpt}</p>
            <p className="mt-8 text-[0.78rem] tracking-[0.22em] uppercase font-medium">Lire l'article →</p>
          </div>
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          {rest.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group block">
              <div className="img-zoom aspect-[4/3] rounded-sm">
                <img src={p.image} alt={p.title} width={1400} height={900} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <p className="mt-5 eyebrow" style={{ color: "var(--gold)" }}>{p.category} · {p.readingTime}</p>
              <h3 className="mt-2 font-display text-3xl group-hover:opacity-70 transition-opacity">{p.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
