import { db } from "@/db";
import { wishlistItems } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { getProductsByIds } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ products: [] });
  const rows = await db.select().from(wishlistItems).where(eq(wishlistItems.userId, session.userId));
  const products = await getProductsByIds(rows.map((r) => r.productId));
  return Response.json({ products });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: "Please sign in to sync your wishlist." }, { status: 401 });
  const body = await req.json();
  const productId = Number(body.productId);
  await db.insert(wishlistItems).values({ userId: session.userId, productId }).onConflictDoNothing();
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const productId = Number(body.productId);
  await db
    .delete(wishlistItems)
    .where(and(eq(wishlistItems.userId, session.userId), eq(wishlistItems.productId, productId)));
  return Response.json({ ok: true });
}
