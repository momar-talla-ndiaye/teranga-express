import patagonia from "@/assets/blog-patagonia.jpg";
import tea from "@/assets/blog-tea.jpg";
import packing from "@/assets/blog-packing.jpg";

export interface BlogPost {
  slug: string;
  title: string;
  category: "Carnets" | "Conseils" | "Inspirations";
  excerpt: string;
  image: string;
  readingTime: string;
  date: string;
  body: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "patagonie-route-australe",
    title: "Patagonie, la route australe en hiver",
    category: "Carnets",
    excerpt:
      "Trois semaines à travers le bout du monde, entre glaciers, refuges et silences habités. Notre carnet de bord.",
    image: patagonia,
    readingTime: "8 min",
    date: "12 juin 2026",
    body: [
      "Il y a des géographies qui ne se racontent qu'au présent. La Patagonie est de celles-là. Une lumière qui change toutes les heures, des refuges au bord d'un lac dont on ne saurait dire la couleur, et le vent — toujours le vent.",
      "Nous avons remonté la route australe en autonomie, du sud d'El Calafate jusqu'aux Torres del Paine, dormant tantôt en estancia, tantôt en lodge écologique. Les distances sont longues, les jours plus longs encore en été austral, et chaque virage de la Carretera offre un nouveau motif.",
      "Notre conseil : prévoyez large, ne survolez pas. Trois nuits dans le parc national Torres del Paine valent mieux que sept étapes pressées. La vraie aventure commence quand on s'autorise à attendre que la météo se découvre.",
    ],
  },
  {
    slug: "rituel-the-marocain",
    title: "Le thé à la menthe, rituel d'hospitalité",
    category: "Inspirations",
    excerpt:
      "Comment un simple thé devient l'âme d'une rencontre. Promenade dans les médinas, à la rencontre des gestes qui se transmettent.",
    image: tea,
    readingTime: "5 min",
    date: "28 mai 2026",
    body: [
      "Au Maroc, le thé ne se boit pas, il s'offre. Du geste haut versé qui aère le breuvage, à la troisième tasse — la plus douce — la cérémonie engage celui qui sert autant que celui qui reçoit.",
      "Nos voyageurs sont systématiquement invités à partager ce moment. Dans un riad de la médina, dans une coopérative féminine du Haut-Atlas, sous une tente nomade : le rituel est partout le même, et partout différent.",
    ],
  },
  {
    slug: "valise-voyage-leger",
    title: "Voyager léger : la liste essentielle",
    category: "Conseils",
    excerpt:
      "Notre liste fétiche pour partir trois semaines avec un seul bagage cabine, sans rien sacrifier au confort.",
    image: packing,
    readingTime: "6 min",
    date: "15 mai 2026",
    body: [
      "Voyager léger n'est pas une privation, c'est une libération. Nous avons compilé une liste, affinée par dix ans d'allers-retours, qui tient dans un bagage cabine de 40L et couvre trois semaines, de la plage à la montagne.",
      "L'idée n'est pas de moins emporter, mais d'emporter mieux : des matières naturelles qui se lavent et sèchent vite, un système de capsules de cinq pièces qui se combinent toutes entre elles, des accessoires qui font double emploi.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
