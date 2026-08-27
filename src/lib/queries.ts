import { db } from "@/db";
import { categories, products, productVariants, reviews, breeds } from "@/db/schema";
import { eq, inArray } from "drizzle-orm";
import { toNumber } from "@/lib/format";
import type { ProductDetail, ProductSummary, Category, Breed, Review } from "@/types";

export function serializeProduct(
  row: typeof products.$inferSelect,
  categorySlug?: string,
): ProductSummary {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    categoryId: row.categoryId,
    categorySlug,
    species: row.species,
    breedSlugs: row.breedSlugs ?? [],
    shortDescription: row.shortDescription,
    images: row.images ?? [],
    mrp: toNumber(row.mrp),
    price: toNumber(row.price),
    rating: toNumber(row.rating),
    reviewCount: row.reviewCount,
    stock: row.stock,
    tags: row.tags ?? [],
  };
}

export async function getCategoriesMap(): Promise<Map<number, string>> {
  const rows = await db.select().from(categories);
  return new Map(rows.map((r) => [r.id, r.slug]));
}

export async function getAllCategories(): Promise<Category[]> {
  const rows = await db.select().from(categories).orderBy(categories.sortOrder);
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    description: r.description,
    image: r.image,
    icon: r.icon,
  }));
}

export async function getAllBreeds(): Promise<Breed[]> {
  const rows = await db.select().from(breeds).orderBy(breeds.sortOrder);
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    species: r.species,
    image: r.image,
    tagline: r.tagline,
    size: r.size,
    coat: r.coat,
    description: r.description,
  }));
}

export async function getBreedBySlug(slug: string): Promise<Breed | null> {
  const [row] = await db.select().from(breeds).where(eq(breeds.slug, slug)).limit(1);
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    species: row.species,
    image: row.image,
    tagline: row.tagline,
    size: row.size,
    coat: row.coat,
    description: row.description,
  };
}

export async function getProductDetailBySlug(slug: string): Promise<ProductDetail | null> {
  const [row] = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  if (!row) return null;
  const catMap = await getCategoriesMap();
  const variants = await db
    .select()
    .from(productVariants)
    .where(eq(productVariants.productId, row.id))
    .orderBy(productVariants.sortOrder);

  return {
    ...serializeProduct(row, catMap.get(row.categoryId)),
    description: row.description,
    specs: row.specs ?? [],
    sizeChart: row.sizeChart ?? [],
    variantLabel: row.variantLabel,
    variants: variants.map((v) => ({
      id: v.id,
      name: v.name,
      priceDelta: toNumber(v.priceDelta),
      stock: v.stock,
    })),
  };
}

export async function getReviewsForProduct(productId: number): Promise<Review[]> {
  const rows = await db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, productId))
    .orderBy(reviews.createdAt);
  return rows
    .map((r) => ({
      id: r.id,
      productId: r.productId,
      userName: r.userName,
      rating: r.rating,
      title: r.title,
      comment: r.comment,
      verified: r.verified,
      images: r.images ?? [],
      createdAt: r.createdAt.toISOString(),
    }))
    .reverse();
}

export async function getProductsByIds(ids: number[]): Promise<ProductSummary[]> {
  if (ids.length === 0) return [];
  const rows = await db.select().from(products).where(inArray(products.id, ids));
  const catMap = await getCategoriesMap();
  return rows.map((r) => serializeProduct(r, catMap.get(r.categoryId)));
}
