"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Package, Copy } from "lucide-react";
import { formatINR } from "@/lib/format";

type OrderData = {
  orderNumber: string;
  total: string;
  paymentMethod: string;
  customerName: string;
  shippingAddress: { line1: string; city: string; state: string; pincode: string };
  items: { id: number; name: string; image: string; quantity: number; price: string }[];
};

function ConfirmationContent() {
  const params = useSearchParams();
  const orderNumber = params.get("order");
  const [order, setOrder] = useState<OrderData | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!orderNumber) return;
    fetch(`/api/orders/${orderNumber}`)
      .then((res) => res.json())
      .then((data) => setOrder(data.order));
  }, [orderNumber]);

  if (!orderNumber) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p>No order found.</p>
        <Link href="/" className="text-orange underline">Go home</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="mx-auto mb-6 grid h-24 w-24 place-items-center rounded-full bg-forest text-white"
      >
        <CheckCircle2 size={52} />
      </motion.div>
      <h1 className="font-serif-display text-3xl text-forest">Order Confirmed!</h1>
      <p className="mt-2 text-charcoal/60">Thank you{order?.customerName ? `, ${order.customerName}` : ""}! Your pet&apos;s goodies are on the way.</p>

      <div className="mt-6 flex items-center justify-center gap-2 rounded-full bg-peach px-5 py-2.5 text-sm font-semibold text-forest">
        Order ID: {orderNumber}
        <button
          onClick={() => {
            navigator.clipboard.writeText(orderNumber);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          aria-label="Copy order ID"
        >
          <Copy size={14} />
        </button>
        {copied && <span className="text-xs">Copied!</span>}
      </div>

      {order && (
        <div className="mt-8 rounded-2xl border border-forest/10 bg-white p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <Package size={18} className="text-orange" />
            <p className="font-semibold">Order Summary</p>
          </div>
          <ul className="flex flex-col gap-3 mb-4">
            {order.items?.map((item) => (
              <li key={item.id} className="flex gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} className="h-14 w-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-charcoal/50">Qty {item.quantity}</p>
                </div>
                <span className="text-sm font-semibold">{formatINR(item.price)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-forest/10 pt-3 flex justify-between font-bold text-forest">
            <span>Total Paid</span>
            <span>{formatINR(order.total)}</span>
          </div>
          <p className="mt-3 text-xs text-charcoal/50">
            Shipping to: {order.shippingAddress?.line1}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
          </p>
          <p className="mt-1 text-xs text-charcoal/50 capitalize">Payment method: {order.paymentMethod}</p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href={`/track-order?order=${orderNumber}`} className="btn-pop rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white">
          Track Order
        </Link>
        <Link href="/products" className="rounded-full border border-forest/15 px-6 py-3 text-sm font-semibold">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
