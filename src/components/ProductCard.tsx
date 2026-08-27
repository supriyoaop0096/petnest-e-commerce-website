"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import StarRating from "./StarRating";
import { formatINR, discountPercent } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useToast } from "./ToastProvider";
import type { ProductSummary } from "@/types";

export default function ProductCard({
  product,
  onQuickView,
}: {
  product: ProductSummary;
  onQuickView?: (product: ProductSummary) => void;
}) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.has(product.id));
  const { showToast } = useToast();
  const [pulse, setPulse] = useState(false);
  const discount = discountPercent(product.mrp, product.price);
  const lowStock = product.stock > 0 && product.stock <= 5;

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "",
      variantId: null,
      variantName: null,
      price: product.price,
      maxStock: product.stock,
    });
    showToast(`${product.name} added to cart!`, "success");
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    toggleWishlist({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "",
      price: product.price,
      mrp: product.mrp,
    });
    setPulse(true);
    setTimeout(() => setPulse(false), 500);
    showToast(isWishlisted ? "Removed from wishlist" : "Added to wishlist!", "info");
  }

  return (
    <div className="card-lift group relative flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-peach/40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-coral px-2 py-1 text-[10px] font-bold text-white">
            {discount}% OFF
          </span>
        )}
        {product.tags.includes("new") && (
          <span className="absolute left-2 bottom-2 rounded-full bg-forest px-2 py-1 text-[10px] font-bold text-white">
            NEW
          </span>
        )}
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className={`absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow-sm ${pulse ? "animate-heart-pulse" : ""}`}
        >
          <Heart size={16} className={isWishlisted ? "fill-coral text-coral" : "text-charcoal/60"} />
        </button>
        {onQuickView && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onQuickView(product);
            }}
            className="absolute inset-x-2 bottom-2 flex translate-y-10 items-center justify-center gap-1.5 rounded-full bg-forest/90 py-2 text-xs font-semibold text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Eye size={14} /> Quick View
          </button>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-[11px] uppercase tracking-wide text-charcoal/40">{product.brand}</p>
        <Link href={`/products/${product.slug}`} className="line-clamp-2 text-sm font-semibold leading-snug hover:text-orange">
          {product.name}
        </Link>
        <div className="flex items-center gap-1.5">
          <StarRating rating={product.rating} size={12} />
          <span className="text-[11px] text-charcoal/40">({product.reviewCount})</span>
        </div>
        {lowStock && <p className="text-[11px] font-semibold text-coral">Only {product.stock} left!</p>}
        <div className="mt-1 flex items-center gap-2">
          <span className="text-base font-bold text-forest">{formatINR(product.price)}</span>
          {discount > 0 && <span className="text-xs text-charcoal/40 line-through">{formatINR(product.mrp)}</span>}
        </div>
        <button
          onClick={handleAddToCart}
          className="btn-pop mt-2 flex items-center justify-center gap-1.5 rounded-full bg-orange py-2 text-xs font-semibold text-white"
        >
          <ShoppingCart size={14} /> Add to Cart
        </button>
      </div>
    </div>
  );
}
