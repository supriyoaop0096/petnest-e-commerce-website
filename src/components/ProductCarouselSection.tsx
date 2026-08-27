"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollCarousel from "./ScrollCarousel";
import ProductCard from "./ProductCard";
import QuickViewModal from "./QuickViewModal";
import type { ProductSummary } from "@/types";

export default function ProductCarouselSection({
  title,
  subtitle,
  products,
  viewAllHref,
}: {
  title: string;
  subtitle?: string;
  products: ProductSummary[];
  viewAllHref?: string;
}) {
  const [quickViewProduct, setQuickViewProduct] = useState<ProductSummary | null>(null);

  if (products.length === 0) return null;

  return (
    <div>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-serif-display text-2xl sm:text-3xl text-forest">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-charcoal/60">{subtitle}</p>}
        </div>
        {viewAllHref && (
          <Link href={viewAllHref} className="shrink-0 text-sm font-semibold text-orange hover:underline">
            View All →
          </Link>
        )}
      </div>
      <ScrollCarousel>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
        ))}
      </ScrollCarousel>
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
