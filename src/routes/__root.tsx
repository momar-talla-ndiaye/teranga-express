import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import { CookieBanner } from "../components/site/CookieBanner";
import { I18nProvider } from "../lib/i18n";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow" style={{ color: "var(--ocre)" }}>Erreur 404</p>
        <h1 className="mt-4 font-display text-5xl">Cette page s'est égarée</h1>
        <p className="mt-4 text-muted-foreground">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center text-[0.78rem] tracking-[0.18em] uppercase font-semibold px-6 py-3 bg-sun-gradient text-white rounded-full"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow" style={{ color: "var(--ocre)" }}>Un instant</p>
        <h1 className="mt-4 font-display text-4xl">Cette page n'a pas pu se charger</h1>
        <p className="mt-4 text-sm text-muted-foreground">Réessayez ou retournez à l'accueil.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="text-[0.78rem] tracking-[0.18em] uppercase font-semibold px-6 py-3 bg-primary text-primary-foreground rounded-full"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="text-[0.78rem] tracking-[0.18em] uppercase font-semibold px-6 py-3 border border-foreground rounded-full"
          >
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Téranga Express — Bus inter-régional Sénégal & Afrique de l'Ouest" },
      {
        name: "description",
        content:
          "Voyagez en toute sécurité à travers les 14 régions du Sénégal et 5 pays voisins. Réservation simple, paiement Wave & Orange Money, départs quotidiens depuis Dakar.",
      },
      { name: "author", content: "Téranga Express" },
      { name: "theme-color", content: "#C68E3C" },
      { property: "og:title", content: "Téranga Express — Bus Sénégal & Afrique de l'Ouest" },
      { property: "og:description", content: "14 régions du Sénégal et 5 capitales voisines. Départs quotidiens depuis Dakar." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Téranga Express" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: "Téranga Express",
          description: "Agence de transport par bus reliant le Sénégal et l'Afrique de l'Ouest.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Scat Urbam",
            addressLocality: "Dakar",
            addressCountry: "SN",
          },
          telephone: "+221763159797",
          areaServed: ["Senegal", "Mali", "Guinea", "Gambia", "Mauritania", "Guinea-Bissau"],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <Header />
        <main className="min-h-screen">
          <Outlet />
        </main>
        <Footer />
        <CookieBanner />
      </I18nProvider>
    </QueryClientProvider>
  );
}
