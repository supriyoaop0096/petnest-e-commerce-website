"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Truck, Loader2 } from "lucide-react";
import { useCartStore, cartSubtotal } from "@/store/cart";
import { formatINR } from "@/lib/format";

const PAYMENT_METHODS = [
  { value: "upi", label: "UPI", hint: "Google Pay, PhonePe, Paytm" },
  { value: "card", label: "Credit / Debit Card", hint: "Visa, Mastercard, RuPay" },
  { value: "netbanking", label: "Net Banking", hint: "All major Indian banks" },
  { value: "cod", label: "Cash on Delivery", hint: "Pay when it arrives" },
  { value: "emi", label: "EMI", hint: "Easy monthly installments" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const lines = useCartStore((s) => s.lines);
  const couponCode = useCartStore((s) => s.couponCode);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = cartSubtotal(lines);

  const [discount, setDiscount] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    line1: "",
    line2: "",
    pincode: "",
    city: "",
    state: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (lines.length === 0) router.replace("/cart");
  }, [lines.length, router]);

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
      .then((data) => setDiscount(data.valid ? data.discount : 0));
  }, [couponCode, subtotal]);

  const shipping = subtotal - discount >= 999 || subtotal === 0 ? 0 : 79;
  const total = Math.max(0, subtotal - discount + shipping);

  async function handlePincodeBlur() {
    if (!/^\d{6}$/.test(form.pincode)) return;
    setPincodeLoading(true);
    try {
      const res = await fetch(`/api/pincode/${form.pincode}`);
      const data = await res.json();
      if (data.city && data.state) {
        setForm((f) => ({ ...f, city: data.city, state: data.state }));
      }
    } finally {
      setPincodeLoading(false);
    }
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.phone || !form.line1 || !form.city || !form.state || !form.pincode) {
      setError("Please fill in all required fields.");
      return;
    }
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((l) => ({
            productId: l.productId,
            name: l.name,
            image: l.image,
            variantName: l.variantName,
            price: l.price,
            quantity: l.quantity,
          })),
          discount,
          couponCode,
          paymentMethod,
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: form.phone,
          address: {
            line1: form.line1,
            line2: form.line2,
            city: form.city,
            state: form.state,
            pincode: form.pincode,
          },
        }),
      });
      const data = await res.json();
      if (data.order) {
        clearCart();
        router.push(`/checkout/confirmation?order=${data.order.orderNumber}`);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } finally {
      setPlacing(false);
    }
  }

  if (lines.length === 0) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-serif-display text-3xl text-forest mb-8">Checkout</h1>
      <form onSubmit={handlePlaceOrder} className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="rounded-2xl border border-forest/10 bg-white p-6">
            <h2 className="font-semibold text-lg mb-1">Contact Details</h2>
            <p className="text-xs text-charcoal/50 mb-4">Guest checkout available — no account required.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Full Name*" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              <input required type="email" placeholder="Email*" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              <input required placeholder="Mobile Number*" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none sm:col-span-2" />
            </div>
          </div>

          <div className="rounded-2xl border border-forest/10 bg-white p-6">
            <h2 className="font-semibold text-lg mb-4">Shipping Address</h2>
            <div className="grid gap-4">
              <input required placeholder="Address Line 1*" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              <input placeholder="Address Line 2 (optional)" value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="relative">
                  <input
                    required
                    placeholder="Pincode*"
                    maxLength={6}
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "") })}
                    onBlur={handlePincodeBlur}
                    className="w-full rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none"
                  />
                  {pincodeLoading && <Loader2 size={14} className="absolute right-3 top-3 animate-spin text-orange" />}
                </div>
                <input required placeholder="City*" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
                <input required placeholder="State*" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              </div>
              <p className="text-xs text-charcoal/40">Enter your pincode to auto-fill city & state.</p>
            </div>
          </div>

          <div className="rounded-2xl border border-forest/10 bg-white p-6">
            <h2 className="font-semibold text-lg mb-4">Payment Method</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((pm) => (
                <label
                  key={pm.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${
                    paymentMethod === pm.value ? "border-orange bg-orange/5" : "border-forest/15"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    className="mt-1 accent-orange"
                    checked={paymentMethod === pm.value}
                    onChange={() => setPaymentMethod(pm.value)}
                  />
                  <div>
                    <p className="text-sm font-semibold">{pm.label}</p>
                    <p className="text-xs text-charcoal/50">{pm.hint}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {error && <p className="text-sm font-medium text-red-500">{error}</p>}
        </div>

        <div className="h-fit rounded-2xl border border-forest/10 bg-white p-6 sticky top-24">
          <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
          <ul className="flex flex-col gap-3 mb-4 max-h-64 overflow-y-auto">
            {lines.map((line) => (
              <li key={line.key} className="flex gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={line.image} alt={line.name} className="h-14 w-14 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold">{line.name}</p>
                  <p className="text-xs text-charcoal/50">Qty {line.quantity}{line.variantName ? ` · ${line.variantName}` : ""}</p>
                </div>
                <span className="text-xs font-semibold">{formatINR(line.price * line.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 text-sm border-t border-forest/10 pt-4">
            <div className="flex justify-between"><span className="text-charcoal/60">Subtotal</span><span>{formatINR(subtotal)}</span></div>
            {discount > 0 && <div className="flex justify-between text-forest"><span>Discount</span><span>-{formatINR(discount)}</span></div>}
            <div className="flex justify-between"><span className="text-charcoal/60">Shipping</span><span>{shipping === 0 ? "FREE" : formatINR(shipping)}</span></div>
            <div className="flex justify-between border-t border-forest/10 pt-2 text-base font-bold text-forest"><span>Total</span><span>{formatINR(total)}</span></div>
          </div>
          <button type="submit" disabled={placing} className="btn-pop mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-orange py-3.5 text-sm font-semibold text-white disabled:opacity-60">
            {placing ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
            {placing ? "Placing Order..." : "Place Order"}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-charcoal/40">
            <Truck size={13} /> Dispatched within 24-48 hours
          </p>
        </div>
      </form>
    </div>
  );
}
