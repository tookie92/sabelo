import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { CollectionDetail } from "@/components/CollectionDetail";
import { getCollections, getCollection } from "@/lib/collections";
import { Suspense } from "react";

export default async function CollectionSlugPage({
  params,
}: PageProps<"/collection/[slug]">) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageShell>
        <CollectionDetail collection={collection} />
      </PageShell>
    </Suspense>
  );
}