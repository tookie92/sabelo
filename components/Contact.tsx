import { NewsletterForm } from "@/components/NewsletterForm";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const ADDRESS_LINES = [
  "159/22 Hoàng Văn Thụ",
  "Phường Phú Nhuận",
  "Thành phố Hồ Chí Minh",
  "Việt Nam",
];

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=159%2F22+Ho%C3%A0ng+V%C4%83n+Th%E1%BB%A5%2C+Ph%C6%B0%E1%BB%9Dng+Ph%C3%BA+Nhu%E1%BA%ADn%2C+Th%C3%A0nh+ph%E1%BB%91+H%E1%BB%93+Ch%C3%AD+Minh";

const linkClass =
  "inline-flex min-h-9 items-center text-black/80 transition-colors duration-300 hover:text-black [overflow-wrap:anywhere]";

const labelClass =
  "mb-4 text-xs font-medium uppercase tracking-[0.06em] text-[#e0525c]";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-[var(--header-h)] border-t border-black/15 bg-white pt-16 pb-20 text-black sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto max-w-[1440px] px-[var(--gutter)]">
        <h2
          id="contact-heading"
          data-reveal
          className="-ml-[0.04em] select-none text-[clamp(3.5rem,13vw,13rem)] font-black uppercase leading-[0.8] tracking-[-0.05em]"
        >
          Find us
        </h2>

        {/* Address & details */}
        <div
          data-stagger
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4"
        >
          {/* <div>
            <h3 className={labelClass}>Studio</h3>
            <address className="not-italic text-[15px] leading-relaxed text-black/80">
              {ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="home-link mt-4 inline-flex min-h-9 items-center text-[13px]"
            >
              Open in Maps
            </a>
          </div> */}

          <div>
            <h3 className={labelClass}>Contact</h3>
            <ul className="text-[15px]">
              <li>
                <a href="mailto:sabelozw.j@gmail.com" className={linkClass}>
                  sabelozw.j@gmail.com
                </a>
              </li>
              <li>
                {/* <a href="tel:+84334420223" className={linkClass}>
                  +84 334 420 223
                </a> */}
              </li>
            </ul>
          </div>

          <div>
            <h3 className={labelClass}>Business</h3>
            <p className="text-[15px] leading-relaxed text-black/80">
              Sabelo
              <span className="block text-black/55">
                Owner: Jana Sabelo Mhlaba
              </span>
              <span className="block text-black/55">
                {/* Reg. no. 024197007043 */}
              </span>
            </p>
          </div>

          <div>
            <h3 className={labelClass}>Follow</h3>
            <ul className="text-[15px]">
              <li>
                <p className="text-[15px] leading-relaxed text-black/80">
              Instagram:
              <span className="block text-black/55">
                 <a
                  href="https://instagram.com/sabelo.official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" hover:font-bold"
                >
                  sabelo.official
                </a>
              </span>
              <span className="block text-black/55">
                {/* Reg. no. 024197007043 */}
              </span>
            </p>
               
              </li>
              {/* <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Facebook
                </a>
              </li> */}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div
          data-reveal
          className="mt-16 grid grid-cols-1 gap-8 border-t border-black/15 pt-12 sm:mt-24 sm:pt-16 lg:grid-cols-2 lg:items-end"
        >
          <div>
            <h3 className={labelClass}>Newsletter</h3>
            <div className=" flex flex-col gap-2">

              <p className="max-w-[16ch] text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
                Join our world
              </p>
              <p className="w-full  leading-[1.05] tracking-[-0.03em] sm:text-xl">
                Be the first to know when we launch!
              </p>
            </div>
          </div>
          <div className=" flex justify-center">

            <Link
              target="_blank"
              href="https://www.instagram.com/sabelo.official/"
              className="home-btn gap-2 text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <InstagramIcon className="size-4" strokeWidth={2} />
              Discover now
            </Link>
          </div>
          {/* <NewsletterForm /> */}
        </div>
      </div>
    </section>
  );
}
export const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"/></g>
  </svg>
);
