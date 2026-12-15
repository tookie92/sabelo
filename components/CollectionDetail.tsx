import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CollectionHero } from "@/components/CollectionHero";
import { CollectionViewer } from "@/components/CollectionViewer";
import { COLLECTIONS, type Collection } from "@/lib/collections";

export function CollectionDetail({ collection }: { collection: Collection }) {
  const next = COLLECTIONS.find((c) => c.slug !== collection.slug);

  return (
    <>
      <CollectionHero
        title={collection.name}
        image={collection.heroImage ?? collection.cover}
        video={collection.heroVideo}
        description={collection.description}
        alt={`${collection.name} campaign`}
        label={collection.name}
        position="50% 25%"
        compact
        meta={`${String(collection.looks.length).padStart(2, "0")} pieces`}
        scrollTo="looks"
      />
      <CollectionViewer collection={collection} />

      {next && (
        <section
          aria-label="Next collection"
          className="border-t border-black/15"
        >
          <Link
            href={`/collection/${next.slug}`}
            className="group relative flex min-h-[18rem] items-end justify-between gap-6 overflow-hidden px-[var(--gutter)] py-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#f5f5f5]"
          >
            <Image
              src={next.cover}
              alt=""
              fill
              quality={80}
              sizes="100vw"
              className="object-cover object-[50%_25%] opacity-35 transition-all duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03] group-hover:opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/85 via-[#0a0a0a]/30 to-transparent"
            />
            <div className="relative">
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-black/70">
                Next chapter ({next.index})
              </p>
              <p className="home-display mt-3 text-[clamp(2.5rem,8vw,7rem)]">
                {next.name}
              </p>
            </div>
            <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-black/50 transition-colors duration-300 group-hover:bg-black/80 group-hover:text-white">
              <ArrowUpRight className="size-5" strokeWidth={1.5} />
            </span>
          </Link>
        </section>
      )}
    </>
  );
}
