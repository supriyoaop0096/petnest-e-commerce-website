import { NextRequest } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { and, eq, sql } from "drizzle-orm";
import { serializeProduct, getCategoriesMap } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const TRENDING_SEARCHES = [
  "interactive dog toys",
  "pee tissues",
  "grooming kits",
  "cat scratching post",
  "puppy food",
  "winter sweaters",
  "deshedding brush",
  "leather leash",
];

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  if (!q) {
    return Response.json({ products: [], trending: TRENDING_SEARCHES });
  }
  const catMap = await getCategoriesMap();
  const rows = await db
    .select()
    .from(products)
    .where(
      and(
        eq(products.isActive, true),
        sql`(lower(${products.name}) LIKE lower(${"%" + q + "%"}) OR lower(${products.shortDescription}) LIKE lower(${"%" + q + "%"}) OR lower(${products.brand}) LIKE lower(${"%" + q + "%"}))`,
      ),
    )
    .limit(8);

  return Response.json({
    products: rows.map((r) => serializeProduct(r, catMap.get(r.categoryId))),
    trending: TRENDING_SEARCHES,
  });
}
