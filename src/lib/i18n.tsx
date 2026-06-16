import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";

type Dict = Record<string, { fr: string; en: string }>;

export const dict: Dict = {
  // Nav
  "nav.home": { fr: "Accueil", en: "Home" },
  "nav.destinations": { fr: "Destinations", en: "Destinations" },
  "nav.fares": { fr: "Tarifs & horaires", en: "Fares & schedules" },
  "nav.about": { fr: "À propos", en: "About" },
  "nav.contact": { fr: "Contact", en: "Contact" },
  "nav.faq": { fr: "FAQ", en: "FAQ" },
  "nav.book": { fr: "Réserver", en: "Book now" },

  // Hero
  "hero.eyebrow": { fr: "Transport interurbain · Sénégal & Afrique de l'Ouest", en: "Intercity coach · Senegal & West Africa" },
  "hero.title": { fr: "Voyagez en toute sécurité à travers le Sénégal et l'Afrique de l'Ouest.", en: "Travel safely across Senegal and West Africa." },
  "hero.subtitle": { fr: "Des bus confortables, des chauffeurs expérimentés et un service client réactif. 14 régions du Sénégal et 5 capitales de la sous-région.", en: "Comfortable coaches, experienced drivers and responsive customer support. 14 Senegalese regions and 5 sub-regional capitals." },

  // Search
  "search.trip": { fr: "Type de trajet", en: "Trip type" },
  "search.oneway": { fr: "Aller simple", en: "One way" },
  "search.roundtrip": { fr: "Aller-retour", en: "Round trip" },
  "search.from": { fr: "Départ", en: "From" },
  "search.to": { fr: "Arrivée", en: "To" },
  "search.date": { fr: "Date de départ", en: "Departure date" },
  "search.return": { fr: "Date de retour", en: "Return date" },
  "search.passengers": { fr: "Passagers", en: "Passengers" },
  "search.cta": { fr: "Rechercher", en: "Search" },
  "search.select_city": { fr: "Choisir une ville", en: "Select a city" },
  "search.no_results": { fr: "Aucun trajet direct trouvé. Contactez-nous au 76 315 97 97.", en: "No direct route found. Contact us at +221 76 315 97 97." },
  "search.results": { fr: "Trajets disponibles", en: "Available routes" },
  "search.duration": { fr: "Durée", en: "Duration" },
  "search.stops": { fr: "Arrêts", en: "Stops" },
  "search.direct": { fr: "Direct", en: "Direct" },
  "search.departures": { fr: "Départs", en: "Departures" },
  "search.from_price": { fr: "à partir de", en: "from" },
  "search.book_whatsapp": { fr: "Réserver sur WhatsApp", en: "Book via WhatsApp" },

  // Sections home
  "home.popular": { fr: "Destinations populaires", en: "Popular destinations" },
  "home.popular_sub": { fr: "Les liaisons les plus demandées au départ de Dakar.", en: "Our most requested routes from Dakar." },
  "home.why": { fr: "Pourquoi nous choisir", en: "Why choose us" },
  "home.why.safety": { fr: "Sécurité avant tout", en: "Safety first" },
  "home.why.safety_d": { fr: "Bus régulièrement entretenus et chauffeurs formés à la conduite défensive.", en: "Regularly maintained coaches and drivers trained in defensive driving." },
  "home.why.comfort": { fr: "Confort à bord", en: "Comfort onboard" },
  "home.why.comfort_d": { fr: "Sièges inclinables, climatisation, espace bagages généreux.", en: "Reclining seats, air conditioning, generous luggage space." },
  "home.why.network": { fr: "Réseau étendu", en: "Wide network" },
  "home.why.network_d": { fr: "14 régions du Sénégal et 5 pays voisins desservis quotidiennement.", en: "14 regions of Senegal and 5 neighboring countries served daily." },
  "home.why.price": { fr: "Prix justes", en: "Fair prices" },
  "home.why.price_d": { fr: "Des tarifs transparents, sans frais cachés, payables en Wave ou Orange Money.", en: "Transparent fares, no hidden fees, payable via Wave or Orange Money." },

  // Destinations page
  "dest.title": { fr: "Toutes nos destinations", en: "All our destinations" },
  "dest.sub": { fr: "14 régions du Sénégal et 5 capitales d'Afrique de l'Ouest.", en: "14 Senegalese regions and 5 West African capitals." },
  "dest.filter_all": { fr: "Toutes", en: "All" },
  "dest.filter_senegal": { fr: "Sénégal", en: "Senegal" },
  "dest.filter_sousregion": { fr: "Sous-région", en: "Sub-region" },

  // Fares
  "fares.title": { fr: "Tarifs & horaires", en: "Fares & schedules" },
  "fares.sub": { fr: "Tous nos trajets au départ de Dakar. Filtrez par destination, prix ou durée.", en: "All our routes from Dakar. Filter by destination, price or duration." },
  "fares.sort_price": { fr: "Prix croissant", en: "Price ascending" },
  "fares.sort_duration": { fr: "Durée croissante", en: "Duration ascending" },
  "fares.sort_name": { fr: "Ordre alphabétique", en: "Alphabetical" },

  // About
  "about.title": { fr: "Notre maison de transport", en: "Our coach company" },
  "about.sub": { fr: "Une agence sénégalaise au service des voyageurs depuis le cœur de Dakar.", en: "A Senegalese agency serving travelers from the heart of Dakar." },

  // Contact
  "contact.title": { fr: "Parlons de votre voyage", en: "Let's plan your trip" },
  "contact.sub": { fr: "Notre équipe vous répond sur WhatsApp en quelques minutes.", en: "Our team replies on WhatsApp within minutes." },
  "contact.address": { fr: "Adresse", en: "Address" },
  "contact.phone": { fr: "Téléphone / WhatsApp", en: "Phone / WhatsApp" },
  "contact.hours": { fr: "Horaires d'ouverture", en: "Opening hours" },
  "contact.hours_value": { fr: "Lundi – Samedi · 7h00 – 21h00\nDimanche · 8h00 – 18h00", en: "Monday – Saturday · 7:00 AM – 9:00 PM\nSunday · 8:00 AM – 6:00 PM" },
  "contact.email": { fr: "Email", en: "Email" },

  // Footer
  "footer.tagline": { fr: "Le bus qui vous rapproche de chez vous.", en: "The coach that brings you closer to home." },
  "footer.explore": { fr: "Explorer", en: "Explore" },
  "footer.company": { fr: "L'agence", en: "Company" },
  "footer.contact": { fr: "Contact", en: "Contact" },
  "footer.payment": { fr: "Paiements acceptés", en: "Accepted payments" },
  "footer.rights": { fr: "Tous droits réservés.", en: "All rights reserved." },
  "footer.legal": { fr: "Mentions légales", en: "Legal notice" },
  "footer.terms": { fr: "Conditions générales", en: "Terms of service" },
};

const I18nCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof dict | string) => string;
}>({ lang: "fr", setLang: () => {}, t: (k) => k as string });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (saved === "fr" || saved === "en") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", l);
      document.documentElement.lang = l;
    }
  };

  const t = (key: string) => {
    const entry = (dict as Record<string, { fr: string; en: string }>)[key];
    return entry ? entry[lang] : key;
  };

  return <I18nCtx.Provider value={{ lang, setLang, t }}>{children}</I18nCtx.Provider>;
}

export const useI18n = () => useContext(I18nCtx);
