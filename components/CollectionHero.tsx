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
  description?: string;
  /** Right-hand meta, e.g. "08 pieces". */
  meta?: string;
  /** Optional hero video (MP4) rendered in place of the cover image. */
  video?: string;
  /** Element id the scroll cue jumps to. */
  scrollTo?: string;
}

export function CollectionHero({
  title = "collections",
  image = "/sabelo/_CZY8204.jpeg",
  alt = "Sabelo collection campaign",
  label = "Collections",
  position = "50% 50%",
  compact = false,
  meta,
  scrollTo,
  video,
  description,
}: CollectionHeroProps) {
  const hasFoot = Boolean(description || meta || scrollTo);

  return (
    <section className="home-hero" aria-label={label}>
      <div className="home-hero__pane">
        {video ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: position }}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={image}
            aria-label={alt}
          >
            <source src={video} type="video/mp4" />
          </video>
        ) : (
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
        )}
      </div>

      <div className="home-hero__mark">
        <h1
          className="home-word"
          style={
            compact
              ? { fontSize: "clamp(1.875rem, 5vw, 4.5rem)" }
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
          <div
            className="flex min-w-0 flex-1 flex-col items-start gap-2"
            style={{ paddingRight: 0 }}
          >
            {description && (
              <p className="max-w-[62ch] text-sm leading-snug text-black/90 sm:text-base">
                {description}
              </p>
            )}
          </div>
        <div className="flex shrink-0 items-center gap-5 text-sm text-black/90">
            {/* {meta && <span className="tabular-nums">{meta}</span>} */}
            {scrollTo && (
              <a
                href={`#${scrollTo}`}
                aria-label="Scroll to the pieces"
                className="inline-flex size-11 items-center justify-center rounded-full border border-black/50 transition-colors hover:bg-black/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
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