"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingCart, Heart } from "lucide-react";
import StarRating from "./StarRating";
import { formatINR, discountPercent } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useToast } from "./ToastProvider";
import type { ProductSummary } from "@/types";

export default function QuickViewModal({
  product,
  onClose,
}: {
  product: ProductSummary | null;
  onClose: () => void;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.has(product?.id ?? -1));
  const { showToast } = useToast();

  useEffect(() => {
    setActiveImage(0);
  }, [product]);

  if (!product) return null;
  const discount = discountPercent(product.mrp, product.price);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 24, stiffness: 260 }}
            className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-3xl bg-white shadow-2xl sm:grid-cols-2"
          >
            <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow" aria-label="Close">
              <X size={18} />
            </button>
            <div className="bg-peach/40 p-6">
              <div className="aspect-square overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.images[activeImage]} alt={product.name} className="h-full w-full object-cover" />
              </div>
              {product.images.length > 1 && (
                <div className="mt-3 flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={img}
                      onClick={() => setActiveImage(i)}
                      className={`h-14 w-14 overflow-hidden rounded-lg border-2 ${i === activeImage ? "border-orange" : "border-transparent"}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="p-6 flex flex-col">
              <p className="text-xs uppercase tracking-wide text-charcoal/40">{product.brand}</p>
              <h3 className="font-serif-display text-2xl text-forest mt-1">{product.name}</h3>
              <div className="mt-2 flex items-center gap-2">
                <StarRating rating={product.rating} showValue />
                <span className="text-xs text-charcoal/40">({product.reviewCount} reviews)</span>
              </div>
              <p className="mt-3 text-sm text-charcoal/70">{product.shortDescription}</p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-forest">{formatINR(product.price)}</span>
                {discount > 0 && (
                  <>
                    <span className="text-sm text-charcoal/40 line-through">{formatINR(product.mrp)}</span>
                    <span className="text-sm font-semibold text-coral">Save {formatINR(product.mrp - product.price)}</span>
                  </>
                )}
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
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
                    showToast(`${product.name} added to cart!`);
                  }}
                  className="btn-pop flex flex-1 items-center justify-center gap-2 rounded-full bg-orange py-3 text-sm font-semibold text-white"
                >
                  <ShoppingCart size={16} /> Add to Cart
                </button>
                <button
                  onClick={() =>
                    toggleWishlist({
                      productId: product.id,
                      slug: product.slug,
                      name: product.name,
                      image: product.images[0] || "",
                      price: product.price,
                      mrp: product.mrp,
                    })
                  }
                  className="grid h-12 w-12 place-items-center rounded-full border border-forest/15"
                  aria-label="Toggle wishlist"
                >
                  <Heart size={18} className={isWishlisted ? "fill-coral text-coral" : ""} />
                </button>
              </div>
              <Link href={`/products/${product.slug}`} onClick={onClose} className="mt-4 text-center text-sm font-semibold text-forest underline">
                View full details →
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
