import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ user: null });
  const [user] = await db.select().from(users).where(eq(users.id, session.userId)).limit(1);
  if (!user) return Response.json({ user: null });
  return Response.json({ user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
}
