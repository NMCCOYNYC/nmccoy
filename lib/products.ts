export type Scarf = {
  slug: string;
  name: string;
  number: string;
  numberLabel: string;
  gradient: string;
  desc1: string;
  desc2: string;
  painting: string;
  images?: string[];
  shopifyVariantId?: string;
  shopifyCheckoutUrl?: string;
};

export const scarves: Scarf[] = [
  {
    slug: "wild-mirage",
    name: "Wild Mirage",
    number: "01",
    numberLabel: "No. 01 of 06",
    gradient:
      "linear-gradient(160deg,#D4B896 0%,#A07840 35%,#8C603A 60%,#38271E 100%)",
    desc1:
      "A reflection on freedom, instinct, and the fleeting nature of memory. Wild Mirage explores the spaces between what was seen and what was felt, where recollections soften and reality gives way to imagination. Celestial stars drift through the composition as quiet reminders to trust one's own path, while the spirit of the horse speaks to movement, independence, and the pursuit of something just beyond reach.",
    desc2:
      "Original ink painting translated to 100% Italian silk twill. Limited edition.",
    painting:
      "Wild Mirage explores memory, instinct, and the spaces between what was seen and what was felt.",
    images: [
      "/products/wild-mirage.jpg",
      "/products/wild-mirage/02.jpg",
      "/products/wild-mirage/03.jpg",
      "/products/wild-mirage/04.jpg",
    ],
    shopifyVariantId: "51256273141927",
  },
  {
    slug: "hazy-mesa",
    name: "Hazy Mesa",
    number: "02",
    numberLabel: "No. 02 of 06",
    gradient:
      "linear-gradient(160deg,#B5A090 0%,#796D61 40%,#38271E 100%)",
    desc1:
      "A study in resilience and perspective. Inspired by the enduring presence of the agave, Hazy Mesa reflects the beauty that emerges through patience, adaptation, and time. Layered forms unfold gradually, revealing new details with every glance, much like the landscapes and experiences that shape us over a lifetime.",
    desc2:
      "Original ink painting translated to 100% Italian silk twill. Limited edition.",
    painting:
      "Hazy Mesa reflects beauty that emerges through patience, adaptation, and time.",
    images: [
      "/products/hazy-mesa.jpg",
      "/products/hazy-mesa/02.jpg",
      "/products/hazy-mesa/03.jpg",
      "/products/hazy-mesa/04.jpg",
    ],
    shopifyVariantId: "51256260624551",
  },
  {
    slug: "dusty-bloom",
    name: "Dusty Bloom",
    number: "03",
    numberLabel: "No. 03 of 06",
    gradient:
      "linear-gradient(160deg,#D4B0A0 0%,#99372C 40%,#796D61 100%)",
    desc1:
      "A reflection on transformation and the unexpected ways beauty reveals itself. Emerging from an unlikely landscape, Dusty Bloom honors the strength required to flourish despite adversity. Delicate yet resilient, it serves as a reminder that growth often begins beneath the surface, long before it can be seen.",
    desc2:
      "Original ink painting translated to 100% Italian silk twill. Limited edition.",
    painting:
      "Dusty Bloom honors the strength required to flourish despite adversity.",
    images: [
      "/products/dusty-bloom.jpg",
      "/products/dusty-bloom/02.jpg",
      "/products/dusty-bloom/03.jpg",
      "/products/dusty-bloom/04.jpg",
    ],
    shopifyVariantId: "51256261804199",
  },
  {
    slug: "carried-light",
    name: "Carried Light",
    number: "04",
    numberLabel: "No. 04 of 06",
    gradient:
      "linear-gradient(160deg,#E8D5A3 0%,#C4A055 40%,#74701E 100%)",
    desc1:
      "Rooted in the landscapes of Arizona where the founder grew up, Carried Light was painted in admiration of the artistry, craftsmanship, and cultural traditions of Native American communities whose influence continues to shape this land. A warmth and presence carried forward through time.\n\nA portion of proceeds from Carried Light has been designated to support the Heard Museum in Phoenix, Arizona, with an inaugural contribution planned in recognition of its work celebrating American Indian art, artists and cultural heritage.",
    desc2:
      "Original ink painting translated into 100% Italian silk twill. Limited edition.",
    painting:
      "Carried Light honors the artistry and cultural traditions of the Arizona landscapes that shaped the founder.",
    images: [
      "/products/carried-light.jpg",
      "/products/carried-light/02.jpg",
      "/products/carried-light/03.jpg",
      "/products/carried-light/04.jpg",
    ],
    shopifyVariantId: "51256253546663",
  },
  {
    slug: "sundance",
    name: "Sundance",
    number: "05",
    numberLabel: "No. 05 of 06",
    gradient:
      "linear-gradient(160deg,#F0C87A 0%,#C4843A 40%,#8C603A 100%)",
    desc1:
      "A celebration of unity, hope, and shared journeys. Two birds move together toward the sun, carrying a single bloom between them as a symbol of trust, connection, and renewal.\n\nInspired by the belief that even after life's most difficult seasons, the sun will rise again, Sundance is a reminder of the beauty found in moving forward together.",
    desc2:
      "Original ink painting translated to 100% Italian silk twill. Limited edition.",
    painting:
      "Sundance celebrates unity, hope, and the beauty found in moving forward together.",
    images: [
      "/products/sundance.jpg",
      "/products/sundance/02.jpg",
      "/products/sundance/03.jpg",
      "/products/sundance/04.jpg",
    ],
    shopifyVariantId: "51256277008551",
  },
  {
    slug: "indigo-dream",
    name: "Indigo Dream",
    number: "06",
    numberLabel: "No. 06 of 06",
    gradient:
      "linear-gradient(160deg,#7FBDBA 0%,#3A6B8A 40%,#1A2B3E 100%)",
    desc1:
      "A meditation on connection, intuition, and possibility. Moving in quiet rhythm across a desert landscape, the horses of Indigo Dream evoke a sense of harmony between the seen and unseen. Deep shades of indigo invite reflection, while the composition explores the moments when imagination feels as tangible as memory.",
    desc2:
      "Original ink painting translated to 100% Italian silk twill. Limited edition.",
    painting:
      "Indigo Dream explores harmony between the seen and unseen, where imagination feels as tangible as memory.",
    images: [
      "/products/indigo-dream.jpg",
      "/products/indigo-dream/02.jpg",
      "/products/indigo-dream/03.jpg",
      "/products/indigo-dream/04.jpg",
    ],
    shopifyVariantId: "51256263508135",
  },
];

export function getScarfBySlug(slug: string) {
  return scarves.find((s) => s.slug === slug);
}

export function getScarfImages(scarf: Scarf) {
  return scarf.images?.filter(Boolean) ?? [];
}

export function getPrimaryImage(scarf: Scarf) {
  return getScarfImages(scarf)[0];
}

/** PDP banner: one column on mobile, half the desktop product grid. */
export const PRODUCT_PHOTO_SIZES = "(max-width: 960px) 100vw, 50vw";
/** Collection grid and homepage carousel: 1 / 2 / 3 columns. */
export const COLLECTION_PHOTO_SIZES =
  "(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw";
export const PRODUCT_PHOTO_QUALITY = 75;

export function getScarfThumbGradients(gradient: string) {
  return [
    gradient,
    gradient.replace("160deg", "90deg"),
    gradient.replace("160deg", "220deg"),
    "linear-gradient(160deg,#EDEBE9,#C4B8A8)",
  ];
}
