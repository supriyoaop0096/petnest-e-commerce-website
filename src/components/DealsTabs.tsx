"use client";

import { useState } from "react";
import ProductGrid from "./ProductGrid";
import type { ProductSummary } from "@/types";

export default function DealsTabs({
  bestsellers,
  newArrivals,
  deals,
}: {
  bestsellers: ProductSummary[];
  newArrivals: ProductSummary[];
  deals: ProductSummary[];
}) {
  const tabs = [
    { key: "bestsellers", label: "Best Sellers", products: bestsellers },
    { key: "new", label: "New Arrivals", products: newArrivals },
    { key: "deals", label: "Deals of the Day", products: deals },
  ];
  const [active, setActive] = useState(tabs[0].key);
  const activeTab = tabs.find((t) => t.key === active)!;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              active === tab.key ? "bg-forest text-white" : "bg-white border border-forest/15 text-charcoal/70 hover:border-orange"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {activeTab.products.length > 0 ? (
        <ProductGrid products={activeTab.products} />
      ) : (
        <p className="text-sm text-charcoal/50">No products in this section yet.</p>
      )}
    </div>
  );
}
