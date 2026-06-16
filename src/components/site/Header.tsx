import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Bus, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useI18n();

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const transparent = isHome && !scrolled && !open;

  const nav = [
    { to: "/destinations", label: t("nav.destinations") },
    { to: "/tarifs", label: t("nav.fares") },
    { to: "/about", label: t("nav.about") },
    { to: "/faq", label: t("nav.faq") },
    { to: "/contact", label: t("nav.contact") },
  ] as const;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        transparent
          ? "bg-transparent text-white"
          : "bg-background/95 backdrop-blur-md border-b border-border text-foreground shadow-soft"
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10 flex items-center justify-between h-18 md:h-20 py-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span
            className={`w-9 h-9 rounded-full flex items-center justify-center ${
              transparent ? "bg-white/15 backdrop-blur" : "bg-sun-gradient"
            }`}
          >
            <Bus size={18} className="text-white" />
          </span>
          <span className="font-display text-xl md:text-2xl font-semibold leading-none">
            Téranga<span style={{ color: "var(--ocre)" }}>.</span>Express
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[0.8rem] tracking-[0.12em] uppercase font-semibold hover:opacity-70 transition-opacity"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center text-xs font-semibold rounded-full border border-current/40 overflow-hidden">
            <button
              onClick={() => setLang("fr")}
              className={`px-2.5 py-1 transition-colors ${lang === "fr" ? "bg-current text-background" : ""}`}
              aria-label="Français"
            >FR</button>
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 transition-colors ${lang === "en" ? "bg-current text-background" : ""}`}
              aria-label="English"
            >EN</button>
          </div>
          <a
            href="https://wa.me/221763159797"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-[0.78rem] tracking-[0.14em] uppercase font-semibold px-4 py-2.5 rounded-full bg-sun-gradient text-white hover:opacity-90 transition-opacity"
          >
            <Phone size={14} /> 76 315 97 97
          </a>
        </div>

        <button
          className="lg:hidden p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer" : "Menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-background text-foreground border-t border-border">
          <nav className="px-6 py-8 flex flex-col gap-5">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="font-display text-2xl">
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <div className="flex items-center text-xs font-semibold rounded-full border border-foreground/30 overflow-hidden">
                <button onClick={() => setLang("fr")} className={`px-3 py-1.5 ${lang === "fr" ? "bg-foreground text-background" : ""}`}>FR</button>
                <button onClick={() => setLang("en")} className={`px-3 py-1.5 ${lang === "en" ? "bg-foreground text-background" : ""}`}>EN</button>
              </div>
              <a
                href="https://wa.me/221763159797"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-full bg-sun-gradient text-white"
              >
                <Phone size={14} /> WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
