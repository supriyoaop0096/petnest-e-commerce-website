import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductDetailBySlug, getReviewsForProduct } from "@/lib/queries";
import { db } from "@/db";
import { products } from "@/db/schema";
import { and, eq, ne, sql } from "drizzle-orm";
import { getCategoriesMap, serializeProduct } from "@/lib/queries";
import ProductDetailClient from "./ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductDetailBySlug(slug);
  if (!product) return { title: "Product Not Found — PetNest" };
  return {
    title: `${product.name} — PetNest`,
    description: product.shortDescription,
    openGraph: { images: product.images },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductDetailBySlug(slug);
  if (!product) notFound();

  const reviews = await getReviewsForProduct(product.id);
  const catMap = await getCategoriesMap();
  const relatedRows = await db
    .select()
    .from(products)
    .where(and(eq(products.categoryId, product.categoryId), ne(products.id, product.id), eq(products.isActive, true)))
    .orderBy(sql`random()`)
    .limit(8);
  const related = relatedRows.map((r) => serializeProduct(r, catMap.get(r.categoryId)));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
    aggregateRating: product.reviewCount > 0
      ? { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount }
      : undefined,
  };

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetailClient product={product} reviews={reviews} related={related} />
    </>
  );
}
