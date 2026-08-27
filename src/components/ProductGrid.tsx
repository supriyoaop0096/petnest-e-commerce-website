"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import QuickViewModal from "./QuickViewModal";
import type { ProductSummary } from "@/types";

export default function ProductGrid({
  products,
  columns = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
}: {
  products: ProductSummary[];
  columns?: string;
}) {
  const [quickViewProduct, setQuickViewProduct] = useState<ProductSummary | null>(null);

  return (
    <>
      <div className={`grid gap-4 ${columns}`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
        ))}
      </div>
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}
