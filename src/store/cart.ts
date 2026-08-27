"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types";

type AddToCartInput = {
  productId: number;
  slug: string;
  name: string;
  image: string;
  variantId: number | null;
  variantName: string | null;
  price: number;
  maxStock: number;
  quantity?: number;
};

type CartState = {
  lines: CartLine[];
  isDrawerOpen: boolean;
  couponCode: string | null;
  lastAdded: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (input: AddToCartInput) => void;
  removeItem: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  applyCoupon: (code: string | null) => void;
  clearCart: () => void;
};

function lineKey(productId: number, variantId: number | null) {
  return `${productId}-${variantId ?? "base"}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isDrawerOpen: false,
      couponCode: null,
      lastAdded: null,
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      addItem: (input) => {
        const key = lineKey(input.productId, input.variantId);
        const existing = get().lines.find((l) => l.key === key);
        const qtyToAdd = input.quantity ?? 1;
        if (existing) {
          set({
            lines: get().lines.map((l) =>
              l.key === key
                ? { ...l, quantity: Math.min(l.quantity + qtyToAdd, l.maxStock) }
                : l,
            ),
            lastAdded: key,
            isDrawerOpen: true,
          });
        } else {
          const newLine: CartLine = {
            key,
            productId: input.productId,
            slug: input.slug,
            name: input.name,
            image: input.image,
            variantId: input.variantId,
            variantName: input.variantName,
            price: input.price,
            quantity: Math.min(qtyToAdd, input.maxStock),
            maxStock: input.maxStock,
          };
          set({ lines: [...get().lines, newLine], lastAdded: key, isDrawerOpen: true });
        }
      },
      removeItem: (key) => set({ lines: get().lines.filter((l) => l.key !== key) }),
      setQuantity: (key, quantity) =>
        set({
          lines: get()
            .lines.map((l) =>
              l.key === key ? { ...l, quantity: Math.max(1, Math.min(quantity, l.maxStock)) } : l,
            ),
        }),
      applyCoupon: (code) => set({ couponCode: code }),
      clearCart: () => set({ lines: [], couponCode: null }),
    }),
    { name: "petnest-cart" },
  ),
);

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}
