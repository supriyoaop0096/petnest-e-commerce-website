import { db } from "@/db";
import { addresses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ addresses: [] });
  const rows = await db.select().from(addresses).where(eq(addresses.userId, session.userId));
  return Response.json({ addresses: rows });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: "Please sign in to save an address." }, { status: 401 });
  const body = await req.json();

  if (body.isDefault) {
    await db.update(addresses).set({ isDefault: false }).where(eq(addresses.userId, session.userId));
  }

  const [row] = await db
    .insert(addresses)
    .values({
      userId: session.userId,
      fullName: String(body.fullName || "").slice(0, 120),
      phone: String(body.phone || "").slice(0, 20),
      line1: String(body.line1 || "").slice(0, 200),
      line2: String(body.line2 || "").slice(0, 200),
      city: String(body.city || "").slice(0, 100),
      state: String(body.state || "").slice(0, 100),
      pincode: String(body.pincode || "").slice(0, 10),
      isDefault: Boolean(body.isDefault),
    })
    .returning();

  return Response.json({ address: row });
}
