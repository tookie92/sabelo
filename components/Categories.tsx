import Link from "next/link";
import Image from "next/image";

const CATEGORIES = [
  {
    label: "Women",
    href: "#new-arrivals",
    img: "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1791260289600-9ag5y602dt7-0.jpeg",
  },
  {
    label: "Men",
    href: "#new-arrivals",
    img: "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1790408843212-wvy6evrnf59-0.jpeg",
  },
];

export function Categories() {
  return (
    <section
      id="categories"
      className="home-cats"
      aria-label="Shop by category"
    >
      {CATEGORIES.map((category) => (
        <Link key={category.label} href={category.href} className="home-cat">
          <Image
            src={category.img}
            alt={category.label}
            fill
            sizes="(max-width: 768px) 50vw, 50vw"
            className="object-cover"
          />
          <span className="home-cat__label">{category.label}</span>
        </Link>
      ))}
    </section>
  );
}
