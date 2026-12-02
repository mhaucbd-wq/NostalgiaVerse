import type { Collection } from "./types";

export const collections: Collection[] = [
  {
    slug: "the-pencil-box",
    title: "The Pencil Box",
    description:
      "Geometry sets, ink pens, eraser dust and the tiny treasures that made a school bag feel like a portable world.",
    articleSlugs: ["school-desk-pencil-box", "school-lunch-trade", "exercise-book-games"],
    accent: "orange",
  },
  {
    slug: "courtyard-championships",
    title: "Courtyard Championships",
    description:
      "The games that turned a lane, a rooftop or a patch of earth into the most important stadium in the world.",
    articleSlugs: ["kanamachi-courtyard", "gully-cricket-house-rules", "lagori-seven-stones"],
    accent: "green",
  },
  {
    slug: "taste-of-after-school",
    title: "Taste of After School",
    description:
      "Tiffin boxes, street-side snacks, winter sweets and the flavours that marked the end of the school day.",
    articleSlugs: ["school-lunch-trade", "monsoon-pitha-evenings", "after-school-snacks"],
    accent: "lavender",
  },
  {
    slug: "river-and-rain",
    title: "River, Rain & Village Paths",
    description:
      "Personal stories of monsoon skies, ponds, boats and village landscapes — remembered as culture, never as a dare.",
    articleSlugs: ["monsoon-river-memory", "village-pond-evenings", "boat-market-morning"],
    accent: "blue",
  },
];

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}