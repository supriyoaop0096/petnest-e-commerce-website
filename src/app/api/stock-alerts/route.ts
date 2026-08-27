import { db } from "@/db";
import { stockAlerts } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const productId = Number(body.productId);
  if (!email || !email.includes("@") || !productId) {
    return Response.json({ error: "Valid email and product required." }, { status: 400 });
  }
  await db.insert(stockAlerts).values({ email, productId });
  return Response.json({ ok: true });
}
