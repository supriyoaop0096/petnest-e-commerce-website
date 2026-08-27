import { db } from "@/db";
import { reviews, products } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const productId = Number(body.productId);
  const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
  const userName = String(body.userName || "Anonymous Pet Parent").slice(0, 100);
  const title = String(body.title || "").slice(0, 150);
  const comment = String(body.comment || "").slice(0, 2000);

  if (!productId) {
    return Response.json({ error: "productId is required" }, { status: 400 });
  }

  const [row] = await db
    .insert(reviews)
    .values({ productId, rating, userName, title, comment, verified: false, images: [] })
    .returning();

  const stats = await db
    .select({
      avg: sql<string>`avg(${reviews.rating})`,
      count: sql<number>`count(*)::int`,
    })
    .from(reviews)
    .where(eq(reviews.productId, productId));

  await db
    .update(products)
    .set({
      rating: Number(stats[0].avg).toFixed(1),
      reviewCount: stats[0].count,
    })
    .where(eq(products.id, productId));

  return Response.json({ review: row });
}
