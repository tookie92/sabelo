import Image from "next/image";
import Link from "next/link";
import { Mr_Dafoe } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

const signature = Mr_Dafoe({ subsets: ["latin"], weight: "400", display: "swap" });

const PROFILE = { name: "sabelo", role: "Creative Director", location: "Harare, Zimbabwe" };
const SIGNATURE_ROWS = [
  { label: "Name", value: PROFILE.name },
  { label: "Role", value: PROFILE.role },
  { label: "Location", value: PROFILE.location },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative bg-white text-black overflow-hidden pt-16 pb-24 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36">
      <div className="mx-auto max-w-[1440px] px-[var(--gutter)]">
        <div className="flex flex-col gap-0">
          <h2 id="about-heading" data-reveal className="font-black uppercase select-none leading-[0.76] tracking-[-0.055em] text-8xl -ml-[0.04em]">
            ABOUT
          </h2>
          <h2 aria-label="sabelo">
            <Image
              src="/sabelo_fin.svg"
              alt=""
              width={960}
              height={929}
              sizes="(max-width: 768px) 96px, 160px"
              className="h-24 w-auto -mt-3.5 sm:h-32 lg:h-40"
            />
          </h2>
        </div>
        {/* <div className="mt-2 sm:mt-3 grid grid-cols-1 md:grid-cols-12 gap-y-4 items-start">
          <div className="md:col-span-2 pt-1">
            <span className="inline-block text-xs font-medium uppercase tracking-[0.06em] text-[#e0525c]">sabelo</span>
          </div>
          <div className="md:col-span-9 lg:col-span-8">
            <p data-reveal className="text-2xl sm:text-3xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.08] max-w-[27ch]">
              What happens when stage energy, fearless craftsmanship, and editorial vision collide in one house?
            </p>
          </div>
        </div> */}

        {/* <div className="mt-14 sm:mt-20 lg:mt-24 grid grid-cols-1 gap-y-12 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-x-8 md:items-stretch lg:grid-cols-12"> */}
        <div className="mt-14 sm:mt-20 lg:mt-2 flex mx-auto w-full gap-x-8">
          {/* <div data-reveal className="order-1 flex flex-col md:order-2 lg:col-span-4 lg:col-start-9 w-1/2">
            <figure className="group relative flex flex-1 flex-col bg-[#f2f1ec] p-3 pb-12 shadow-[0_24px_60px_rgba(0,0,0,0.75)] rotate-[1.5deg] transition-[rotate] duration-300 hover:rotate-0 motion-reduce:transition-none sm:p-3.5 sm:pb-14">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#f5f5f5] md:aspect-auto md:min-h-[15rem]">
                <Image src="/sabelo/sabelo fin.jpg" alt="Portrait of the designer" fill sizes="(max-width: 768px) 90vw, (max-width: 1280px) 40vw, 380px" className="object-cover object-top sepia-[0.16] contrast-[1.08] brightness-[0.95] transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
              </div>
            </figure>
            {/* <dl className="mt-8">
              {SIGNATURE_ROWS.map((row) => (
                <div key={row.label} className="flex items-baseline gap-5 border-b border-black/80 py-3 last:border-b-0">
                  <dt className="w-24 shrink-0 text-sm uppercase tracking-[0.04em] text-black/90">{row.label}</dt>
                  <dd className={`${signature.className} text-3xl leading-[1.25] sm:text-4xl`}>{row.value}</dd>
                </div>
              ))}
            </dl> 
          </div> */}

          <article data-reveal aria-label="About sabelo" className="order-2 flex flex-col md:order-1 lg:col-span-6 lg:col-start-3 ">
            {/* <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2  border-black pb-6">
              <p className="text-3xl font-semibold uppercase tracking-[-0.03em] sm:text-4xl">{PROFILE.name}</p>
              <p className="text-sm leading-snug text-black/75 sm:text-right">
                Fashion & costume designer
                <span className="block text-black/60">{PROFILE.location}</span>
              </p>
            </header> */}
            <div className="mt-8 space-y-5 text-base leading-relaxed text-black/75 sm:text-lg">
              <p>Sabelo is an independent Zimbabwean slow fashion brand rooted in culture, identity and a contemporary approach to design. Each piece is an exploration of form, texture and meaning, shaped by a desire to create thoughtfully, wear intentionally and preserve the stories held within the things we make.</p>
            </div>
            <div className="mt-10">
              <Link href="/about" className="home-btn group inline-flex items-center gap-2">
                Discover our story
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.8} />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
