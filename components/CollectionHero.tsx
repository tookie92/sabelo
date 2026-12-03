import Image from "next/image";
import { ArrowDown } from "lucide-react";

interface CollectionHeroProps {
  title?: string;
  image?: string;
  alt?: string;
  label?: string;
  /** CSS object-position for the cover image. */
  position?: string;
  /** Shrinks the wordmark for long titles. */
  compact?: boolean;
  /** Short line shown at the bottom-left of the hero. */
  tagline?: string;
  /** Right-hand meta, e.g. "08 pieces". */
  meta?: string;
  /** Element id the scroll cue jumps to. */
  scrollTo?: string;
}

export function CollectionHero({
  title = "collection",
  image = "/view.png",
  alt = "Sabelo collection campaign",
  label = "Collection",
  position = "50% 50%",
  compact = false,
  tagline,
  meta,
  scrollTo,
}: CollectionHeroProps) {
  const hasFoot = Boolean(tagline || meta || scrollTo);

  return (
    <section className="home-hero" aria-label={label}>
      <div className="home-hero__pane">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>

      <div className="home-hero__mark">
        <h1
          className="home-word"
          style={
            compact
              ? { fontSize: "clamp(2.75rem, 9.5vw, 10rem)" }
              : undefined
          }
        >
          {title}
        </h1>
      </div>

      {hasFoot && (
        <div
          className="home-hero__foot justify-between"
          style={{ paddingRight: 0 }}
        >
          {tagline && (
            <p className="max-w-[30ch] text-sm leading-snug text-white/90 sm:text-base">
              {tagline}
            </p>
          )}
          <div className="ml-auto flex items-center gap-5 text-sm text-white/90">
            {meta && <span className="tabular-nums">{meta}</span>}
            {scrollTo && (
              <a
                href={`#${scrollTo}`}
                aria-label="Scroll to the pieces"
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-[#0a0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowDown className="size-4" strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
