"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Package, CheckCircle2, Truck, Home, Search } from "lucide-react";
import { formatINR } from "@/lib/format";

type OrderData = {
  orderNumber: string;
  status: string;
  total: string;
  createdAt: string;
  items: { id: number; name: string; image: string; quantity: number }[];
};

const STEPS = [
  { key: "placed", label: "Placed", icon: CheckCircle2 },
  { key: "packed", label: "Packed", icon: Package },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Home },
];

function TrackOrderContent() {
  const params = useSearchParams();
  const [orderId, setOrderId] = useState(params.get("order") || "");
  const [order, setOrder] = useState<OrderData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookupOrder(id: string) {
    if (!id.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/orders/${id.trim()}`);
      const data = await res.json();
      if (data.order) setOrder(data.order);
      else {
        setOrder(null);
        setError("We couldn't find an order with that ID. Please double-check and try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (params.get("order")) lookupOrder(params.get("order")!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Simulate progression based on order age for demo purposes.
  const stepIndex = order
    ? (() => {
        const hours = (Date.now() - new Date(order.createdAt).getTime()) / 36e5;
        if (order.status === "delivered" || hours > 72) return 3;
        if (order.status === "shipped" || hours > 36) return 2;
        if (order.status === "packed" || hours > 6) return 1;
        return 0;
      })()
    : 0;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="font-serif-display text-3xl text-forest text-center">Track Your Order</h1>
      <p className="mt-2 text-center text-charcoal/60">Enter your Order ID to see live tracking status.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          lookupOrder(orderId);
        }}
        className="mt-6 flex gap-2"
      >
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
          <input
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. PN12345678ABCD"
            className="w-full rounded-full border border-forest/15 py-3 pl-11 pr-4 text-sm outline-none"
          />
        </div>
        <button disabled={loading} className="btn-pop rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
          {loading ? "Searching..." : "Track"}
        </button>
      </form>

      {error && <p className="mt-4 text-center text-sm text-red-500">{error}</p>}

      {order && (
        <div className="mt-10 rounded-2xl border border-forest/10 bg-white p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs text-charcoal/50">Order ID</p>
              <p className="font-semibold">{order.orderNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-charcoal/50">Total</p>
              <p className="font-semibold text-forest">{formatINR(order.total)}</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {STEPS.map((step, i) => (
              <div key={step.key} className="flex flex-1 flex-col items-center text-center">
                <div className="flex w-full items-center">
                  <div className={`h-1 flex-1 ${i === 0 ? "invisible" : i <= stepIndex ? "bg-forest" : "bg-forest/10"}`} />
                  <div
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                      i <= stepIndex ? "bg-forest text-white" : "bg-forest/10 text-charcoal/30"
                    }`}
                  >
                    <step.icon size={18} />
                  </div>
                  <div className={`h-1 flex-1 ${i === STEPS.length - 1 ? "invisible" : i < stepIndex ? "bg-forest" : "bg-forest/10"}`} />
                </div>
                <p className={`mt-2 text-xs font-semibold ${i <= stepIndex ? "text-forest" : "text-charcoal/40"}`}>{step.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-forest/10 pt-5">
            {order.items?.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-charcoal/50">Qty {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center">Loading...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
