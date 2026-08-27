"use client";

import Link from "next/link";
import { Heart, Trash2, ShoppingCart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { useToast } from "@/components/ToastProvider";
import { formatINR, discountPercent } from "@/lib/format";

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const remove = useWishlistStore((s) => s.remove);
  const addItem = useCartStore((s) => s.addItem);
  const { showToast } = useToast();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto mb-6 grid h-24 w-24 place-items-center rounded-full bg-peach text-coral animate-paw-float">
          <Heart size={44} />
        </div>
        <h1 className="font-serif-display text-3xl text-forest">Your wishlist is empty</h1>
        <p className="mt-2 text-charcoal/60">Tap the heart on any product to save it here for later.</p>
        <Link href="/products" className="btn-pop mt-6 inline-block rounded-full bg-orange px-8 py-3 text-sm font-semibold text-white">
          Discover Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-serif-display text-3xl text-forest mb-8">My Wishlist ({items.length})</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => {
          const discount = discountPercent(item.mrp, item.price);
          return (
            <div key={item.productId} className="card-lift flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white">
              <Link href={`/products/${item.slug}`} className="relative block aspect-square overflow-hidden bg-peach/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                {discount > 0 && (
                  <span className="absolute left-2 top-2 rounded-full bg-coral px-2 py-1 text-[10px] font-bold text-white">
                    {discount}% OFF
                  </span>
                )}
              </Link>
              <div className="flex flex-1 flex-col gap-2 p-3">
                <Link href={`/products/${item.slug}`} className="line-clamp-2 text-sm font-semibold hover:text-orange">
                  {item.name}
                </Link>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-forest">{formatINR(item.price)}</span>
                  {discount > 0 && <span className="text-xs text-charcoal/40 line-through">{formatINR(item.mrp)}</span>}
                </div>
                <div className="mt-auto flex gap-2">
                  <button
                    onClick={() => {
                      addItem({
                        productId: item.productId,
                        slug: item.slug,
                        name: item.name,
                        image: item.image,
                        variantId: null,
                        variantName: null,
                        price: item.price,
                        maxStock: 99,
                      });
                      showToast(`${item.name} moved to cart!`);
                    }}
                    className="btn-pop flex flex-1 items-center justify-center gap-1.5 rounded-full bg-orange py-2 text-xs font-semibold text-white"
                  >
                    <ShoppingCart size={13} /> Move to Cart
                  </button>
                  <button
                    onClick={() => remove(item.productId)}
                    aria-label="Remove from wishlist"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-forest/15 text-charcoal/50 hover:text-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
