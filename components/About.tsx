import Image from "next/image";
import Link from "next/link";
import { Mr_Dafoe } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

/* Handwritten face used only for the "signature" values under the photo. */
const signature = Mr_Dafoe({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const ABOUT_POLAROID_IMAGE =
  "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1790480015053-7un1xg8dgcw-0.jpg";

/* Edit the content below to match the real resume. */
const PROFILE = {
  name: "sabelo",
  role: "Creative Director",
  location: "Ho Chi Minh City",
};

type Row = { period: string; title: string; detail: string; href?: string };

const EXPERIENCE: Row[] = [
  {
    period: "2025 - Now",
    title: "Founder & Creative Director",
    detail: "sabelo, limited-run collections made in Vietnam",
  },
  {
    period: "2023 - 2025",
    title: "Costume Designer",
    detail: "Stage and performance wardrobe",
  },
  {
    period: "2021 - 2023",
    title: "Wardrobe Stylist",
    detail: "Editorial shoots and music videos",
  },
  {
    period: "2019 - 2021",
    title: "Pattern Cutter",
    detail: "Atelier assistant, draping and fittings",
  },
];

const COLLECTION_ROWS: Row[] = [
  {
    period: "2026",
    title: "Warm Portals",
    detail: "Second chapter, 08 pieces",
    href: "/collection/warm-portals",
  },
  {
    period: "2025",
    title: "Be Free",
    detail: "First chapter, 06 pieces",
    href: "/collection/be-free",
  },
];

const EDUCATION: Row[] = [
  {
    period: "2015 - 2019",
    title: "BA in Fashion Design",
    detail: "Pattern making, tailoring, costume history",
  },
];

const SKILLS = [
  "Draping",
  "Pattern cutting",
  "Corsetry",
  "Hand embellishment",
  "Sequin & beadwork",
  "Stage costume",
  "Styling",
];

const TABS = [
  { value: "experience", label: "Experience", rows: EXPERIENCE },
  { value: "collections", label: "Collections", rows: COLLECTION_ROWS },
  { value: "education", label: "Education", rows: EDUCATION },
] as const;

const TAB_ITEMS = [
  ...TABS.map(({ value, label }) => ({ value, label })),
  { value: "skills", label: "Skills" },
];

const SIGNATURE_ROWS = [
  { label: "Name", value: PROFILE.name },
  { label: "Role", value: PROFILE.role },
  { label: "Location", value: PROFILE.location },
];

/* Panels sit on top of each other in one grid cell so the CV keeps the same
   height whichever tab is open. The inactive ones are inert + invisible. */
const panelClass =
  "col-start-1 row-start-1 transition-[opacity,translate] duration-200 [transition-timing-function:var(--ease-out-strong)] [&[inert]]:pointer-events-none [&[inert]]:invisible [&[inert]]:translate-y-2 [&[inert]]:opacity-0 [&[inert]]:duration-100 motion-reduce:transition-none";

function ResumeRows({ rows }: { rows: readonly Row[] }) {
  return (
    <ul className="divide-y divide-white/15 border-y border-white/15">
      {rows.map((row) => (
        <li
          key={`${row.period}-${row.title}`}
          className="grid grid-cols-[6.25rem_1fr] gap-x-4 py-6 sm:grid-cols-[8rem_1fr] sm:gap-x-6"
        >
          <span className="pt-0.5 text-sm tabular-nums text-white/60">
            {row.period}
          </span>
          <div>
            {row.href ? (
              <Link
                href={row.href}
                className="group/row inline-flex items-center gap-1.5 text-base font-medium text-white transition-colors duration-200 hover:text-[#e0525c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {row.title}
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 [transition-timing-function:var(--ease-out-strong)] group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </Link>
            ) : (
              <p className="text-base font-medium text-white">{row.title}</p>
            )}
            <p className="mt-1 text-sm leading-snug text-white/70">
              {row.detail}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#0a0a0a] text-white overflow-hidden pt-16 pb-24 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36"
    >
      <div className="mx-auto max-w-[1440px] px-[var(--gutter)]">
        {/* Monumental top display wordmark */}
        <div className="relative">
          <h2
            id="about-heading"
            data-reveal
            className="font-black uppercase text-white select-none leading-[0.76] tracking-[-0.055em] text-[clamp(4.75rem,21.5vw,21rem)] -ml-[0.04em]"
          >
            ABOUT
          </h2>

          <div className="mt-2 sm:mt-3 grid grid-cols-1 md:grid-cols-12 gap-y-4 items-start">
            <div className="md:col-span-2 pt-1">
              <span className="inline-block text-xs font-medium uppercase tracking-[0.06em] text-[#e0525c]">
                sabelo
              </span>
            </div>

            <div className="md:col-span-9 lg:col-span-8">
              <p
                data-reveal
                className="text-2xl sm:text-3xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.08] text-white max-w-[27ch]"
              >
                What happens when stage energy, fearless craftsmanship, and
                editorial vision collide in one house?
              </p>
            </div>
          </div>
        </div>

        {/* Portrait card + resume. Both columns stretch to the same height. */}
        <div className="mt-14 sm:mt-20 lg:mt-24 grid grid-cols-1 gap-y-12 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-x-8 md:items-stretch lg:grid-cols-12">
          {/* Portrait + signature rows (first on phones, like a profile card) */}
          <div
            data-reveal
            className="order-1 flex flex-col md:order-2 lg:col-span-4 lg:col-start-9"
          >
            <figure className="group relative flex flex-1 flex-col bg-[#f2f1ec] p-3 pb-12 shadow-[0_24px_60px_rgba(0,0,0,0.75)] rotate-[1.5deg] transition-[rotate] duration-300 [transition-timing-function:var(--ease-out-strong)] hover:rotate-0 motion-reduce:transition-none sm:p-3.5 sm:pb-14">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#161616] md:aspect-auto md:min-h-[15rem]">
                <Image
                  src={ABOUT_POLAROID_IMAGE}
                  alt="Portrait of the designer"
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1280px) 40vw, 380px"
                  className="object-cover object-top sepia-[0.16] contrast-[1.08] brightness-[0.95] transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10"
                />
              </div>
            </figure>

            <dl className="mt-8">
              {SIGNATURE_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline gap-5 border-b border-white/80 py-3 last:border-b-0"
                >
                  <dt className="w-24 shrink-0 text-sm uppercase tracking-[0.04em] text-white/90">
                    {row.label}
                  </dt>
                  <dd
                    className={`${signature.className} text-3xl leading-[1.25] text-white sm:text-4xl`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Resume */}
          <article
            data-reveal
            aria-label="Resume"
            className="order-2 flex flex-col md:order-1 lg:col-span-6 lg:col-start-3"
          >
            <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-white pb-6">
              <p className="text-3xl font-semibold uppercase tracking-[-0.03em] sm:text-4xl">
                {PROFILE.name}
              </p>
              <p className="text-sm leading-snug text-white/75 sm:text-right">
                Fashion & costume designer
                <span className="block text-white/60">
                  {PROFILE.location}, Vietnam
                </span>
              </p>
            </header>

            <Tabs defaultValue="experience" className="mt-7 flex-1 gap-6">
              <TabsList
                variant="line"
                aria-label="Resume sections"
                className="group-data-horizontal/tabs:h-auto w-full justify-start gap-2 overflow-x-auto p-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {TAB_ITEMS.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="h-11 flex-none rounded-full border-white/30 px-4 text-sm font-medium text-white/75 hover:text-white focus-visible:ring-white/40 data-active:border-[#f5f5f5]! data-active:bg-[#f5f5f5]! data-active:text-[#0a0a0a]! dark:text-white/75 dark:hover:text-white after:hidden"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="grid">
                {TABS.map((tab) => (
                  <TabsContent
                    key={tab.value}
                    value={tab.value}
                    keepMounted
                    hidden={false}
                    className={panelClass}
                  >
                    <ResumeRows rows={tab.rows} />
                  </TabsContent>
                ))}

                <TabsContent
                  value="skills"
                  keepMounted
                  hidden={false}
                  className={panelClass}
                >
                  <ul className="flex flex-wrap gap-2 border-y border-white/15 py-6">
                    {SKILLS.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-white/30 px-4 py-2 text-sm text-white/85"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              </div>
            </Tabs>
          </article>
        </div>
      </div>
    </section>
  );
}
