"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore, cartSubtotal } from "@/store/cart";
import { formatINR } from "@/lib/format";

export default function CartDrawer() {
  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const lines = useCartStore((s) => s.lines);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const lastAdded = useCartStore((s) => s.lastAdded);

  const subtotal = cartSubtotal(lines);
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40"
            onClick={closeDrawer}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-forest/10 px-5 py-4">
              <h2 className="font-serif-display text-2xl text-forest">Your Cart</h2>
              <button onClick={closeDrawer} aria-label="Close cart">
                <X size={22} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-peach text-orange">
                  <ShoppingBag size={36} />
                </div>
                <p className="font-medium text-charcoal/70">Your cart is empty — let&apos;s fix that!</p>
                <Link
                  href="/products"
                  onClick={closeDrawer}
                  className="btn-pop rounded-full bg-orange px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <ul className="flex flex-col gap-4">
                    {lines.map((line) => (
                      <motion.li
                        key={line.key}
                        layout
                        initial={line.key === lastAdded ? { opacity: 0, scale: 0.9 } : false}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex gap-3 rounded-2xl border border-forest/10 p-3"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={line.image} alt={line.name} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                        <div className="flex flex-1 flex-col min-w-0">
                          <p className="truncate text-sm font-semibold">{line.name}</p>
                          {line.variantName && (
                            <p className="text-xs text-charcoal/50">{line.variantName}</p>
                          )}
                          <p className="mt-1 text-sm font-bold text-orange">{formatINR(line.price)}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-2 rounded-full border border-forest/15 px-2 py-1">
                              <button
                                aria-label="Decrease quantity"
                                onClick={() => setQuantity(line.key, line.quantity - 1)}
                                className="p-0.5"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-5 text-center text-sm">{line.quantity}</span>
                              <button
                                aria-label="Increase quantity"
                                onClick={() => setQuantity(line.key, line.quantity + 1)}
                                className="p-0.5"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <button
                              aria-label="Remove item"
                              onClick={() => removeItem(line.key)}
                              className="text-charcoal/40 hover:text-red-500"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-forest/10 px-5 py-4">
                  <div className="flex justify-between text-sm text-charcoal/70">
                    <span>Subtotal</span>
                    <span className="font-semibold text-charcoal">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-charcoal/70 mt-1">
                    <span>Shipping</span>
                    <span className="font-semibold text-charcoal">{shipping === 0 ? "FREE" : formatINR(shipping)}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="mt-1 text-xs text-orange">Add {formatINR(999 - subtotal)} more for free shipping!</p>
                  )}
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="btn-pop mt-4 block w-full rounded-full bg-forest py-3 text-center text-sm font-semibold text-white"
                  >
                    View Cart & Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
