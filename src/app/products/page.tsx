import { Suspense } from "react";
import ProductsPageClient from "./ProductsPageClient";
import { getAllCategories, getAllBreeds } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [categories, breeds] = await Promise.all([getAllCategories(), getAllBreeds()]);
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10">Loading...</div>}>
      <ProductsPageClient categories={categories} breeds={breeds} />
    </Suspense>
  );
}
