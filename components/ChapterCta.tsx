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
      className="relative isolate flex min-h-[34rem] items-center overflow-hidden border-t border-black/15 bg-white px-[var(--gutter)] py-24 sm:min-h-[40rem] lg:min-h-[46rem]"
    >
      <Image
        src={'/sabelo/_CZY8204.jpeg'}
        alt=""
        fill
        quality={80}
        sizes="100vw"
        className="-z-10 object-cover object-[40%_50%] opacity-90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#f9f9f9]/20 via-[#f9f9f9]/5 to-[#f9f9f9]/10"
      />

      <div className="mx-auto text-white w-full max-w-[1440px]">
        <h2
          id="chapter-heading"
          data-reveal
          className="home-display text-black max-w-[14ch] text-[clamp(3rem,10vw,10rem)]"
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
            className="home-btn gap-2 text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Explore the collection
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </Link>
          {/* <p className="max-w-[34ch] text-sm leading-relaxed text-black/75">
            {`Two chapters so far: ${COLLECTIONS.map((c) => c.name).join(" and ")}. Step inside every piece.`}
          </p> */}
        </div>
      </div>
    </section>
  );
}
