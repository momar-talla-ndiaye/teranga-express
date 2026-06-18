export type City = {
  slug: string;
  name: string;
  region: string;
  country: "SN" | "ML" | "GN" | "GM" | "MR" | "GW";
  countryName: { fr: string; en: string };
  type: "senegal" | "sousregion";
};

export const cities: City[] = [
  // 14 régions du Sénégal
  { slug: "dakar", name: "Dakar", region: "Dakar", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "thies", name: "Thiès", region: "Thiès", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "saint-louis", name: "Saint-Louis", region: "Saint-Louis", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "louga", name: "Louga", region: "Louga", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "matam", name: "Matam", region: "Matam", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "tambacounda", name: "Tambacounda", region: "Tambacounda", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "kedougou", name: "Kédougou", region: "Kédougou", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "kaolack", name: "Kaolack", region: "Kaolack", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "fatick", name: "Fatick", region: "Fatick", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "diourbel", name: "Diourbel", region: "Diourbel", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "kaffrine", name: "Kaffrine", region: "Kaffrine", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "sedhiou", name: "Sédhiou", region: "Sédhiou", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "kolda", name: "Kolda", region: "Kolda", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  { slug: "ziguinchor", name: "Ziguinchor", region: "Ziguinchor", country: "SN", countryName: { fr: "Sénégal", en: "Senegal" }, type: "senegal" },
  // Sous-région
  { slug: "bamako", name: "Bamako", region: "District de Bamako", country: "ML", countryName: { fr: "Mali", en: "Mali" }, type: "sousregion" },
  { slug: "conakry", name: "Conakry", region: "Conakry", country: "GN", countryName: { fr: "Guinée", en: "Guinea" }, type: "sousregion" },
  { slug: "banjul", name: "Banjul", region: "Banjul", country: "GM", countryName: { fr: "Gambie", en: "Gambia" }, type: "sousregion" },
  { slug: "nouakchott", name: "Nouakchott", region: "Nouakchott", country: "MR", countryName: { fr: "Mauritanie", en: "Mauritania" }, type: "sousregion" },
  { slug: "bissau", name: "Bissau", region: "Bissau", country: "GW", countryName: { fr: "Guinée-Bissau", en: "Guinea-Bissau" }, type: "sousregion" },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);

export type BusRoute = {
  from: string; // city slug
  to: string;
  priceXOF: number;
  durationMin: number;
  stops: string[]; // city slugs
  departures: string[]; // HH:MM strings
};

// Toutes les routes partent de / arrivent à Dakar dans cette V1
const r = (to: string, priceXOF: number, durationMin: number, stops: string[], departures: string[]): BusRoute => ({
  from: "dakar", to, priceXOF, durationMin, stops, departures,
});

export const routes: BusRoute[] = [
  // Sénégal
  r("thies", 2500, 90, [], ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00"]),
  r("saint-louis", 7000, 240, ["thies", "louga"], ["06:30", "09:00", "13:00", "16:30"]),
  r("louga", 5500, 180, ["thies"], ["07:00", "11:00", "15:00"]),
  r("matam", 12000, 600, ["thies", "louga"], ["06:00", "18:00"]),
  r("tambacounda", 11000, 540, ["kaolack", "kaffrine"], ["06:00", "20:00"]),
  r("kedougou", 14000, 720, ["kaolack", "tambacounda"], ["06:00"]),
  r("kaolack", 4500, 180, ["thies"], ["07:00", "10:00", "13:00", "16:00"]),
  r("fatick", 4000, 150, ["thies"], ["07:30", "12:00", "16:30"]),
  r("diourbel", 4000, 150, ["thies"], ["07:00", "11:00", "15:00"]),
  r("kaffrine", 5500, 240, ["kaolack"], ["08:00", "14:00"]),
  r("sedhiou", 13000, 600, ["kaolack", "kolda"], ["06:00", "21:00"]),
  r("kolda", 12500, 540, ["kaolack"], ["06:00", "21:00"]),
  r("ziguinchor", 13000, 600, ["kaolack", "kolda"], ["06:00", "21:00"]),
  // Sous-région
  r("bamako", 25000, 1500, ["kaolack", "tambacounda"], ["18:00"]),
  r("conakry", 28000, 1680, ["kaolack", "tambacounda"], ["18:00"]),
  r("banjul", 9000, 360, ["kaolack"], ["07:00", "14:00"]),
  r("nouakchott", 22000, 720, ["thies", "saint-louis"], ["06:00", "20:00"]),
  r("bissau", 18000, 900, ["kaolack", "ziguinchor"], ["06:00"]),
];

export function findRoutes(fromSlug: string, toSlug: string): BusRoute[] {
  return routes.filter(
    (r) =>
      (r.from === fromSlug && r.to === toSlug) ||
      (r.from === toSlug && r.to === fromSlug) ||
      r.stops.includes(toSlug) && r.from === fromSlug ||
      r.stops.includes(fromSlug) && r.to === toSlug
  );
}

export function formatXOF(amount: number) {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}

export function formatDuration(min: number, lang: "fr" | "en" = "fr") {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (lang === "fr") return m === 0 ? `${h}h` : `${h}h${m.toString().padStart(2, "0")}`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}
