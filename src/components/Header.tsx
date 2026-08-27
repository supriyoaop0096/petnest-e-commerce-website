"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  User,
  PawPrint,
  ChevronDown,
} from "lucide-react";
import { useCartStore, cartCount } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { formatINR } from "@/lib/format";
import type { ProductSummary } from "@/types";

const NAV_LINKS = [
  { label: "Dog", href: "/products?category=dog" },
  { label: "Cat", href: "/products?category=cat" },
  { label: "Grooming", href: "/grooming" },
  { label: "Toys", href: "/products?category=toys" },
  { label: "Shop by Breed", href: "/breeds" },
  { label: "Blog", href: "/blog" },
];

export default function Header() {
  const router = useRouter();
  const lines = useCartStore((s) => s.lines);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const count = cartCount(lines);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<ProductSummary[]>([]);
  const [trending, setTrending] = useState<string[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query)}`)
        .then((res) => res.json())
        .then((data) => {
          setSuggestions(data.products || []);
          setTrending(data.trending || []);
        })
        .catch(() => {});
    }, 200);
    return () => clearTimeout(timeout);
  }, [query]);

  function submitSearch(term?: string) {
    const q = term ?? query;
    if (!q.trim()) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-forest/10">
      <div className="bg-forest text-white text-center text-xs sm:text-sm py-1.5 px-4">
        🐾 Free shipping above ₹999 &nbsp;|&nbsp; Cash on Delivery available &nbsp;|&nbsp; Dispatch in 24-48hrs
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          className="lg:hidden p-2 -ml-2 text-forest"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={24} />
        </button>

        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-orange text-white">
            <PawPrint size={20} />
          </span>
          <span className="font-serif-display text-2xl text-forest leading-none">PetNest</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 ml-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-charcoal/80 hover:text-orange transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        <div ref={searchRef} className="relative hidden sm:block w-full max-w-xs">
          <div className="flex items-center gap-2 rounded-full border border-forest/15 bg-white px-4 py-2 focus-within:ring-2 focus-within:ring-orange/40">
            <Search size={17} className="text-charcoal/50 shrink-0" />
            <input
              value={query}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitSearch()}
              placeholder="Search for toys, food, grooming..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-charcoal/40"
            />
          </div>
          {searchOpen && (
            <div className="absolute left-0 right-0 top-12 z-50 rounded-2xl border border-forest/10 bg-white p-4 shadow-2xl animate-fade-up">
              {query.trim() === "" ? (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                    Trending searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {trending.map((t) => (
                      <button
                        key={t}
                        onClick={() => submitSearch(t)}
                        className="rounded-full bg-peach px-3 py-1.5 text-xs font-medium text-forest hover:bg-orange hover:text-white transition-colors"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              ) : suggestions.length > 0 ? (
                <ul className="flex flex-col gap-2 max-h-80 overflow-y-auto">
                  {suggestions.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/products/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 rounded-xl p-2 hover:bg-cream transition-colors"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.images[0]} alt={p.name} className="h-12 w-12 rounded-lg object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{p.name}</p>
                          <p className="text-xs text-orange font-semibold">{formatINR(p.price)}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={() => submitSearch()}
                      className="mt-1 w-full rounded-full bg-forest py-2 text-xs font-semibold text-white"
                    >
                      View all results for &ldquo;{query}&rdquo;
                    </button>
                  </li>
                </ul>
              ) : (
                <div className="py-4 text-center text-sm text-charcoal/60">
                  No matches. Try &ldquo;grooming kit&rdquo; or &ldquo;dog toys&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 sm:gap-2 ml-1">
          <button
            className="sm:hidden p-2 text-forest"
            aria-label="Search"
            onClick={() => router.push("/search")}
          >
            <Search size={22} />
          </button>
          <Link href="/account" className="hidden sm:grid h-10 w-10 place-items-center rounded-full border border-forest/15 text-forest hover:bg-peach transition-colors" aria-label="Account">
            <User size={19} />
          </Link>
          <Link href="/wishlist" className="relative grid h-10 w-10 place-items-center rounded-full border border-forest/15 text-forest hover:bg-peach transition-colors" aria-label="Wishlist">
            <Heart size={19} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-orange text-[10px] font-bold text-white border-2 border-cream">
                {wishlistCount}
              </span>
            )}
          </Link>
          <button
            onClick={openDrawer}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-forest text-white hover:bg-forest-light transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart size={19} />
            {count > 0 && (
              <span key={count} className="animate-bounce-icon absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-orange text-[10px] font-bold text-white border-2 border-cream">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85%] bg-white p-6 animate-slide-in-left shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <span className="font-serif-display text-xl text-forest">PetNest</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-forest/15 px-4 py-2 mb-6">
              <Search size={16} className="text-charcoal/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitSearch()}
                placeholder="Search PetNest"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium hover:bg-cream"
                >
                  {link.label}
                  <ChevronDown size={16} className="-rotate-90 text-charcoal/40" />
                </Link>
              ))}
              <Link href="/account" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-3 text-base font-medium hover:bg-cream">
                My Account
              </Link>
              <Link href="/track-order" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-3 text-base font-medium hover:bg-cream">
                Track Order
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
