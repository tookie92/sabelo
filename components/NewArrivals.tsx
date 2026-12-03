"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import { useHomeCart } from "@/components/HomeCartContext";

interface Product {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  badge?: string;
  images: string[];
}

const NEW_ARRIVALS: Product[] = [
  {
    id: "tracy-set",
    name: "TRACY SET",
    price: 102,
    priceLabel: "$102.00",
    badge: "PRE-ORDER",
    images: [
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1794107589098-9csvy38aifc-0.jpeg",
    ],
  },
  {
    id: "crown",
    name: "CROWN",
    price: 35,
    priceLabel: "$35.00",
    badge: "PRE-ORDER",
    images: [
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1792043452652-e7xmn8ue3pn-0.jpeg",
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1792474991567-8hnwtw96fge-0.jpeg",
    ],
  },
  {
    id: "careless-club-set",
    name: "CARELESS CLUB SET",
    price: 138,
    priceLabel: "From $138.00",
    badge: "PRE-ORDER",
    images: [
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1791550128933-1w8s974f6bb-0.jpeg",
    ],
  },
  {
    id: "yuki-slash-1-club-set",
    name: "YUKI SLASH 1 CLUB SET",
    price: 144,
    priceLabel: "$144.00",
    badge: "PRE-ORDER",
    images: [
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1791550663968-c3d60t7c7rw-0.jpeg",
    ],
  },
  {
    id: "slash-yuki-2-club-set",
    name: "SLASH YUKI 2 CLUB SET",
    price: 143,
    priceLabel: "$143.00",
    badge: "PRE-ORDER",
    images: [
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1791437491540-fstoldi4upq-0.jpg",
    ],
  },
  {
    id: "dongfest",
    name: "DONGFEST",
    price: 200,
    priceLabel: "From $200.00",
    badge: "PRE-ORDER",
    images: [
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1791266126699-844dtq8jvqc-0.jpg",
    ],
  },
  {
    id: "careless-blossom-set",
    name: "CARELESS BLOSSOM SET",
    price: 219,
    priceLabel: "From $219.00",
    badge: "PRE-ORDER",
    images: [
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1791265570992-8fo7iatkrux-0.jpg",
    ],
  },
  {
    id: "stunning-pink-set",
    name: "STUNNING PINK SET",
    price: 83,
    priceLabel: "From $83.00",
    badge: "PRE-ORDER",
    images: [
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1791510267299-deiejtw68o-0.jpeg",
      "https://23mfznma7f9w4umg.public.blob.vercel-storage.com/1791510272915-2bpz0fgocgx-0.jpeg",
    ],
  },
];

export function NewArrivals() {
  const { addItem } = useHomeCart();

  return (
    <section id="new-arrivals" className="home-grid" aria-label="New Arrivals">
      <div className="home-head">
        <h2>New Arrivals</h2>
        <Link href="#new-arrivals" className="home-link">
          View All
        </Link>
      </div>

      <div className="home-grid__cells">
        {NEW_ARRIVALS.map((product) => (
          <article key={product.id} className="tile-box group">
            <Link href={`#${product.id}`} className="tile">
              <div className="tile__frame">
                {product.badge && (
                  <em className="tile__flag">{product.badge}</em>
                )}
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {product.images[1] && (
                  <Image
                    src={product.images[1]}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                  />
                )}
              </div>

              <div className="tile__meta mt-3 space-y-1">
                <h3 className="text-[13px] font-semibold uppercase tracking-wide text-white leading-snug">
                  {product.name}
                </h3>
                <p className="tile__price text-[13px]">{product.priceLabel}</p>
              </div>
            </Link>

            <button
              type="button"
              className="tile-add"
              aria-label={`Quick add ${product.name}`}
              onClick={() =>
                addItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  priceLabel: product.priceLabel,
                  image: product.images[0],
                })
              }
            >
              <Plus className="size-4" strokeWidth={1.75} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
