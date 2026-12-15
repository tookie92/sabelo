import { getCollections as getPrismicCollections } from "./prismic-collections";

export interface Look {
  id: string;
  name: string;
  /** One or more views of the piece (first one is the thumbnail). */
  images: string[];
  priceLabel?: string;
  soldOut?: boolean;
}

export interface Collection {
  slug: string;
  name: string;
  index: string;
  tagline: string;
  description: string;
  cover: string;
  /** Optional hero image overriding `cover` on the collection page. */
  heroImage?: string;
  /** Optional hero video (web MP4) shown instead of the cover image. */
  heroVideo?: string;
  looks: Look[];
}

const usePrismic = process.env.LIB_COLLECTIONS_FALLBACK !== "static";

export async function getCollections(): Promise<Collection[]> {
  if (!usePrismic) return COLLECTIONS;
  const docs = await getPrismicCollections();
  if (docs.length === 0) return COLLECTIONS;
  return docs.map((c) => ({
    slug: c.slug,
    name: c.name,
    index: c.index,
    tagline: c.tagline,
    description: c.description,
    cover: c.cover,
    ...(c.heroImage ? { heroImage: c.heroImage } : {}),
    ...(c.heroVideo ? { heroVideo: c.heroVideo } : {}),
    looks: c.looks,
  }));
}

export async function getCollection(slug: string): Promise<Collection | null> {
  if (!usePrismic) return COLLECTIONS.find((c) => c.slug === slug) ?? null;
  const collections = await getCollections();
  return collections.find((c) => c.slug === slug) ?? null;
}

export const COLLECTIONS: Collection[] = [
  {
    slug: "be-free",
    name: "Be Free",
    index: "01",
    tagline: "2022 - BA Collection Archive.",
    description:
      "This collection draws inspiration from the movement and energy of the Ndebele Ingoma dance. Its colour palette and symbolism communicate passion and spiritual resonance, while playful proportions and silhouettes remain rooted in contemporary streetwear. The ancient beading technique is an integral element to the collection, serving as a suggestion of leaning into the slow sustainable approaches of the past.",
    cover: `/sabelo/IMG_6092.jpg`,
    heroImage: `/sabelo/be_free.png`,
    looks: [
     
      {
        id: "tracy-set",
        name: "TRACY SET",
        priceLabel: "$102.00",
        images: [`/sabelo/005DDDE7-7AA5-434E-A24D-DB27233A3E04.jpg`],
      },
      {
        id: "crown",
        name: "CROWN",
        priceLabel: "$35.00",
        images: [`/sabelo/2930F5EE-1D40-48C0-85BC-02FDFE13F988.jpg`],
      },
      {
        id: "careless-club-set",
        name: "CARELESS CLUB SET",
        priceLabel: "From $138.00",
        images: [`/sabelo/012183B9-3BC5-4EA1-B9F4-9BFCBA534553.jpg`, ],
      },
      {
        id: "crown",
        name: "CROWN",
        priceLabel: "$35.00",
        images: [ `/sabelo/screenbefree.png`],
      },
       {
        id: "tracy-set",
        name: "TRACY SET",
        priceLabel: "$102.00",
        images: [`/sabelo/IMG_5633.JPEG` ],
      },
      {
        id: "crown",
        name: "CROWN",
        priceLabel: "$35.00",
        images: [ `/sabelo/IMG_5625.JPG`],
      },
     
      

    ],
  },
  {
    slug: "warm-portals",
    name: "Warm Portals",
    index: "02",
    tagline: "2023 - Capsule Collection.",
    description:
      "This collection explores natural hand dying techniques , hand beading & screen, printing in order to create an upcycled street-wear collection, centered around, the affirmation to be kind to oneself “kind To me”",
    cover: `/sabelo/IMG_5607.jpg`,
    heroVideo: `/sabelo/warmvideo.mp4`,
    looks: [
      
       {
        id: "glinda-long-skirt-train",
        name: "GLINDA'S LONG SKIRT TRAIN",
        // soldOut: true,
        images: [`/sabelo/2023_10_22_18_04_IMG_1941.JPG`],
      },
      {
        id: "dongfest",
        name: "DONGFEST",
        priceLabel: "From $200.00",
        images: [`/sabelo/2023_10_22_17_03_IMG_1911.JPEG`],
      },
      {
        id: "careless-blossom-set",
        name: "CARELESS BLOSSOM SET",
        priceLabel: "From $219.00",
        images: [`/sabelo/2023_10_22_17_06_IMG_1937.JPG`],
      },
      {
        id: "glinda-skirt",
        name: "GLINDA SKIRT",
        // soldOut: true,
        images: [`/sabelo/2023_10_22_17_15_IMG_1927.JPEG`],
      },
    
      {
        id: "stunning-pink-set",
        name: "STUNNING PINK SET",
        priceLabel: "From $83.00",
        images: [`/sabelo/2023_10_22_17_07_IMG_1935.JPG`],
      },
      
     {
        id: "glinda-set",
        name: "GLINDA SET",
        priceLabel: "From $131.00",
        images: [`/sabelo/2023_10_22_16_59_IMG_1914.JPEG`],
      },
       {
        id: "yuki-slash-1-club-set",
        name: "YUKI SLASH 1 CLUB SET",
        priceLabel: "$144.00",
        images: [`/sabelo/184936B2-2C95-4D1E-85BC-517DF8EDB307.jpg`, `/sabelo/IMG_9661.jpg`],
      },
            {
        id: "iris-belle",
        name: "IRIS BELLE",
        images: [`/sabelo/13021075-A7FD-4F1F-833D-D5E5EAAB839F.jpg`],
      },
      {
        id: "miranda-set",
        name: "MIRANDA SET",
        images: [`/sabelo/C5C82FC6-10AB-4C6A-A226-F22B58411F17.jpg`],
      }
      
    ],
  },
];
