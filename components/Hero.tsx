"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/view2.png",
    alt: "Campaign editorial look 1",
  },
  {
    src: "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1790480009215-e3bmduolhk9-0.jpg",
    alt: "Campaign editorial look 2",
  },
  {
    src: "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1790480079820-rbkyem34oon-0.jpg",
    alt: "Campaign editorial look 3",
  },
];

const HERO_WORD = "sabelo";

export function Hero() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="home-hero" aria-label="Featured campaign">
      {/* Full-bleed crossfading campaign panes */}
      <div className="home-hero__pane">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive
                  ? "opacity-100 z-[1] home-hero__slide--active"
                  : "opacity-0 z-0"
              }`}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                quality={95}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}
      </div>

      {/* Giant animated display wordmark */}
      <div className="home-hero__mark">
        <h1 className="home-word" aria-label={HERO_WORD}>
          {HERO_WORD.split("").map((char, index) => (
            <span key={`${char}-${index}`} className="home-word__mask">
              <span
                className="home-word__char"
                style={{ "--i": index } as React.CSSProperties}
              >
                {char}
              </span>
            </span>
          ))}
        </h1>
      </div>

      {/* Bottom CTAs */}
      {/* <div className="home-hero__foot">
        <Link href="#new-arrivals" className="home-btn">
          Shop the new collection
        </Link>
        <Link href="#lookbook" className="home-link">
          View lookbook
        </Link>
      </div> */}

      {/* Pause / Play motion control */}
      <div className="home-hero__ctl">
        <button
          type="button"
          className="home-hero__pp"
          data-paused={paused ? "true" : "false"}
          aria-label={paused ? "Play motion" : "Pause motion"}
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? (
            <Play className="size-4 fill-current" />
          ) : (
            <Pause className="size-4 fill-current" />
          )}
        </button>
      </div>
    </section>
  );
}
