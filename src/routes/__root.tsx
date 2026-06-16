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

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow" style={{ color: "var(--gold)" }}>Erreur 404</p>
        <h1 className="mt-4 font-display text-5xl">Cette page s'est égarée</h1>
        <p className="mt-4 text-muted-foreground">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center text-[0.78rem] tracking-[0.2em] uppercase font-medium px-6 py-3 border border-foreground rounded-full hover:bg-foreground hover:text-background transition-colors"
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
        <p className="eyebrow" style={{ color: "var(--gold)" }}>Un instant</p>
        <h1 className="mt-4 font-display text-4xl">Cette page n'a pas pu se charger</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Réessayez ou retournez à l'accueil.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="text-[0.78rem] tracking-[0.2em] uppercase font-medium px-6 py-3 bg-primary text-primary-foreground rounded-full"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="text-[0.78rem] tracking-[0.2em] uppercase font-medium px-6 py-3 border border-foreground rounded-full"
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
      { title: "Chikory Voyage — Maison de voyage sur mesure" },
      {
        name: "description",
        content:
          "Chikory Voyage compose des itinéraires confidentiels et sur mesure à travers le monde : Méditerranée, Asie, Afrique, Amériques.",
      },
      { name: "author", content: "Chikory Voyage" },
      { name: "theme-color", content: "#0B3D4D" },
      { property: "og:title", content: "Chikory Voyage — Maison de voyage sur mesure" },
      {
        property: "og:description",
        content: "Itinéraires confidentiels et sur mesure à travers cinq continents.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Chikory Voyage" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: "Chikory Voyage",
          description: "Maison de voyage sur mesure.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "14 rue de Castiglione",
            postalCode: "75001",
            addressLocality: "Paris",
            addressCountry: "FR",
          },
          telephone: "+33142608800",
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

  // Scroll to top on route change
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </QueryClientProvider>
  );
}
