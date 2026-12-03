import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { CollectionDetail } from "@/components/CollectionDetail";
import { COLLECTIONS, getCollection } from "@/lib/collections";

export function generateStaticParams() {
  return COLLECTIONS.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/collection/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return {
    title: `${collection.name} | Sabelo`,
    description: collection.tagline,
  };
}

export default async function CollectionSlugPage({
  params,
}: PageProps<"/collection/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  return (
    <PageShell>
      <CollectionDetail collection={collection} />
    </PageShell>
  );
}
