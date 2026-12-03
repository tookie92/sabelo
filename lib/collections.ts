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
  looks: Look[];
}

const BLOB = "https://23mfznma7f9w4umg.public.blob.vercel-storage.com";

export const COLLECTIONS: Collection[] = [
  {
    slug: "be-free",
    name: "Be Free",
    index: "01",
    tagline: "Unbothered. Unfiltered. Unmissable.",
    description:
      "Light, loud and made to move. Be Free is the chapter for entrances without permission.",
    cover: `${BLOB}/1790480015053-7un1xg8dgcw-0.jpg`,
    looks: [
      {
        id: "tracy-set",
        name: "TRACY SET",
        priceLabel: "$102.00",
        images: [
          `${BLOB}/1794107589098-9csvy38aifc-0.jpeg`,
          `${BLOB}/1794107589099-7q6y560h91r-1.jpeg`,
        ],
      },
      {
        id: "crown",
        name: "CROWN",
        priceLabel: "$35.00",
        images: [
          `${BLOB}/1792043452652-e7xmn8ue3pn-0.jpeg`,
          `${BLOB}/1792474991567-8hnwtw96fge-0.jpeg`,
        ],
      },
      {
        id: "careless-club-set",
        name: "CARELESS CLUB SET",
        priceLabel: "From $138.00",
        images: [
          `${BLOB}/1791550128933-1w8s974f6bb-0.jpeg`,
          `${BLOB}/1791550128934-m3esba9fes-1.jpeg`,
        ],
      },
      {
        id: "yuki-slash-1-club-set",
        name: "YUKI SLASH 1 CLUB SET",
        priceLabel: "$144.00",
        images: [`${BLOB}/1791550663968-c3d60t7c7rw-0.jpeg`],
      },
      {
        id: "iris-belle",
        name: "IRIS BELLE",
        images: [`${BLOB}/1790403496829-lqk3qfp49mn-1.jpeg`],
      },
      {
        id: "miranda-set",
        name: "MIRANDA SET",
        images: [`${BLOB}/1790413269480-r3tgajl472q-0.jpeg`],
      },
    ],
  },
  {
    slug: "warm-portals",
    name: "Warm Portals",
    index: "02",
    tagline: "Soft glow, open doors, golden hour.",
    description:
      "Texture, shimmer and a little theatre. Warm Portals gathers the pieces that glow from the inside.",
    cover: `${BLOB}/1791265570992-8fo7iatkrux-0.jpg`,
    looks: [
      {
        id: "slash-yuki-2-club-set",
        name: "SLASH YUKI 2 CLUB SET",
        priceLabel: "$143.00",
        images: [`${BLOB}/1791437491540-fstoldi4upq-0.jpg`],
      },
      {
        id: "dongfest",
        name: "DONGFEST",
        priceLabel: "From $200.00",
        images: [`${BLOB}/1791266126699-844dtq8jvqc-0.jpg`],
      },
      {
        id: "careless-blossom-set",
        name: "CARELESS BLOSSOM SET",
        priceLabel: "From $219.00",
        images: [`${BLOB}/1791265570992-8fo7iatkrux-0.jpg`],
      },
      {
        id: "stunning-pink-set",
        name: "STUNNING PINK SET",
        priceLabel: "From $83.00",
        images: [
          `${BLOB}/1791510267299-deiejtw68o-0.jpeg`,
          `${BLOB}/1791510272915-2bpz0fgocgx-0.jpeg`,
        ],
      },
      {
        id: "glinda-set",
        name: "GLINDA SET",
        priceLabel: "From $131.00",
        images: [`${BLOB}/1790412881690-0or8movn84r-0.jpeg`],
      },
      {
        id: "glinda-top",
        name: "GLINDA TOP",
        soldOut: true,
        images: [`${BLOB}/1790412763026-4uugwm0c2jf-0.jpeg`],
      },
      {
        id: "glinda-skirt",
        name: "GLINDA SKIRT",
        soldOut: true,
        images: [`${BLOB}/1789574063469-n6l2zdnf7mc-9.webp`],
      },
      {
        id: "glinda-long-skirt-train",
        name: "GLINDA'S LONG SKIRT TRAIN",
        soldOut: true,
        images: [`${BLOB}/1790226611335-yvpnrcz7vvq-0.webp`],
      },
    ],
  },
];

export function getCollection(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
