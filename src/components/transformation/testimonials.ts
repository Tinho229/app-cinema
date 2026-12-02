/* Contenu de la section « La Personnalité de Fèmi ». */

export type Testimonial = {
  name: string;
  age?: number;
  quote: string;
  program: string;
  result: string;
  duration: string;
  image: string;
  imagePosition?: string;
  alt: string;
};

export const GALLERY_EYEBROW = "La Personnalité de Fèmi";
export const GALLERY_TITLE = ["Les traits, qui font de", "Fèmi ce qu'elle est."] as const;

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    name: "Courage",
    quote:
      "Affronter la peur et se relever, même quand tout semble perdu : c’est ainsi qu’une femme trace son propre chemin.",
    program: "Force intérieure",
    result: "Refuser la résignation",
    duration: "Fèmi · Chapitre I",
    image: "/images/temoignages/c3.webp",
    imagePosition: "50% 18%",
    alt: "Fèmi — Courage",
  },
  {
    name: "Mental d’acier",
    quote:
      "Les épreuves peuvent éprouver le corps, jamais la volonté de celle qui croit en sa propre valeur.",
    program: "Résilience",
    result: "Transformer l’épreuve en force",
    duration: "Fèmi · Chapitre II",
    image: "/images/temoignages/c2.webp",
    imagePosition: "34% 20%",
    alt: "Fèmi — Mental d’acier",
  },
  {
    name: "Détermination",
    quote:
      "Elle n’attend pas que le monde lui rende justice : elle avance, tient tête et reprend ce qui lui revient.",
    program: "Reconquête",
    result: "Dignité et justice",
    duration: "Fèmi · Chapitre III",
    image: "/images/temoignages/c1.webp",
    imagePosition: "53% 22%",
    alt: "Fèmi — Détermination",
  },
];
