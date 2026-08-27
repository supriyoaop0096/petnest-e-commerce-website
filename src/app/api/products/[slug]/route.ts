import { db } from "@/db";
import { products } from "@/db/schema";
import { and, eq, ne, sql } from "drizzle-orm";
import { getProductDetailBySlug, getReviewsForProduct, serializeProduct, getCategoriesMap } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const product = await getProductDetailBySlug(slug);
  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }
  const reviews = await getReviewsForProduct(product.id);

  const catMap = await getCategoriesMap();
  const relatedRows = await db
    .select()
    .from(products)
    .where(and(eq(products.categoryId, product.categoryId), ne(products.id, product.id), eq(products.isActive, true)))
    .orderBy(sql`random()`)
    .limit(8);

  return Response.json({
    product,
    reviews,
    related: relatedRows.map((r) => serializeProduct(r, catMap.get(r.categoryId))),
  });
}
