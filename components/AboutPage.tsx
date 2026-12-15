import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

/* Banner shown where the reference site uses a video thumbnail. */
const BANNER_IMAGE = "/sabelo/Heroone.jpeg";

const GALLERY_IMAGES = [
  // { src: "/sabelo/herodeux.jpeg", alt: "Sabelo editorial look" },
  { src: "/sabelo/_CZY8123.jpeg", alt: "Sabelo campaign look" },
  { src: "/sabelo/IMG_9661.jpg", alt: "Sabelo backstage fitting" },
];

const MISSION = [
  {
    title: "Design with meaning",
    detail:
      "Craft garments inspired by stage, storytelling and strong characters that represent individuality and self-expression.",
  },
  {
    title: "Balance creativity and quality",
    detail:
      "Deliver unique, limited pieces with consistent craftsmanship — made to last beyond trends.",
  },
  {
    title: "Build a loyal community",
    detail:
      "Create a space where people feel connected to sabelo's world, encouraging self-growth and confidence.",
  },
  {
    title: "Carry it worldwide",
    detail:
      "Share our aesthetics and craftsmanship with the world, while staying authentic to our roots in Zimbabwe.",
  },
];

export function AboutPage() {
  return (
    <>
      {/* Hero media — our image instead of the reference video */}
      <figure className="relative aspect-video max-h-[85svh] w-full overflow-hidden bg-[#f5f5f5]">
        <Image
          src={BANNER_IMAGE}
          alt="Sabelo campaign"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[50%_20%]"
        />
      </figure>

      <div className="mx-auto max-w-[1440px] px-[var(--gutter)]">
        {/* Intro */}
        <section aria-labelledby="about-page-heading" className="py-20 sm:py-24 lg:py-28">
          <p data-reveal className="text-center text-xs font-medium uppercase tracking-[0.06em] text-[#e0525c]">
            At its heart, Sabelo is guided by a simple philosophy:
          </p>
          <h1 id="about-page-heading" data-reveal className="mt-6" aria-label="Make you unforgettable.">
            <Image
              src="/mistral.svg"
              alt=""
              width={622}
              height={90}
              sizes="(max-width: 768px) 90vw, 704px"
              className="mx-auto h-auto w-[min(90vw,44rem)]"
            />
          </h1>

          <div data-reveal className="mx-auto mt-8 max-w-[65ch] space-y-6 text-center text-base leading-relaxed text-black/70 sm:text-lg">
            <p>
             The philosophy lies in the life of a garment. We believe that clothing should be made to outlive its first owner; to be cherished, passed down, gifted and given new meaning through the people who wear it. Rather than contributing to a culture of disposability, we aspire to create pieces that carry stories across lifetimes.
            </p>
            <p>
              Through slow-fashion processes such as hand-beading, we create garments that celebrate culturalinfluence, intentional design and longevity.
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section aria-label="Sabelo gallery" className="pb-24 lg:pb-28">
          <div data-stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {GALLERY_IMAGES.map((image) => (
              <figure
                key={image.src}
                className="group relative aspect-[3/4] rounded-4xl overflow-hidden bg-[#f5f5f5]"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-[50%_20%] transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </figure>
            ))}
          </div>
        </section>

        {/* Vision */}
        <section aria-labelledby="vision-heading" className="border-t border-black/15 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8">
            <div className="md:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#e0525c]">
                SABELO
              </p>
            </div>
            <div className="md:col-span-8">
              <h2
                id="vision-heading"
                data-reveal
                className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] text-black sm:text-4xl lg:text-5xl max-w-[26ch]"
              >
                Our Next Chapter
              </h2>
              <div data-reveal className="mt-8 space-y-6 text-base leading-relaxed text-black/70 sm:text-lg max-w-[62ch]">
                <p>
                From J-Sabelo to Sabelo. A new name, a continuing story. Planned for 2027, the relaunch marks the beginning of a new era for Sabelo: one that remains connected to its origins while looking towards the future.
                </p>
                    <Link
                    href="/collection"
                    className="home-btn gap-2 text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  >
                    Explore the collection
                    <ArrowUpRight className="size-4" strokeWidth={2} />
                  </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        {/* <section aria-labelledby="mission-heading" className="border-t border-black/15 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8">
            <div className="md:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#e0525c]">
                Our mission
              </p>
            </div>
            <div className="md:col-span-8">
              <h2
                id="mission-heading"
                data-reveal
                className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] text-black sm:text-4xl lg:text-5xl"
              >
                What guides every piece
              </h2>

              <ul data-reveal className="mt-10 divide-y divide-black/15 border-y border-black/15">
                {MISSION.map((item, index) => (
                  <li
                    key={item.title}
                    className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-6 sm:grid-cols-[4rem_1fr] sm:gap-x-6"
                  >
                    <span className="pt-1 text-sm tabular-nums text-[#e0525c]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-black sm:text-xl">
                        {item.title}
                      </p>
                      <p className="mt-1 max-w-[55ch] text-base leading-snug text-black/70">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div data-reveal className="mt-12">
                <Link href="/collection" className="home-btn group inline-flex items-center gap-2">
                  Discover our collections
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </div>
        </section> */}
      </div>
    </>
  );
}
