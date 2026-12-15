import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Banner shown where the reference site uses a video thumbnail. */
const BANNER_IMAGE = "/sabelo/Heroone.jpeg";

const GALLERY_IMAGES = [
  { src: "/sabelo/herodeux.jpeg", alt: "Sabelo editorial look" },
  { src: "/sabelo/_CZY7971.jpeg", alt: "Sabelo campaign look" },
  { src: "/sabelo/_CZY8049.jpeg", alt: "Sabelo backstage fitting" },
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
            About us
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
              Sabelo is a fashion and costume house born from a love of stage,
              storytelling and strong silhouettes. Founded in Harare, Zimbabwe, it
              designs clothing that lets each person step into their own moment —
              present, confident, remembered.
            </p>
            <p>
              For us, fashion is not just fabric. It is identity, expression and
              presence. Every piece is designed to say something about who you are
              and what you stand for.
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section aria-label="Sabelo gallery" className="pb-24 lg:pb-28">
          <div data-stagger className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {GALLERY_IMAGES.map((image) => (
              <figure
                key={image.src}
                className="group relative aspect-[3/4] overflow-hidden bg-[#f5f5f5]"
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
                Our vision
              </p>
            </div>
            <div className="md:col-span-8">
              <h2
                id="vision-heading"
                data-reveal
                className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] text-black sm:text-4xl lg:text-5xl max-w-[26ch]"
              >
                To become the house people remember.
              </h2>
              <div data-reveal className="mt-8 space-y-6 text-base leading-relaxed text-black/70 sm:text-lg max-w-[62ch]">
                <p>
                  We aim to become a reference for fashion that empowers people to
                  feel like the main character in their own story. We believe
                  culture, creativity and confidence belong together — and every
                  sabelo garment carries that belief.
                </p>
                <p>
                  We also strive to lift stage and costume-inspired fashion beyond
                  the niche. To us, it deserves the same respect as any other art
                  form. We do not just make clothes, we make an expression — one
                  made to be remembered.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section aria-labelledby="mission-heading" className="border-t border-black/15 py-20 sm:py-24 lg:py-28">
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
        </section>
      </div>
    </>
  );
}
