import { NextRequest } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { and, asc, desc, eq, gte, lte, sql } from "drizzle-orm";
import { serializeProduct, getCategoriesMap } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const category = params.get("category");
  const species = params.get("species");
  const breed = params.get("breed");
  const tag = params.get("tag");
  const search = params.get("search");
  const minPrice = params.get("minPrice");
  const maxPrice = params.get("maxPrice");
  const sort = params.get("sort") || "popularity";
  const page = Math.max(1, parseInt(params.get("page") || "1", 10));
  const pageSize = Math.min(48, Math.max(1, parseInt(params.get("pageSize") || "12", 10)));

  const catMap = await getCategoriesMap();
  const conditions = [eq(products.isActive, true)];

  if (category) {
    const catEntry = [...catMap.entries()].find(([, slug]) => slug === category);
    if (catEntry) conditions.push(eq(products.categoryId, catEntry[0]));
  }
  if (species && species !== "all") {
    conditions.push(
      sql`(${products.species} = ${species} OR ${products.species} = 'both')`,
    );
  }
  if (breed) {
    conditions.push(sql`${products.breedSlugs} @> ${JSON.stringify([breed])}::jsonb`);
  }
  if (tag) {
    conditions.push(sql`${products.tags} @> ${JSON.stringify([tag])}::jsonb`);
  }
  if (search) {
    conditions.push(sql`(lower(${products.name}) LIKE lower(${"%" + search + "%"}) OR lower(${products.shortDescription}) LIKE lower(${"%" + search + "%"}))`);
  }
  if (minPrice) {
    conditions.push(gte(products.price, minPrice));
  }
  if (maxPrice) {
    conditions.push(lte(products.price, maxPrice));
  }

  const whereClause = and(...conditions);

  let orderBy;
  switch (sort) {
    case "price-asc":
      orderBy = asc(products.price);
      break;
    case "price-desc":
      orderBy = desc(products.price);
      break;
    case "rating":
      orderBy = desc(products.rating);
      break;
    case "newest":
      orderBy = desc(products.createdAt);
      break;
    default:
      orderBy = desc(products.reviewCount);
  }

  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(products)
    .where(whereClause);

  const rows = await db
    .select()
    .from(products)
    .where(whereClause)
    .orderBy(orderBy)
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  return Response.json({
    products: rows.map((r) => serializeProduct(r, catMap.get(r.categoryId))),
    total: count,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(count / pageSize)),
  });
}
