import { db } from "@/db";
import { coupons } from "@/db/schema";
import { eq } from "drizzle-orm";
import { toNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const code = String(body.code || "").trim().toUpperCase();
  const subtotal = toNumber(body.subtotal);

  if (!code) {
    return Response.json({ valid: false, message: "Please enter a coupon code." }, { status: 400 });
  }

  const [coupon] = await db.select().from(coupons).where(eq(coupons.code, code)).limit(1);

  if (!coupon || !coupon.active) {
    return Response.json({ valid: false, message: "Invalid or expired coupon code." }, { status: 404 });
  }

  const minOrder = toNumber(coupon.minOrderValue);
  if (subtotal < minOrder) {
    return Response.json({
      valid: false,
      message: `Add items worth ₹${(minOrder - subtotal).toFixed(0)} more to use this coupon.`,
    });
  }

  let discount = 0;
  if (coupon.discountType === "flat") {
    discount = toNumber(coupon.discountValue);
  } else {
    discount = (subtotal * toNumber(coupon.discountValue)) / 100;
    if (coupon.code === "WELCOME10") discount = Math.min(discount, 300);
  }
  discount = Math.min(discount, subtotal);

  return Response.json({
    valid: true,
    code: coupon.code,
    discount: Math.round(discount),
    description: coupon.description,
  });
}
