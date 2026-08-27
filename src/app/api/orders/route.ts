import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { nanoid } from "nanoid";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ orders: [] });
  const rows = await db
    .select()
    .from(orders)
    .where(eq(orders.userId, session.userId))
    .orderBy(desc(orders.createdAt));

  const withItems = await Promise.all(
    rows.map(async (order) => {
      const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
      return { ...order, items };
    }),
  );

  return Response.json({ orders: withItems });
}

export async function POST(req: Request) {
  const session = await getSession();
  const body = await req.json();

  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0) {
    return Response.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const subtotal = items.reduce(
    (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
    0,
  );
  const discount = Number(body.discount) || 0;
  const shipping = subtotal - discount >= 999 || subtotal - discount === 0 ? 0 : 79;
  const total = Math.max(0, subtotal - discount + shipping);

  const orderNumber = `PN${Date.now().toString().slice(-8)}${nanoid(4).toUpperCase()}`;

  const [order] = await db
    .insert(orders)
    .values({
      orderNumber,
      userId: session?.userId ?? null,
      status: "placed",
      subtotal: subtotal.toFixed(2),
      discount: discount.toFixed(2),
      shipping: shipping.toFixed(2),
      total: total.toFixed(2),
      couponCode: body.couponCode || null,
      paymentMethod: String(body.paymentMethod || "cod"),
      customerName: String(body.customerName || ""),
      customerEmail: String(body.customerEmail || ""),
      customerPhone: String(body.customerPhone || ""),
      shippingAddress: {
        line1: String(body.address?.line1 || ""),
        line2: String(body.address?.line2 || ""),
        city: String(body.address?.city || ""),
        state: String(body.address?.state || ""),
        pincode: String(body.address?.pincode || ""),
      },
    })
    .returning();

  await db.insert(orderItems).values(
    items.map((item: { productId: number; name: string; image: string; variantName?: string; price: number; quantity: number }) => ({
      orderId: order.id,
      productId: item.productId,
      name: item.name,
      image: item.image,
      variant: item.variantName || "",
      price: item.price.toFixed(2),
      quantity: item.quantity,
    })),
  );

  return Response.json({ order });
}
