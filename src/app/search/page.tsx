"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";
import ProductGrid from "@/components/ProductGrid";
import { ProductGridSkeleton } from "@/components/Skeletons";
import type { ProductSummary } from "@/types";

function SearchContent() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") || "";
  const [query, setQuery] = useState(q);
  const [results, setResults] = useState<ProductSummary[]>([]);
  const [trending, setTrending] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setQuery(q);
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(q)}`)
      .then((res) => res.json())
      .then((data) => {
        setResults(data.products || []);
        setTrending(data.trending || []);
      })
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push(`/search?q=${encodeURIComponent(query)}`);
        }}
        className="mx-auto mb-8 flex max-w-xl gap-2"
      >
        <div className="relative flex-1">
          <SearchIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products..."
            className="w-full rounded-full border border-forest/15 py-3 pl-11 pr-4 text-sm outline-none"
          />
        </div>
        <button className="btn-pop rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white">Search</button>
      </form>

      {q && (
        <p className="mb-6 text-sm text-charcoal/60">
          {loading ? "Searching..." : `${results.length} results for "${q}"`}
        </p>
      )}

      {loading ? (
        <ProductGridSkeleton />
      ) : results.length > 0 ? (
        <ProductGrid products={results} />
      ) : q ? (
        <div className="rounded-2xl border border-dashed border-forest/20 py-16 text-center">
          <p className="text-lg font-semibold">No results for &ldquo;{q}&rdquo;</p>
          <p className="mt-1 text-sm text-charcoal/50">Try one of these popular categories instead:</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {["dog", "cat", "grooming", "toys", "apparel", "accessories"].map((c) => (
              <Link key={c} href={`/products?category=${c}`} className="rounded-full bg-peach px-4 py-2 text-sm font-medium text-forest capitalize hover:bg-orange hover:text-white">
                {c}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p className="mb-3 text-sm font-semibold text-charcoal/60">Trending searches</p>
          <div className="flex flex-wrap gap-2">
            {trending.map((t) => (
              <Link key={t} href={`/search?q=${encodeURIComponent(t)}`} className="rounded-full border border-forest/15 bg-white px-4 py-2 text-sm hover:border-orange hover:text-orange">
                {t}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
