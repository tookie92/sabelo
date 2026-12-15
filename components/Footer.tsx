import Link from "next/link";
import Image from "next/image";
import { COLLECTIONS } from "@/lib/collections";

const FOOTER_COLUMNS = [
  {
    title: "Collections",
    links: [
      ...COLLECTIONS.map((collection) => ({
        label: collection.name,
        href: `/collection/${collection.slug}`,
      })),
      { label: "View All", href: "/collection" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Collection", href: "/collection" },
    ],
  },
  // {
  //   title: "Policies",
  //   links: [
  //     { label: "General Terms of Trade", href: "#footer" },
  //     { label: "Payment Policy", href: "#footer" },
  //     { label: "Privacy Policy", href: "#footer" },
  //     { label: "Return & Refund Policy", href: "#footer" },
  //     { label: "Shipping Policy", href: "#footer" },
  //   ],
  // },
  {
    title: "Contact",
    links: [
      {
        label: "sabelozw.j@gmail.com",
        href: "mailto:sabelozw.j@gmail.com",
      },
      // { label: "+84 334 420 223", href: "tel:+84334420223" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="bg-white text-[#0a0a0a] border-t border-black/20"
    >
      <div className="w-full px-[var(--gutter)] pt-16 pb-8 lg:pt-20">
        {/* Giant faint brand watermark */}
        <p className="home-footer__mark" data-mark="sabelo" aria-hidden="true" />

        {/* Main 5-column grid */}
        <div
          data-stagger
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.5fr_repeat(4,1fr)] gap-x-12 gap-y-10"
        >
          <div className="space-y-5">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/sabelogo.svg"
                alt="Logo"
                width={44}
                height={44}
                className="h-10 w-auto object-contain "
              />
            </Link>

            <p className="text-sm text-black/65 leading-relaxed whitespace-pre-line max-w-prose">
              {
                "Sabelo is an independent Zimbabwean slow fashion brand rooted in culture, identity and a contemporary approach to design. \n\nEach piece is an exploration of form, texture and meaning, shaped by a desire to create thoughtfully, wear intentionally and preserve the stories held within the things we make."
              }
            </p>

            <div className="flex gap-6">
              {/* <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 py-1 text-sm text-black/65 hover:text-black transition-colors duration-300"
              >
                Facebook
              </a> */}
              <a
                href="https://instagram.com/sabelo.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 py-1 text-sm text-black/65 hover:text-black transition-colors duration-300"
              >
                Instagram
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="text-sm font-semibold mb-2 text-black">
                {col.title}
              </h2>
              <ul className="space-y-1">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center min-h-9 text-sm text-black/65 hover:text-black transition-colors duration-300 [overflow-wrap:anywhere]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal & business registration block */}
        <div className="border-t border-black/20 pt-6 mt-12 space-y-4 text-sm text-black/60">
          <address className="not-italic leading-relaxed space-y-1">
            {/* <p className="font-semibold text-black">HỘ KINH DOANH CHU DADA</p>
            <p>
              Household business code: 024197007043 – first registered on
              14/07/2025 at UBND PHƯỜNG PHÚ NHUẬN – PHÒNG KINH TẾ, HẠ TẦNG VÀ ĐÔ
              THỊ
            </p> */}
            <p>Business owner: Jana Sabelo Mhlaba</p>
            {/* <p>
              Address: 159/22 Hoàng Văn Thụ, Phường Phú Nhuận, Thành phố Hồ Chí
              Minh, Việt Nam
            </p> */}
            <p>
              {/* Phone:{" "} */}
              {/* <a
                href="tel:+84334420223"
                className="hover:text-black transition-colors duration-300"
              >
                +84 334 420 223
              </a>{" "} */}
              Email:{" "}
              <a
                href="mailto:sabelozw.j@gmail.com"
                className="hover:text-black transition-colors duration-300"
              >
                sabelozw.j@gmail.com
              </a>
            </p>
          </address>
          <p>© 2026 Sabelo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
