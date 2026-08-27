import Link from "next/link";
import type { Category } from "@/types";

const ICONS: Record<string, string> = {
  dog: "🐕",
  cat: "🐈",
  grooming: "✨",
  toys: "🎾",
  apparel: "🧥",
  accessories: "🎒",
};

export default function CategoryTiles({ categories }: { categories: Category[] }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/products?category=${cat.slug}`}
          className="card-lift flex flex-col items-center gap-2 rounded-2xl border border-forest/10 bg-white p-3 sm:p-4 text-center"
        >
          <div className="relative h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-full ring-2 ring-peach">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
            <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-white text-sm shadow">
              {ICONS[cat.slug] || "🐾"}
            </span>
          </div>
          <span className="text-xs sm:text-sm font-semibold">{cat.name}</span>
        </Link>
      ))}
    </div>
  );
}
