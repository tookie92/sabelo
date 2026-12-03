import Link from "next/link";
import Image from "next/image";

const BLOB = "https://23mfznma7f9w4umg.public.blob.vercel-storage.com";

const LOOKBOOK_ITEMS = [
  {
    alt: "IRIS BELLE",
    href: "/collection/be-free",
    img: `${BLOB}/1790403496829-lqk3qfp49mn-1.jpeg`,
  },
  {
    alt: "MIRANDA SET",
    href: "/collection/be-free",
    img: `${BLOB}/1790413269480-r3tgajl472q-0.jpeg`,
  },
  {
    alt: "TRACY SET",
    href: "/collection/be-free",
    img: `${BLOB}/1794107589099-7q6y560h91r-1.jpeg`,
  },
  {
    alt: "CROWN",
    href: "/collection/be-free",
    img: `${BLOB}/1792474991567-8hnwtw96fge-0.jpeg`,
  },
  {
    alt: "CARELESS CLUB SET",
    href: "/collection/be-free",
    img: `${BLOB}/1791550128934-m3esba9fes-1.jpeg`,
  },
  {
    alt: "YUKI SLASH 1 CLUB SET",
    href: "/collection/be-free",
    img: `${BLOB}/1791550663968-c3d60t7c7rw-0.jpeg`,
  },
  {
    alt: "SLASH YUKI 2 CLUB SET",
    href: "/collection/warm-portals",
    img: `${BLOB}/1791437491540-fstoldi4upq-0.jpg`,
  },
  {
    alt: "DONGFEST",
    href: "/collection/warm-portals",
    img: `${BLOB}/1791266126699-844dtq8jvqc-0.jpg`,
  },
];

export function Lookbook() {
  return (
    <section id="lookbook" className="home-looks" aria-label="Lookbook">
      <div className="home-head">
        <h2>Lookbook</h2>
        <Link href="/collection" className="home-link">
          View All
        </Link>
      </div>

      <div className="home-looks__grid">
        {LOOKBOOK_ITEMS.map((item) => (
          <Link key={item.alt} href={item.href} className="home-look">
            <Image
              src={item.img}
              alt={item.alt}
              fill
              sizes="(max-width: 800px) 50vw, 25vw"
              className="object-cover"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
