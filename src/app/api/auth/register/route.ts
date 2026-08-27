import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { setSessionCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim();
  const password = String(body.password || "");

  if (!name || !email || password.length < 6) {
    return Response.json(
      { error: "Name, email and a password of at least 6 characters are required." },
      { status: 400 },
    );
  }

  const [existing] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (existing) {
    return Response.json({ error: "An account with this email already exists." }, { status: 409 });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const [user] = await db
    .insert(users)
    .values({ name, email, phone: phone || null, passwordHash })
    .returning();

  await setSessionCookie({ userId: user.id, email: user.email, name: user.name });

  return Response.json({ user: { id: user.id, name: user.name, email: user.email } });
}
