"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Collections() {
  const collections = [
    { name: "Femme", href: "/collections/femme", image: "/collection-femme.jpg" },
    { name: "Homme", href: "/collections/homme", image: "/collection-homme.jpg" },
    { name: "Accessoires", href: "/collections/accessoires", image: "/collection-accessoires.jpg" },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white mb-4">
            Nos Collections
          </h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">
            Découvrez nos lignes soigneusement sélectionnées
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Link key={collection.name} href={collection.href} className="group relative aspect-[4/5] overflow-hidden">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-center">
                <h3 className="text-2xl sm:text-3xl font-light text-white mb-2">
                  {collection.name}
                </h3>
                <span className="inline-block px-6 py-2 text-sm font-light text-white border border-white/30 hover:bg-white/10 transition-colors">
                  Voir la collection
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}