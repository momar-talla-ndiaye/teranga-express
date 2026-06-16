import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPost, posts } from "@/lib/data/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const p = getPost(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => {
    const p = loaderData;
    if (!p) return { meta: [{ title: "Article · Chikory Voyage" }] };
    return {
      meta: [
        { title: `${p.title} · Chikory Voyage` },
        { name: "description", content: p.excerpt },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:image", content: p.image },
        { property: "og:url", content: `/blog/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${p.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="pt-40 pb-20 text-center px-6">
      <h1 className="font-display text-5xl">Article introuvable</h1>
      <Link to="/blog" className="mt-8 inline-block underline underline-offset-4">Tous les articles</Link>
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
  const p = Route.useLoaderData();
  const others = posts.filter((x) => x.slug !== p.slug).slice(0, 2);
  return (
    <>
      <article>
        <header className="pt-36 md:pt-44 pb-12 mx-auto max-w-3xl px-6 md:px-10 text-center">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>{p.category} · {p.date} · {p.readingTime}</p>
          <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.0] text-balance">{p.title}</h1>
          <p className="mt-8 text-xl text-muted-foreground leading-relaxed">{p.excerpt}</p>
        </header>

        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <img src={p.image} alt={p.title} width={1400} height={900} loading="eager" className="w-full h-auto rounded-sm" />
        </div>

        <div className="mx-auto max-w-3xl px-6 md:px-10 py-16 space-y-7">
          {p.body.map((para, i) => (
            <p key={i} className="text-lg md:text-xl leading-[1.7] text-foreground/85 first:first-letter:font-display first:first-letter:text-6xl first:first-letter:float-left first:first-letter:mr-3 first:first-letter:leading-none">
              {para}
            </p>
          ))}
        </div>
      </article>

      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-20 border-t border-border">
        <h2 className="font-display text-3xl md:text-4xl mb-10">À lire aussi</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {others.map((o) => (
            <Link key={o.slug} to="/blog/$slug" params={{ slug: o.slug }} className="group block">
              <div className="img-zoom aspect-[4/3] rounded-sm">
                <img src={o.image} alt={o.title} width={1400} height={900} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <p className="mt-5 eyebrow" style={{ color: "var(--gold)" }}>{o.category}</p>
              <h3 className="mt-2 font-display text-2xl group-hover:opacity-70">{o.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
