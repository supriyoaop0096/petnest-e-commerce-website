"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, Tag, X } from "lucide-react";
import { useCartStore, cartSubtotal } from "@/store/cart";
import { formatINR } from "@/lib/format";

export default function CartPage() {
  const lines = useCartStore((s) => s.lines);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const couponCode = useCartStore((s) => s.couponCode);
  const applyCoupon = useCartStore((s) => s.applyCoupon);

  const [couponInput, setCouponInput] = useState("");
  const [couponMessage, setCouponMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [discount, setDiscount] = useState(0);
  const [validating, setValidating] = useState(false);

  const subtotal = cartSubtotal(lines);
  const shipping = subtotal === 0 || subtotal - discount >= 999 ? 0 : 79;
  const total = Math.max(0, subtotal - discount + shipping);

  useEffect(() => {
    if (!couponCode) {
      setDiscount(0);
      return;
    }
    fetch("/api/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponCode, subtotal }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.valid) setDiscount(data.discount);
        else {
          setDiscount(0);
          applyCoupon(null);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subtotal, couponCode]);

  async function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setValidating(true);
    setCouponMessage(null);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponInput, subtotal }),
      });
      const data = await res.json();
      if (data.valid) {
        applyCoupon(data.code);
        setDiscount(data.discount);
        setCouponMessage({ type: "success", text: `Coupon applied! You saved ${formatINR(data.discount)}.` });
      } else {
        setCouponMessage({ type: "error", text: data.message || "Invalid coupon." });
      }
    } finally {
      setValidating(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto mb-6 grid h-24 w-24 place-items-center rounded-full bg-peach text-orange animate-paw-float">
          <ShoppingBag size={44} />
        </div>
        <h1 className="font-serif-display text-3xl text-forest">Your cart feels lonely</h1>
        <p className="mt-2 text-charcoal/60">Looks like you haven&apos;t added anything yet. Let&apos;s find something your pet will love!</p>
        <Link href="/products" className="btn-pop mt-6 inline-block rounded-full bg-orange px-8 py-3 text-sm font-semibold text-white">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-serif-display text-3xl text-forest mb-8">Your Cart</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 flex flex-col gap-4">
          {lines.map((line) => (
            <div key={line.key} className="flex gap-4 rounded-2xl border border-forest/10 bg-white p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={line.image} alt={line.name} className="h-24 w-24 shrink-0 rounded-xl object-cover" />
              <div className="flex flex-1 flex-col min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link href={`/products/${line.slug}`} className="font-semibold hover:text-orange">
                      {line.name}
                    </Link>
                    {line.variantName && <p className="text-xs text-charcoal/50">{line.variantName}</p>}
                  </div>
                  <button onClick={() => removeItem(line.key)} aria-label="Remove item" className="text-charcoal/40 hover:text-red-500">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-3 rounded-full border border-forest/15 px-3 py-1.5">
                    <button onClick={() => setQuantity(line.key, line.quantity - 1)} aria-label="Decrease quantity">
                      <Minus size={14} />
                    </button>
                    <span className="w-5 text-center text-sm">{line.quantity}</span>
                    <button onClick={() => setQuantity(line.key, line.quantity + 1)} aria-label="Increase quantity">
                      <Plus size={14} />
                    </button>
                  </div>
                  <span className="font-bold text-forest">{formatINR(line.price * line.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-forest/10 bg-white p-6 sticky top-24">
          <h2 className="font-semibold text-lg mb-4">Order Summary</h2>

          <form onSubmit={handleApplyCoupon} className="mb-4 flex gap-2">
            <div className="relative flex-1">
              <Tag size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Coupon code"
                className="w-full rounded-full border border-forest/15 py-2 pl-9 pr-3 text-sm outline-none"
              />
            </div>
            <button disabled={validating} className="btn-pop rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
              Apply
            </button>
          </form>
          {couponMessage && (
            <p className={`mb-3 text-xs ${couponMessage.type === "success" ? "text-forest" : "text-red-500"}`}>
              {couponMessage.text}
            </p>
          )}
          {couponCode && (
            <div className="mb-3 flex items-center justify-between rounded-full bg-peach px-3 py-1.5 text-xs font-semibold text-forest">
              <span>{couponCode} applied</span>
              <button onClick={() => { applyCoupon(null); setCouponMessage(null); }} aria-label="Remove coupon">
                <X size={14} />
              </button>
            </div>
          )}

          <div className="flex flex-col gap-2 text-sm border-t border-forest/10 pt-4">
            <div className="flex justify-between">
              <span className="text-charcoal/60">Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-forest">
                <span>Discount</span>
                <span>-{formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-charcoal/60">Shipping</span>
              <span>{shipping === 0 ? "FREE" : formatINR(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-forest/10 pt-2 text-base font-bold text-forest">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>

          <Link href="/checkout" className="btn-pop mt-5 block w-full rounded-full bg-orange py-3.5 text-center text-sm font-semibold text-white">
            Proceed to Checkout
          </Link>
          <Link href="/products" className="mt-3 block text-center text-xs font-semibold text-charcoal/50 hover:text-orange">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
