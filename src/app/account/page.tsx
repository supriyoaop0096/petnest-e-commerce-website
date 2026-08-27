import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { addresses, petProfiles, orders, orderItems } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import AuthForm from "@/components/AuthForm";
import AccountDashboard from "./AccountDashboard";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getSession();

  if (!session) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <AuthForm />
      </div>
    );
  }

  const [userAddresses, userPets, userOrders] = await Promise.all([
    db.select().from(addresses).where(eq(addresses.userId, session.userId)),
    db.select().from(petProfiles).where(eq(petProfiles.userId, session.userId)),
    db.select().from(orders).where(eq(orders.userId, session.userId)).orderBy(desc(orders.createdAt)),
  ]);

  const ordersWithItems = await Promise.all(
    userOrders.map(async (order) => ({
      ...order,
      createdAt: order.createdAt.toISOString(),
      items: await db.select().from(orderItems).where(eq(orderItems.orderId, order.id)),
    })),
  );

  return (
    <AccountDashboard
      user={{ name: session.name, email: session.email }}
      addresses={userAddresses}
      pets={userPets}
      orders={ordersWithItems}
    />
  );
}
