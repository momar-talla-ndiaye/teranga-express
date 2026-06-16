import santorini from "@/assets/dest-santorini.jpg";
import marrakech from "@/assets/dest-marrakech.jpg";
import kyoto from "@/assets/dest-kyoto.jpg";
import serengeti from "@/assets/dest-serengeti.jpg";
import amalfi from "@/assets/dest-amalfi.jpg";
import bali from "@/assets/dest-bali.jpg";

export type TripType = "relax" | "aventure" | "culturel";

export interface Destination {
  slug: string;
  name: string;
  country: string;
  region: "Europe" | "Asie" | "Afrique" | "Amériques" | "Océanie";
  type: TripType;
  duration: string;
  durationDays: number;
  price: number;
  rating: number;
  image: string;
  tagline: string;
  description: string;
  highlights: string[];
  itinerary: { day: string; title: string; detail: string }[];
  includes: string[];
  excludes: string[];
  bestSeason: string;
  groupSize: string;
}

export const destinations: Destination[] = [
  {
    slug: "santorini-cyclades",
    name: "Santorin & les Cyclades",
    country: "Grèce",
    region: "Europe",
    type: "relax",
    duration: "8 jours / 7 nuits",
    durationDays: 8,
    price: 2890,
    rating: 4.9,
    image: santorini,
    tagline: "Caldeira au coucher du soleil, villas suspendues au-dessus de la mer Égée.",
    description:
      "Une parenthèse contemplative entre Santorin et Folegandros, dans des suites troglodytes face à la mer. Couchers de soleil légendaires, tavernes confidentielles et baignades dans des criques accessibles uniquement en bateau privé.",
    highlights: [
      "Suite avec piscine privée à Oia",
      "Croisière coucher de soleil dans la caldeira",
      "Dégustation des vins assyrtiko en domaine",
      "Excursion à Folegandros, l'île préservée",
    ],
    itinerary: [
      { day: "J1", title: "Arrivée à Santorin", detail: "Transfert privé jusqu'à votre suite à Oia." },
      { day: "J2-3", title: "Caldeira & vignobles", detail: "Croisière au coucher du soleil, déjeuner en domaine viticole." },
      { day: "J4-5", title: "Folegandros", detail: "Traversée en ferry, séjour en boutique-hôtel au cœur du village." },
      { day: "J6-7", title: "Retour à Santorin", detail: "Plages d'Akrotiri, spa, dîner gastronomique étoilé." },
      { day: "J8", title: "Départ", detail: "Transfert vers l'aéroport." },
    ],
    includes: ["Vols A/R", "Hébergements 5★", "Transferts privés", "Croisière privée", "Petits-déjeuners"],
    excludes: ["Déjeuners et dîners hors mention", "Activités optionnelles"],
    bestSeason: "Mai à octobre",
    groupSize: "2 à 6 voyageurs",
  },
  {
    slug: "marrakech-atlas",
    name: "Marrakech & l'Atlas",
    country: "Maroc",
    region: "Afrique",
    type: "culturel",
    duration: "6 jours / 5 nuits",
    durationDays: 6,
    price: 1790,
    rating: 4.8,
    image: marrakech,
    tagline: "Riads centenaires, souks parfumés et nuit étoilée au cœur des dunes.",
    description:
      "Marrakech la rouge, ses jardins secrets et ses tables d'auteur, puis l'évasion vers la vallée de l'Ourika et une nuit en camp désert. Une immersion guidée par nos correspondants locaux.",
    highlights: [
      "Riad d'exception dans la médina",
      "Visite privée du jardin Majorelle",
      "Cours de cuisine berbère",
      "Nuit en camp luxe dans les dunes",
    ],
    itinerary: [
      { day: "J1", title: "Arrivée Marrakech", detail: "Installation au riad, dîner sur la terrasse." },
      { day: "J2", title: "Médina secrète", detail: "Visite guidée privée des souks, déjeuner chez l'habitant." },
      { day: "J3", title: "Jardins & ateliers", detail: "Majorelle, Yves Saint Laurent, cours de cuisine." },
      { day: "J4-5", title: "Atlas & désert", detail: "Excursion dans l'Ourika, nuit au camp désert." },
      { day: "J6", title: "Départ", detail: "Hammam de clôture puis transfert aéroport." },
    ],
    includes: ["Vols A/R", "Riad 5★", "Camp désert privatisé", "Guides francophones", "Hammam"],
    excludes: ["Pourboires", "Boissons hors petits-déjeuners"],
    bestSeason: "Octobre à avril",
    groupSize: "2 à 8 voyageurs",
  },
  {
    slug: "kyoto-japon-imperial",
    name: "Kyoto, Japon impérial",
    country: "Japon",
    region: "Asie",
    type: "culturel",
    duration: "10 jours / 9 nuits",
    durationDays: 10,
    price: 4690,
    rating: 5.0,
    image: kyoto,
    tagline: "Cerisiers en fleurs, temples zen et nuits en ryokan d'exception.",
    description:
      "De Tokyo à Kyoto en Shinkansen privatisé, ce voyage est une lente initiation au Japon de la quiétude : cérémonies du thé, jardins millénaires, tables kaiseki et nuits en ryokan séculaires.",
    highlights: [
      "Cérémonie du thé avec un maître",
      "Nuit en ryokan à Kanazawa",
      "Réservation prioritaire au Ryoan-ji",
      "Dîner kaiseki étoilé Michelin",
    ],
    itinerary: [
      { day: "J1-3", title: "Tokyo", detail: "Quartiers d'Asakusa, Ginza, dîner sushi privatisé." },
      { day: "J4", title: "Kanazawa", detail: "Trajet Shinkansen, ryokan traditionnel, onsen." },
      { day: "J5-8", title: "Kyoto", detail: "Temples, cérémonie du thé, marché Nishiki, balade au Philosopher's Path." },
      { day: "J9", title: "Nara", detail: "Excursion d'une journée à Nara, daims et grand bouddha." },
      { day: "J10", title: "Départ", detail: "Transfert à Kansai." },
    ],
    includes: ["Vols A/R", "Hôtels & ryokans premium", "Japan Rail Pass", "Guides francophones", "Cérémonie privée"],
    excludes: ["Déjeuners libres", "Vols intérieurs si extension"],
    bestSeason: "Mars-avril & octobre-novembre",
    groupSize: "2 à 4 voyageurs",
  },
  {
    slug: "serengeti-tanzanie",
    name: "Safari Serengeti",
    country: "Tanzanie",
    region: "Afrique",
    type: "aventure",
    duration: "9 jours / 8 nuits",
    durationDays: 9,
    price: 6490,
    rating: 4.9,
    image: serengeti,
    tagline: "La grande migration, lodges sous les étoiles, faune sauvage à l'aube.",
    description:
      "Cratère du Ngorongoro, plaines du Serengeti et bords du lac Manyara. Un safari en petits groupes, guidé par des rangers naturalistes, dans des camps mobiles qui suivent la migration des gnous.",
    highlights: [
      "Camp mobile en suivi de la migration",
      "Survol en montgolfière au lever du jour",
      "Rencontre avec une communauté maasaï",
      "Ranger naturaliste francophone privé",
    ],
    itinerary: [
      { day: "J1", title: "Arrivée Arusha", detail: "Nuit en lodge de jardin." },
      { day: "J2-3", title: "Lac Manyara & Ngorongoro", detail: "Safari dans le cratère, déjeuner pique-nique." },
      { day: "J4-7", title: "Serengeti", detail: "Camp mobile, safari aube et crépuscule, montgolfière." },
      { day: "J8", title: "Communauté maasaï", detail: "Visite culturelle et veillée traditionnelle." },
      { day: "J9", title: "Départ", detail: "Vol intérieur jusqu'à Kilimandjaro." },
    ],
    includes: ["Vols A/R + intérieurs", "Camps & lodges 5★", "Pension complète", "Safaris 4×4 privés", "Ranger francophone"],
    excludes: ["Visa", "Pourboires guide & camp", "Boissons alcoolisées"],
    bestSeason: "Juin à octobre",
    groupSize: "2 à 6 voyageurs",
  },
  {
    slug: "amalfi-italie",
    name: "Côte amalfitaine",
    country: "Italie",
    region: "Europe",
    type: "relax",
    duration: "7 jours / 6 nuits",
    durationDays: 7,
    price: 3290,
    rating: 4.8,
    image: amalfi,
    tagline: "Citronniers en fleurs, balcons sur la mer Tyrrhénienne, dolce vita.",
    description:
      "De Positano à Ravello, un itinéraire d'élégance le long de la côte amalfitaine, ponctué d'escapades à Capri en bateau privé et de dîners face à la mer dans des palais transformés en hôtels.",
    highlights: [
      "Hôtel cinq étoiles à Positano",
      "Bateau privé Capri & Faraglioni",
      "Cours de cuisine napolitaine",
      "Concert à la villa Rufolo (Ravello)",
    ],
    itinerary: [
      { day: "J1-2", title: "Naples & Pompéi", detail: "Visite privée du site archéologique." },
      { day: "J3-5", title: "Positano", detail: "Hôtel face à la mer, bateau privé, criques cachées." },
      { day: "J6", title: "Ravello", detail: "Concert classique à la villa Rufolo." },
      { day: "J7", title: "Départ", detail: "Transfert privé Naples." },
    ],
    includes: ["Vols A/R", "Hôtels 5★", "Bateau privé Capri", "Transferts", "Petits-déjeuners"],
    excludes: ["Déjeuners et dîners libres"],
    bestSeason: "Mai à septembre",
    groupSize: "2 à 4 voyageurs",
  },
  {
    slug: "bali-ubud-retraite",
    name: "Bali, retraite à Ubud",
    country: "Indonésie",
    region: "Asie",
    type: "relax",
    duration: "12 jours / 11 nuits",
    durationDays: 12,
    price: 3490,
    rating: 4.9,
    image: bali,
    tagline: "Rizières en terrasses, temples hindous et villas perchées dans la jungle.",
    description:
      "Une immersion lente entre Ubud, Sidemen et la presqu'île de Bukit. Villas avec piscine privée dans la canopée, séances de yoga à l'aube, soins balinais et cérémonies hindoues authentiques.",
    highlights: [
      "Villa privée surplombant la jungle",
      "Yoga & méditation quotidiens",
      "Cérémonie de purification (Melukat)",
      "Cours de cuisine dans une famille balinaise",
    ],
    itinerary: [
      { day: "J1-5", title: "Ubud", detail: "Villa dans la jungle, yoga, temples, rizières de Tegalalang." },
      { day: "J6-8", title: "Sidemen", detail: "Vallée préservée, randonnée vers le mont Agung." },
      { day: "J9-11", title: "Bukit", detail: "Plages secrètes, spa, dîners face à l'océan." },
      { day: "J12", title: "Départ", detail: "Transfert vers Denpasar." },
    ],
    includes: ["Vols A/R", "Villas privées", "Yoga quotidien", "Transferts", "2 soins spa"],
    excludes: ["Visa", "Repas hors petits-déjeuners"],
    bestSeason: "Avril à octobre",
    groupSize: "2 à 4 voyageurs",
  },
];

export const tripTypeLabel: Record<TripType, string> = {
  relax: "Évasion & relax",
  aventure: "Aventure",
  culturel: "Culturel",
};

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}
