"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import type { Collection } from "@/lib/collections";

const pad = (n: number) => String(n).padStart(2, "0");

/** The look itself plus its two neighbours, so arrows and swipes feel instant. */
const around = (index: number, count: number) => [
  index,
  (index + 1) % count,
  (index - 1 + count) % count,
];

export function CollectionViewer({ collection }: { collection: Collection }) {
  const { looks } = collection;
  const count = looks.length;

  const [active, setActive] = React.useState(0);
  const [view, setView] = React.useState(0);
  // Only mount (and therefore download) the images that are close to being seen.
  const [mounted, setMounted] = React.useState<ReadonlySet<number>>(
    () => new Set(around(0, count))
  );
  const touchStart = React.useRef<{ x: number; y: number } | null>(null);

  const warm = React.useCallback(
    (index: number) => {
      setMounted((prev) => {
        const next = new Set(prev);
        around(index, count).forEach((i) => next.add(i));
        return next.size === prev.size ? prev : next;
      });
    },
    [count]
  );

  const go = React.useCallback(
    (index: number) => {
      const target = (index + count) % count;
      setActive(target);
      setView(0);
      warm(target);
    },
    [count, warm]
  );

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const el = event.target as HTMLElement | null;
      if (
        el &&
        (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
      ) {
        return;
      }
      if (event.key === "ArrowRight") go(active + 1);
      if (event.key === "ArrowLeft") go(active - 1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, go]);

  const onTouchStart = (event: React.TouchEvent) => {
    const t = event.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = event.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(active + (dx < 0 ? 1 : -1));
    }
  };

  const look = looks[active];
  const status = look.soldOut ? "Sold out" : look.priceLabel;

  return (
    <section
      id="looks"
      aria-label={`${collection.name} viewer`}
      className="grid scroll-mt-[var(--header-h)] grid-cols-1 gap-3 px-[var(--gutter)] pt-3 pb-[clamp(3rem,8vh,5rem)] md:grid-cols-2 md:gap-6"
    >
      {/* Main image: pinned under the header while the grid scrolls */}
      <div className="sticky top-[var(--header-h)] z-10 bg-[#0a0a0a] py-2 md:top-[calc(var(--header-h)+0.75rem)] md:self-start md:py-0">
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative h-[clamp(17rem,52svh,36rem)] touch-pan-y overflow-hidden rounded-xl bg-[#121212] md:h-[max(28rem,calc(100svh-var(--header-h)-1.5rem))]"
        >
          {looks.map((item, i) =>
            mounted.has(i)
              ? item.images.map((src, j) => {
                  const visible = i === active && j === view;
                  return (
                    <Image
                      key={src}
                      src={src}
                      alt={`${item.name}, view ${j + 1} of ${item.images.length}`}
                      fill
                      priority={i === 0 && j === 0}
                      quality={90}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      aria-hidden={!visible}
                      className={`object-contain transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                        visible ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  );
                })
              : null
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0a]/85 to-transparent"
          />

          {/* Top bar */}
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5">
            <Link
              href="/collection#archive"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0a0a0a]/70 pl-3 pr-4 text-sm text-white backdrop-blur-sm transition-colors hover:bg-[#0a0a0a] focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowLeft className="size-4" strokeWidth={1.5} />
              Collection
            </Link>
            <p
              aria-hidden="true"
              className="flex min-h-11 items-center rounded-full bg-[#0a0a0a]/70 px-4 text-sm tabular-nums text-white backdrop-blur-sm"
            >
              {pad(active + 1)} / {pad(count)}
            </p>
          </div>

          {/* Previous / next look */}
          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous piece"
                onClick={() => go(active - 1)}
                className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0a0a0a]/70 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0a0a0a] focus-visible:outline-2 focus-visible:outline-white sm:left-5"
              >
                <ArrowLeft className="size-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Next piece"
                onClick={() => go(active + 1)}
                className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0a0a0a]/70 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0a0a0a] focus-visible:outline-2 focus-visible:outline-white sm:right-5"
              >
                <ArrowRight className="size-5" strokeWidth={1.5} />
              </button>
            </>
          )}

          {/* Caption + action */}
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 sm:inset-x-5 sm:bottom-5">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-white/75">
                {collection.name} ({collection.index})
              </p>

              {look.images.length > 1 && (
                <div
                  role="group"
                  aria-label={`${look.name} views`}
                  className="-ml-2 mt-1 flex"
                >
                  {look.images.map((src, j) => (
                    <button
                      key={src}
                      type="button"
                      aria-label={`Show view ${j + 1} of ${look.images.length}`}
                      aria-pressed={j === view}
                      onClick={() => setView(j)}
                      className="group flex h-11 w-10 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span
                        className={`h-0.5 w-6 transition-colors ${
                          j === view
                            ? "bg-white"
                            : "bg-white/45 group-hover:bg-white/80"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}

              <p
                aria-live="polite"
                className={`flex flex-wrap items-baseline gap-x-3 ${
                  look.images.length > 1 ? "" : "mt-2"
                }`}
              >
                <span className="text-xl font-semibold uppercase leading-tight tracking-tight text-white sm:text-3xl">
                  {look.name}
                </span>
                {status && (
                  <span
                    className={`text-sm tabular-nums ${
                      look.soldOut ? "text-[#ff8a92]" : "text-white/75"
                    }`}
                  >
                    {status}
                  </span>
                )}
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Looks grid */}
      <ul
        data-stagger
        className="grid grid-cols-3 content-start gap-2 md:grid-cols-2 md:gap-3"
      >
        {looks.map((item, i) => {
          const isActive = i === active;
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={isActive}
                aria-label={`View ${item.name}${
                  item.soldOut ? " (sold out)" : ""
                }`}
                onClick={() => go(i)}
                onPointerEnter={() => warm(i)}
                onFocus={() => warm(i)}
                className={`group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-xl bg-[#161616] transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f5f5] motion-reduce:transition-none ${
                  isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.images[0]}
                  alt=""
                  fill
                  quality={80}
                  sizes="(min-width: 768px) 25vw, 33vw"
                  className={`object-cover object-[50%_20%] transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04] motion-reduce:transition-none ${
                    item.soldOut ? "grayscale" : ""
                  }`}
                />

                {item.images.length > 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-[#0a0a0a]/75 px-2 py-0.5 text-xs tabular-nums text-white"
                  >
                    <Images className="size-3" strokeWidth={1.8} />
                    {item.images.length}
                  </span>
                )}

                {item.soldOut && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 left-1.5 rounded-full bg-[#0a0a0a]/85 px-2 py-0.5 text-xs font-medium text-white"
                  >
                    Sold out
                  </span>
                )}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border-2 border-white"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
