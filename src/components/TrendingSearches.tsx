import Link from "next/link";
import { Sparkles } from "lucide-react";

const TERMS = [
  "interactive dog toys",
  "pee tissues",
  "grooming kits",
  "cat scratching post",
  "puppy food",
  "winter sweaters",
  "deshedding brush",
  "leather leash",
];

export default function TrendingSearches() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
        <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-forest">
          <Sparkles size={16} className="text-orange" /> Trending:
        </span>
        {TERMS.map((term) => (
          <Link
            key={term}
            href={`/search?q=${encodeURIComponent(term)}`}
            className="shrink-0 rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-xs font-medium text-charcoal/70 hover:border-orange hover:text-orange transition-colors"
          >
            {term}
          </Link>
        ))}
      </div>
    </div>
  );
}
