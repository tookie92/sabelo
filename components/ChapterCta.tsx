import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/collections";

const latest = COLLECTIONS[COLLECTIONS.length - 1];

export function ChapterCta() {
  return (
    <section
      id="chapter"
      aria-labelledby="chapter-heading"
      className="relative isolate flex min-h-[34rem] items-center overflow-hidden border-t border-white/15 bg-[#0a0a0a] px-[var(--gutter)] py-24 sm:min-h-[40rem] lg:min-h-[46rem]"
    >
      <Image
        src={latest.cover}
        alt=""
        fill
        quality={80}
        sizes="100vw"
        className="-z-10 object-cover object-[50%_25%] opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-[#0a0a0a]/80"
      />

      <div className="mx-auto w-full max-w-[1440px]">
        <h2
          id="chapter-heading"
          data-reveal
          className="home-display max-w-[14ch] text-[clamp(3rem,10vw,10rem)]"
        >
          A new chapter is taking shape
        </h2>

        <div
          data-reveal
          style={{ "--d": "10%" } as CSSProperties}
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-12"
        >
          <Link
            href="/collection"
            className="home-btn gap-2 text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore the collection
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </Link>
          <p className="max-w-[34ch] text-sm leading-relaxed text-white/75">
            {`Two chapters so far: ${COLLECTIONS.map((c) => c.name).join(" and ")}. Step inside every piece.`}
          </p>
        </div>
      </div>
    </section>
  );
}
