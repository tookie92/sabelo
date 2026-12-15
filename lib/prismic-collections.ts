import { createClient, type PrismicDocument } from "@prismicio/client";

const repositoryName = process.env.PRISMIC_REPOSITORY_NAME;
const accessToken = process.env.PRISMIC_ACCESS_TOKEN;

export const prismic = repositoryName
  ? createClient(repositoryName, { accessToken })
  : null;

export interface PrismicLook {
  id: string;
  name: string;
  images: string[];
  priceLabel?: string;
  soldOut?: boolean;
}

export interface PrismicCollection {
  slug: string;
  name: string;
  index: string;
  tagline: string;
  description: string;
  cover: string;
  heroImage?: string;
  heroVideo?: string;
  looks: PrismicLook[];
}

function mediaUrl(value: unknown): string | undefined {
  if (!value || typeof value !== "object") return undefined;
  const url = (value as { url?: unknown }).url;
  return typeof url === "string" ? url : undefined;
}

function str(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    const text = value
      .map((block) => (block && typeof block === "object" ? (block as { text?: unknown }).text : undefined))
      .filter((t): t is string => typeof t === "string")
      .join(" ");
    return text || undefined;
  }
  return undefined;
}

function parseLooks(raw: unknown): PrismicLook[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item, i) => {
    const d = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
    const images = Array.isArray(d.images)
      ? (d.images as unknown[])
          .map((item) => mediaUrl(item) ?? mediaUrl((item as { image?: unknown } | null)?.image))
          .filter((u): u is string => Boolean(u))
      : [];
    const name = str(d.name) ?? `Look ${i + 1}`;
    const price = str(d.price_label) ?? str(d.priceLabel);
    return {
      id: str(d.id) ?? str(d.slug) ?? `${name}-${i}`,
      name,
      images: images.length > 0 ? images : ["/sabelo/_CZY8049.jpeg"],
      ...(price ? { priceLabel: price } : {}),
      ...(d.sold_out === true || d.soldOut === true ? { soldOut: true } : {}),
    };
  });
}

function parseCollection(data: Record<string, unknown>, fallbackSlug: string): PrismicCollection {
  const cover = mediaUrl(data.cover) ?? "/sabelo/_CZY8049.jpeg";
  const heroImage = mediaUrl(data.hero_image) ?? mediaUrl(data.heroImage);
  const heroVideo = str(data.hero_video) ?? str(data.heroVideo);
  return {
    slug: str(data.slug) ?? fallbackSlug,
    name: str(data.name) ?? "Collection",
    index: str(data.index) ?? "00",
    tagline: str(data.tagline) ?? "",
    description: str(data.description) ?? "",
    cover,
    ...(heroImage ? { heroImage } : {}),
    ...(heroVideo ? { heroVideo } : {}),
    looks: parseLooks(data.looks),
  };
}

export async function getCollections(): Promise<PrismicCollection[]> {
  if (!prismic) return [];
  const docs: PrismicDocument[] = await prismic.getAllByType("collection");
  return docs.map((doc) => parseCollection(doc.data as Record<string, unknown>, doc.id));
}

export async function getCollection(slug: string): Promise<PrismicCollection | null> {
  const collections = await getCollections();
  return collections.find((c) => c.slug === slug) ?? null;
}