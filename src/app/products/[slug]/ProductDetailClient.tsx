"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  Tag,
  Bell,
  Star as StarIcon,
  CheckCircle2,
} from "lucide-react";
import StarRating from "@/components/StarRating";
import ProductCarouselSection from "@/components/ProductCarouselSection";
import { formatINR, discountPercent } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useToast } from "@/components/ToastProvider";
import type { ProductDetail, Review, ProductSummary } from "@/types";

export default function ProductDetailClient({
  product,
  reviews,
  related,
}: {
  product: ProductDetail;
  reviews: Review[];
  related: ProductSummary[];
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<{ x: number; y: number } | null>(null);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]?.id ?? null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [reviewList, setReviewList] = useState(reviews);
  const [alertEmail, setAlertEmail] = useState("");
  const [alertSent, setAlertSent] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.has(product.id));
  const { showToast } = useToast();

  const variant = product.variants.find((v) => v.id === selectedVariant) || null;
  const price = product.price + (variant?.priceDelta ?? 0);
  const mrp = product.mrp + (variant?.priceDelta ?? 0);
  const discount = discountPercent(mrp, price);
  const stock = variant?.stock ?? product.stock;
  const inStock = stock > 0;

  function handleAddToCart() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "",
      variantId: variant?.id ?? null,
      variantName: variant?.name ?? null,
      price,
      maxStock: stock,
      quantity,
    });
    showToast(`${product.name} added to cart!`);
  }

  function handleWishlist() {
    toggleWishlist({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "",
      price,
      mrp,
    });
    showToast(isWishlisted ? "Removed from wishlist" : "Added to wishlist!", "info");
  }

  async function submitStockAlert(e: React.FormEvent) {
    e.preventDefault();
    if (!alertEmail.includes("@")) return;
    await fetch("/api/stock-alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id, email: alertEmail }),
    });
    setAlertSent(true);
  }

  async function submitReview(formData: FormData) {
    const payload = {
      productId: product.id,
      userName: formData.get("userName"),
      rating: Number(formData.get("rating")),
      title: formData.get("title"),
      comment: formData.get("comment"),
    };
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.review) {
      setReviewList((prev) => [
        { ...data.review, createdAt: new Date().toISOString(), images: [] },
        ...prev,
      ]);
      showToast("Thanks for your review!");
    }
  }

  const tabs = useMemo(
    () => [
      { key: "description", label: "Description" },
      { key: "specs", label: "Ingredients / Specs" },
      ...(product.sizeChart.length ? [{ key: "sizeChart", label: "Size Chart" }] : []),
      { key: "reviews", label: `Reviews (${reviewList.length})` },
      { key: "shipping", label: "Shipping & Returns" },
    ],
    [product.sizeChart.length, reviewList.length],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-8">
      <nav className="mb-6 text-xs text-charcoal/50">
        <Link href="/" className="hover:text-orange">Home</Link> /{" "}
        <Link href="/products" className="hover:text-orange">Products</Link> /{" "}
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div
            className="relative aspect-square overflow-hidden rounded-3xl bg-peach/30 cursor-zoom-in"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setZoomStyle({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
              });
            }}
            onMouseLeave={() => setZoomStyle(null)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-200"
              style={
                zoomStyle
                  ? { transform: "scale(1.8)", transformOrigin: `${zoomStyle.x}% ${zoomStyle.y}%` }
                  : undefined
              }
            />
            {discount > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">
                {discount}% OFF
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${
                    i === activeImage ? "border-orange" : "border-transparent"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-orange">{product.brand}</p>
          <h1 className="mt-1 font-serif-display text-3xl text-forest">{product.name}</h1>
          <div className="mt-2 flex items-center gap-3">
            <StarRating rating={product.rating} showValue />
            <span className="text-sm text-charcoal/50">{reviewList.length} reviews</span>
            {inStock && stock <= 5 && (
              <span className="text-sm font-semibold text-coral">Only {stock} left!</span>
            )}
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-forest">{formatINR(price)}</span>
            {mrp > price && (
              <>
                <span className="text-lg text-charcoal/40 line-through">{formatINR(mrp)}</span>
                <span className="rounded-full bg-coral/10 px-2.5 py-1 text-xs font-bold text-coral">
                  Save {formatINR(mrp - price)}
                </span>
              </>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-dashed border-orange/40 bg-orange/5 px-4 py-3 text-sm">
            <Tag size={16} className="text-orange shrink-0" />
            <span>
              Use code <strong className="text-orange">SAVE100</strong> for ₹100 off on orders above ₹1,299
            </span>
          </div>

          {product.variants.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold">{product.variantLabel}</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v.id)}
                    disabled={v.stock === 0}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                      selectedVariant === v.id
                        ? "border-forest bg-forest text-white"
                        : "border-forest/15 text-charcoal/70 hover:border-orange"
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-forest/15 px-3 py-2">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={16} />
              </button>
              <span className="w-6 text-center font-medium">{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(stock, q + 1))} aria-label="Increase quantity">
                <Plus size={16} />
              </button>
            </div>
            <span className="text-xs text-charcoal/50">{stock} in stock</span>
          </div>

          {inStock ? (
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleAddToCart}
                className="btn-pop flex flex-1 items-center justify-center gap-2 rounded-full bg-orange py-3.5 text-sm font-semibold text-white"
              >
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button
                onClick={handleWishlist}
                aria-label="Toggle wishlist"
                className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-forest/15"
              >
                <Heart size={20} className={isWishlisted ? "fill-coral text-coral animate-heart-pulse" : ""} />
              </button>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-forest/10 p-4">
              <p className="font-semibold text-coral">Out of Stock</p>
              {!alertSent ? (
                <form onSubmit={submitStockAlert} className="mt-2 flex gap-2">
                  <input
                    type="email"
                    required
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    placeholder="Notify me at..."
                    className="flex-1 rounded-full border border-forest/15 px-4 py-2 text-sm outline-none"
                  />
                  <button className="btn-pop flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white">
                    <Bell size={14} /> Notify
                  </button>
                </form>
              ) : (
                <p className="mt-2 text-sm text-forest">We&apos;ll email you when it&apos;s back!</p>
              )}
            </div>
          )}

          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
            <div className="rounded-xl bg-cream p-3">
              <Truck size={18} className="mx-auto mb-1 text-orange" />
              Free shipping ₹999+
            </div>
            <div className="rounded-xl bg-cream p-3">
              <ShieldCheck size={18} className="mx-auto mb-1 text-orange" />
              Secure payments
            </div>
            <div className="rounded-xl bg-cream p-3">
              <RotateCcw size={18} className="mx-auto mb-1 text-orange" />
              7-day returns
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-14">
        <div className="flex flex-wrap gap-2 border-b border-forest/10 pb-3">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === t.key ? "bg-forest text-white" : "text-charcoal/60 hover:bg-cream"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="py-6">
          {activeTab === "description" && (
            <p className="max-w-3xl text-sm leading-relaxed text-charcoal/75">{product.description}</p>
          )}

          {activeTab === "specs" && (
            <dl className="grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              {product.specs.map((spec) => (
                <div key={spec.label} className="rounded-xl border border-forest/10 p-3">
                  <dt className="text-xs uppercase text-charcoal/40">{spec.label}</dt>
                  <dd className="font-semibold text-sm">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {activeTab === "sizeChart" && product.sizeChart.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full max-w-lg text-sm">
                <thead>
                  <tr className="border-b border-forest/10 text-left text-charcoal/50">
                    <th className="py-2 pr-4">Size</th>
                    <th className="py-2 pr-4">Pet Weight</th>
                    <th className="py-2">Body Length</th>
                  </tr>
                </thead>
                <tbody>
                  {product.sizeChart.map((row) => (
                    <tr key={row.size} className="border-b border-forest/5">
                      <td className="py-2 pr-4 font-semibold">{row.size}</td>
                      <td className="py-2 pr-4">{row.weight}</td>
                      <td className="py-2">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 flex flex-col gap-4">
                {reviewList.length === 0 && (
                  <p className="text-sm text-charcoal/50">No reviews yet. Be the first to share your experience!</p>
                )}
                {reviewList.map((r) => (
                  <div key={r.id} className="rounded-2xl border border-forest/10 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-peach text-sm font-bold text-forest">
                          {r.userName.charAt(0)}
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{r.userName}</p>
                          {r.verified && (
                            <span className="flex items-center gap-1 text-[11px] text-forest">
                              <CheckCircle2 size={11} /> Verified Purchase
                            </span>
                          )}
                        </div>
                      </div>
                      <StarRating rating={r.rating} size={13} />
                    </div>
                    {r.title && <p className="mt-2 font-semibold text-sm">{r.title}</p>}
                    <p className="mt-1 text-sm text-charcoal/70">{r.comment}</p>
                  </div>
                ))}
              </div>
              <form
                action={submitReview}
                className="flex h-fit flex-col gap-3 rounded-2xl border border-forest/10 p-5"
              >
                <p className="font-semibold">Write a Review</p>
                <input
                  name="userName"
                  required
                  placeholder="Your name"
                  className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none"
                />
                <select name="rating" defaultValue="5" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none">
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} <StarIcon size={12} /> stars
                    </option>
                  ))}
                </select>
                <input
                  name="title"
                  placeholder="Review title"
                  className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none"
                />
                <textarea
                  name="comment"
                  required
                  rows={3}
                  placeholder="Share your experience..."
                  className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none"
                />
                <button type="submit" className="btn-pop rounded-full bg-forest py-2.5 text-sm font-semibold text-white">
                  Submit Review
                </button>
              </form>
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="max-w-xl text-sm text-charcoal/75 flex flex-col gap-3">
              <p>📦 Orders are dispatched within 24-48 hours of confirmation.</p>
              <p>🚚 Free shipping on orders above ₹999. Standard delivery in 3-6 business days.</p>
              <p>↩️ Easy 7-day returns on unopened products. Read our full <Link href="/returns" className="text-orange underline">Return &amp; Refund Policy</Link>.</p>
              <p>💳 COD, UPI, Cards, Net Banking & EMI options available at checkout.</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-14">
          <ProductCarouselSection title="Frequently Bought Together" subtitle="You may also like" products={related} />
        </div>
      )}

      {/* Sticky mobile add-to-cart */}
      {inStock && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-forest/10 bg-white p-3 lg:hidden">
          <div>
            <p className="text-lg font-bold text-forest">{formatINR(price)}</p>
            {mrp > price && <p className="text-xs text-charcoal/40 line-through">{formatINR(mrp)}</p>}
          </div>
          <button
            onClick={handleAddToCart}
            className="btn-pop flex flex-1 items-center justify-center gap-2 rounded-full bg-orange py-3 text-sm font-semibold text-white"
          >
            <ShoppingCart size={16} /> Add to Cart
          </button>
        </div>
      )}
    </div>
  );
}
