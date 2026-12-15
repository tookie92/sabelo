import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/collections";

export function Archive() {
  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="px-[var(--gutter)] pt-[clamp(4rem,10vh,7rem)] pb-[clamp(4rem,10vh,7rem)]"
    >
      <div
        data-reveal
        className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end"
      >
        <h2
          id="archive-heading"
          className="home-display md:col-span-8 text-[clamp(3rem,10vw,9rem)]"
        >
          The Archive
        </h2>
        {/* <p className="md:col-span-4 max-w-[38ch] text-sm leading-relaxed text-black/70 md:justify-self-end">
          Two chapters, two moods. Pick a door and walk through every piece,
          from the first sketch to the final fitting.
        </p> */}
      </div>

      <div
        data-stagger
        className="mt-12 grid grid-cols-1 gap-3 sm:mt-16 md:grid-cols-2 md:gap-4"
      >
        {COLLECTIONS.map((collection) => (
          <Link
            key={collection.slug}
            href={`/collection/${collection.slug}`}
            aria-label={`Explore ${collection.name}`}
            className="group relative block aspect-[4/5] rounded-[5%] overflow-hidden bg-[#f5f5f5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
          >
            <Image
              src={collection.cover}
              alt={collection.name}
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[50%_20%] transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0a0a0a]/85 to-transparent"
            />

            <span className="absolute left-5 top-5 text-xs font-semibold tracking-[0.08em] text-black/80 sm:left-7 sm:top-7">
              ({collection.index})
            </span>

            <span className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-black/50 text-black transition-colors duration-300 group-hover:bg-black/80 group-hover:text-white sm:right-7 sm:top-7">
              <ArrowUpRight className="size-5" strokeWidth={1.5} />
            </span>

            <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-7 sm:bottom-7">
              <h3 className="home-display  text-[clamp(2.25rem,5.5vw,5rem)]">
                {collection.name}
              </h3>
              <p className="mt-3 max-w-[32ch] text-sm text-white">
                {collection.tagline}
              </p>
              <span className="home-link mt-5 text-black">
                Explore the collection
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
