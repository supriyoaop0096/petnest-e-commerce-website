import Link from "next/link";
import type { Breed } from "@/types";

export default function BreedCard({ breed }: { breed: Breed }) {
  return (
    <Link
      href={`/products?breed=${breed.slug}`}
      className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white"
    >
      <div className="aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={breed.image}
          alt={breed.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-peach px-2 py-0.5 text-[10px] font-semibold text-forest uppercase">
            {breed.species === "dog" ? "🐕 Dog" : "🐈 Cat"}
          </span>
          <span className="text-[10px] text-charcoal/40">{breed.size} · {breed.coat} coat</span>
        </div>
        <p className="font-semibold text-sm leading-snug">{breed.name}</p>
        <p className="line-clamp-2 text-xs text-charcoal/60">{breed.tagline}</p>
        <span className="mt-auto pt-2 text-xs font-semibold text-orange">Shop {breed.name} Essentials →</span>
      </div>
    </Link>
  );
}
