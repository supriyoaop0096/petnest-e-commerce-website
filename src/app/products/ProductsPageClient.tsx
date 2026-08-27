"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, Grid2x2, List, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import QuickViewModal from "@/components/QuickViewModal";
import { ProductGridSkeleton } from "@/components/Skeletons";
import { formatINR } from "@/lib/format";
import type { Category, Breed, ProductSummary } from "@/types";

const SORT_OPTIONS = [
  { value: "popularity", label: "Popularity" },
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Customer Rating" },
];

export default function ProductsPageClient({
  categories,
  breeds,
}: {
  categories: Category[];
  breeds: Breed[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [species, setSpecies] = useState(searchParams.get("species") || "");
  const [breed, setBreed] = useState(searchParams.get("breed") || "");
  const [tag, setTag] = useState(searchParams.get("tag") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "popularity");
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get("maxPrice")) || 5000);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);

  const [productsList, setProductsList] = useState<ProductSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductSummary | null>(null);

  const activeBreed = useMemo(() => breeds.find((b) => b.slug === breed), [breeds, breed]);

  useEffect(() => {
    setPage(1);
  }, [category, species, breed, tag, sort, maxPrice]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (species) params.set("species", species);
    if (breed) params.set("breed", breed);
    if (tag) params.set("tag", tag);
    if (sort) params.set("sort", sort);
    if (maxPrice < 5000) params.set("maxPrice", String(maxPrice));
    params.set("page", String(page));
    params.set("pageSize", "12");

    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        setProductsList(data.products || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
      })
      .finally(() => setLoading(false));
  }, [category, species, breed, tag, sort, maxPrice, page]);

  function clearFilters() {
    setCategory("");
    setSpecies("");
    setBreed("");
    setTag("");
    setMaxPrice(5000);
    router.replace("/products");
  }

  const hasFilters = category || species || breed || tag || maxPrice < 5000;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="font-serif-display text-3xl text-forest">
          {activeBreed ? `${activeBreed.name} Essentials` : category ? categories.find((c) => c.slug === category)?.name : "All Products"}
        </h1>
        {activeBreed && <p className="mt-1 text-sm text-charcoal/60">{activeBreed.tagline}</p>}
        <p className="mt-1 text-sm text-charcoal/50">{total} products found</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters - desktop */}
        <aside className="hidden lg:block w-64 shrink-0">
          <FilterPanel
            categories={categories}
            breeds={breeds}
            category={category}
            setCategory={setCategory}
            species={species}
            setSpecies={setSpecies}
            breed={breed}
            setBreed={setBreed}
            tag={tag}
            setTag={setTag}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            clearFilters={clearFilters}
            hasFilters={!!hasFilters}
          />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setFilterOpen(true)}
              className="flex items-center gap-2 rounded-full border border-forest/15 px-4 py-2 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <div className="flex items-center gap-3 ml-auto">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-forest/15 bg-white px-4 py-2 text-sm outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    Sort: {opt.label}
                  </option>
                ))}
              </select>
              <div className="hidden sm:flex items-center gap-1 rounded-full border border-forest/15 p-1">
                <button
                  onClick={() => setView("grid")}
                  className={`rounded-full p-1.5 ${view === "grid" ? "bg-forest text-white" : "text-charcoal/50"}`}
                  aria-label="Grid view"
                >
                  <Grid2x2 size={16} />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`rounded-full p-1.5 ${view === "list" ? "bg-forest text-white" : "text-charcoal/50"}`}
                  aria-label="List view"
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <ProductGridSkeleton count={9} />
          ) : productsList.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-forest/20 py-16 text-center">
              <p className="text-lg font-semibold">No products match your filters</p>
              <p className="mt-1 text-sm text-charcoal/50">Try adjusting your filters or price range.</p>
              <button onClick={clearFilters} className="btn-pop mt-4 rounded-full bg-orange px-6 py-2.5 text-sm font-semibold text-white">
                Clear Filters
              </button>
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4"
                  : "flex flex-col gap-4"
              }
            >
              {productsList.map((product) =>
                view === "grid" ? (
                  <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                ) : (
                  <ProductListItem key={product.id} product={product} onQuickView={setQuickViewProduct} />
                ),
              )}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`h-9 w-9 rounded-full text-sm font-semibold ${
                    page === i + 1 ? "bg-forest text-white" : "border border-forest/15 text-charcoal/60"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {filterOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFilterOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-white p-6 animate-slide-in-right">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-semibold text-lg">Filters</p>
              <button onClick={() => setFilterOpen(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <FilterPanel
              categories={categories}
              breeds={breeds}
              category={category}
              setCategory={setCategory}
              species={species}
              setSpecies={setSpecies}
              breed={breed}
              setBreed={setBreed}
              tag={tag}
              setTag={setTag}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              clearFilters={clearFilters}
              hasFilters={!!hasFilters}
            />
            <button
              onClick={() => setFilterOpen(false)}
              className="btn-pop mt-4 w-full rounded-full bg-forest py-3 text-sm font-semibold text-white"
            >
              Show {total} Results
            </button>
          </div>
        </div>
      )}

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}

function FilterPanel({
  categories,
  breeds,
  category,
  setCategory,
  species,
  setSpecies,
  breed,
  setBreed,
  tag,
  setTag,
  maxPrice,
  setMaxPrice,
  clearFilters,
  hasFilters,
}: {
  categories: Category[];
  breeds: Breed[];
  category: string;
  setCategory: (v: string) => void;
  species: string;
  setSpecies: (v: string) => void;
  breed: string;
  setBreed: (v: string) => void;
  tag: string;
  setTag: (v: string) => void;
  maxPrice: number;
  setMaxPrice: (v: number) => void;
  clearFilters: () => void;
  hasFilters: boolean;
}) {
  return (
    <div className="flex flex-col gap-6">
      {hasFilters && (
        <button onClick={clearFilters} className="text-sm font-semibold text-orange text-left hover:underline">
          Clear All Filters
        </button>
      )}
      <div>
        <p className="mb-3 font-semibold text-sm">Category</p>
        <div className="flex flex-col gap-2">
          {categories.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={category === cat.slug}
                onChange={() => setCategory(cat.slug)}
                className="accent-orange"
              />
              {cat.name}
            </label>
          ))}
          {category && (
            <button onClick={() => setCategory("")} className="text-xs text-charcoal/50 text-left underline w-fit">
              Reset category
            </button>
          )}
        </div>
      </div>

      <div>
        <p className="mb-3 font-semibold text-sm">Animal Type</p>
        <div className="flex gap-2">
          {["", "dog", "cat"].map((s) => (
            <button
              key={s || "all"}
              onClick={() => setSpecies(s)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
                species === s ? "bg-forest text-white border-forest" : "border-forest/15 text-charcoal/60"
              }`}
            >
              {s === "" ? "All" : s === "dog" ? "Dog" : "Cat"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 font-semibold text-sm">Price up to {formatINR(maxPrice)}</p>
        <input
          type="range"
          min={200}
          max={5000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-orange"
        />
      </div>

      <div>
        <p className="mb-3 font-semibold text-sm">Offers</p>
        <div className="flex flex-col gap-2">
          {[
            { value: "bestseller", label: "Best Sellers" },
            { value: "new", label: "New Arrivals" },
            { value: "deal", label: "Deals of the Day" },
          ].map((t) => (
            <label key={t.value} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={tag === t.value}
                onChange={() => setTag(tag === t.value ? "" : t.value)}
                className="accent-orange"
              />
              {t.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 font-semibold text-sm">Popular Breeds</p>
        <div className="flex flex-wrap gap-2">
          {breeds.slice(0, 8).map((b) => (
            <button
              key={b.slug}
              onClick={() => setBreed(breed === b.slug ? "" : b.slug)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
                breed === b.slug ? "bg-forest text-white border-forest" : "border-forest/15 text-charcoal/60"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductListItem({
  product,
  onQuickView,
}: {
  product: ProductSummary;
  onQuickView: (p: ProductSummary) => void;
}) {
  return (
    <div className="card-lift flex gap-4 rounded-2xl border border-forest/10 bg-white p-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.images[0]} alt={product.name} className="h-28 w-28 shrink-0 rounded-xl object-cover" />
      <div className="flex flex-1 flex-col min-w-0">
        <p className="text-xs uppercase text-charcoal/40">{product.brand}</p>
        <p className="font-semibold">{product.name}</p>
        <p className="mt-1 text-sm text-charcoal/60 line-clamp-2">{product.shortDescription}</p>
        <div className="mt-2 flex items-center gap-3">
          <span className="text-lg font-bold text-forest">{formatINR(product.price)}</span>
          {product.mrp > product.price && (
            <span className="text-sm text-charcoal/40 line-through">{formatINR(product.mrp)}</span>
          )}
          <button onClick={() => onQuickView(product)} className="ml-auto text-xs font-semibold text-orange underline">
            Quick View
          </button>
        </div>
      </div>
    </div>
  );
}
