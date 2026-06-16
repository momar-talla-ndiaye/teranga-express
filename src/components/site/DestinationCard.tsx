import { Link } from "@tanstack/react-router";
import type { Destination } from "@/lib/data/destinations";
import { tripTypeLabel } from "@/lib/data/destinations";

export function DestinationCard({ d }: { d: Destination }) {
  return (
    <Link
      to="/destinations/$slug"
      params={{ slug: d.slug }}
      className="group block hover-lift"
    >
      <div className="img-zoom aspect-[4/5] bg-muted rounded-sm">
        <img
          src={d.image}
          alt={`${d.name}, ${d.country}`}
          loading="lazy"
          width={1200}
          height={1500}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="pt-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow mb-1.5" style={{ color: "var(--gold)" }}>
            {tripTypeLabel[d.type]} · {d.country}
          </p>
          <h3 className="font-display text-2xl md:text-[26px] leading-tight">{d.name}</h3>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-muted-foreground">à partir de</p>
          <p className="font-display text-xl">{d.price.toLocaleString("fr-FR")} €</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">{d.tagline}</p>
      <p className="mt-4 text-[0.72rem] tracking-[0.2em] uppercase text-muted-foreground">
        {d.duration} · {d.groupSize}
      </p>
    </Link>
  );
}
