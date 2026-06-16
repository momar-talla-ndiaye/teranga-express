import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/destinations", label: "Destinations" },
  { to: "/about", label: "L'agence" },
  { to: "/blog", label: "Carnets" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const transparent = isHome && !scrolled && !open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent text-cream"
          : "bg-background/90 backdrop-blur-md border-b border-border text-foreground shadow-soft"
      }`}
      style={transparent ? { color: "var(--cream)" } : undefined}
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 flex items-center justify-between h-20">
        <Link to="/" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl md:text-[28px] tracking-tight">Chikory</span>
          <span className="eyebrow !text-[0.6rem]" style={{ color: "inherit", opacity: 0.7 }}>Voyage</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[0.82rem] tracking-[0.18em] uppercase font-medium hover:opacity-70 transition-opacity"
              activeProps={{ className: "opacity-100 [&::after]:content-[''] relative" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/contact"
            className="text-[0.78rem] tracking-[0.2em] uppercase font-medium px-5 py-2.5 border border-current rounded-full hover:bg-current hover:text-background transition-colors"
          >
            Réserver
          </Link>
        </div>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background text-foreground border-t border-border">
          <nav className="px-6 py-8 flex flex-col gap-6">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="font-display text-3xl">
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-4 text-[0.78rem] tracking-[0.2em] uppercase font-medium px-6 py-3 border border-foreground rounded-full self-start"
            >
              Réserver
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
