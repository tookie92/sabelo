"use client";

import * as React from "react";
import Image from "next/image";
import { Images } from "lucide-react";
import type { Collection } from "@/lib/collections";

const pad = (n: number) => String(n).padStart(2, "0");

export function CollectionViewer({ collection }: { collection: Collection }) {
  const { looks } = collection;
  const count = looks.length;

  const [active, setActive] = React.useState(0);
  const [view, setView] = React.useState(0);
  const [mounted, setMounted] = React.useState<ReadonlySet<number>>(
    () => new Set([0])
  );

  const warm = React.useCallback((index: number) => {
    setMounted((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next.size === prev.size ? prev : next;
    });
  }, []);

  const look = looks[active];
  const status = look.soldOut ? "Sold out" : look.priceLabel;

  return (
    <section
      id="looks"
      aria-label={`${collection.name} looks`}
      className="grid scroll-mt-[var(--header-h)] grid-cols-1 gap-3 px-[var(--gutter)] pt-8 pb-[clamp(3rem,8vh,5rem)] md:grid-cols-2 md:gap-6"
    >
      {/* Main image: pinned under the header while the grid scrolls */}
      <div className="sticky top-[var(--header-h)] z-10 bg-white py-2 md:top-[calc(var(--header-h)+0.75rem)] md:self-start md:py-0">
        <div className="relative h-[clamp(14rem,38svh,26rem)] overflow-hidden rounded-xl bg-[#121212] md:h-[max(22rem,calc(100svh-var(--header-h)-3rem))]">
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
            {/* <p className="inline-flex min-h-11 items-center rounded-full bg-white/70 px-4 text-sm text-black backdrop-blur-sm">
              {collection.name} ({collection.index})
            </p> */}
            {/* <p
              aria-hidden="true"
              className="flex min-h-11 items-center rounded-full bg-white/70 px-4 text-sm tabular-nums text-black backdrop-blur-sm"
            >
              {pad(active + 1)} / {pad(count)}
            </p> */}
          </div>

          {/* Caption + action */}
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 sm:inset-x-5 sm:bottom-5">
            <div className="min-w-0">
              {/* <p className="text-xs font-medium uppercase tracking-[0.06em] text-black/75">
                Look {pad(active + 1)} of {pad(count)}
              </p> */}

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
                      className="group flex h-11 w-10 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <span
                        className={`h-0.5 w-6 transition-colors ${
                          j === view
                            ? "bg-[#f5f5f5]"
                            : "bg-black/45 group-hover:bg-black/80"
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
                {/* <span className="text-xl font-semibold uppercase leading-tight tracking-tight text-black sm:text-3xl">
                  {look.name}
                </span> */}
                {/* {status && (
                  <span
                    className={`text-sm tabular-nums ${
                      look.soldOut ? "text-[#ff8a92]" : "text-black/75"
                    }`}
                  >
                    {status}
                  </span>
                )} */}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Looks grid */}
      <ul
        data-stagger
        className="grid grid-cols-2 content-start gap-2 sm:grid-cols-2 md:grid-cols-2 md:gap-3"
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
                onClick={() => {
                  setActive(i);
                  setView(0);
                  warm(i);
                }}
                onPointerEnter={() => warm(i)}
                onFocus={() => warm(i)}
                className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-xl bg-[#f5f5f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f5f5] motion-reduce:transition-none"
              >
                <Image
                  src={item.images[0]}
                  alt=""
                  fill
                  quality={80}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className={`object-cover object-[50%_20%] transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04] motion-reduce:transition-none ${
                    item.soldOut ? "grayscale" : ""
                  }`}
                />

                {item.images.length > 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-white/75 px-2 py-0.5 text-xs tabular-nums text-black"
                  >
                    <Images className="size-3" strokeWidth={1.8} />
                    {item.images.length}
                  </span>
                )}

                {/* {item.soldOut && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 left-1.5 rounded-full bg-white/85 px-2 py-0.5 text-xs font-medium text-black"
                  >
                    Sold out
                  </span>
                )} */}

                {/* Hover title
                <span className="pointer-events-none absolute inset-0 flex items-end justify-start bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none">
                  <span className="text-sm font-semibold uppercase tracking-[0.04em] text-white">
                    {item.name}
                  </span>
                </span> */}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border-2 border-black"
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