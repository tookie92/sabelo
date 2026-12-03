import Link from "next/link";
import Image from "next/image";

const STORY_MAIN_IMAGE =
  "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1790412881690-0or8movn84r-0.jpeg";

const STORY_ITEMS = [
  {
    name: "GLINDA SET",
    price: "From $131.00",
    thumb:
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1790412881690-0or8movn84r-0.jpeg",
    href: "#featured-story",
  },
  {
    name: "GLINDA SKIRT",
    price: "Out of Stock",
    thumb:
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1789574063469-n6l2zdnf7mc-9.webp",
    href: "#featured-story",
  },
  {
    name: "GLINDA TOP",
    price: "Out of Stock",
    thumb:
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1790412763026-4uugwm0c2jf-0.jpeg",
    href: "#featured-story",
  },
  {
    name: "GLINDA'S LONG SKIRT TRAIN",
    price: "Out of Stock",
    thumb:
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1790226611335-yvpnrcz7vvq-0.webp",
    href: "#featured-story",
  },
];

export function FeaturedStory() {
  return (
    <section
      id="featured-story"
      className="home-story"
      aria-label="Featured look: Glinda Set"
    >
      <Link href="#featured-story" className="home-story__image group">
        <Image
          src={STORY_MAIN_IMAGE}
          alt="GLINDA SET"
          fill
          sizes="(max-width: 900px) 100vw, 60vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="home-story__copy">
        <h2 className="home-display home-story__title">GLINDA SET</h2>

        <ul className="home-story__list">
          {STORY_ITEMS.map((item) => (
            <li key={item.name}>
              <Link href={item.href} className="home-story__row">
                <span className="home-story__thumb">
                  <Image
                    src={item.thumb}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </span>
                <span className="font-medium uppercase tracking-wide text-[13px]">
                  {item.name}
                </span>
                <span className="home-story__price text-[13px]">
                  {item.price}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="#lookbook" className="home-btn">
          See the full look
        </Link>
      </div>
    </section>
  );
}
