import { db } from "@/db";
import { otpCodes, users } from "@/db/schema";
import { and, desc, eq } from "drizzle-orm";
import { setSessionCookie } from "@/lib/auth";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const phone = String(body.phone || "").trim();
  const code = String(body.code || "").trim();

  const [otp] = await db
    .select()
    .from(otpCodes)
    .where(and(eq(otpCodes.phone, phone), eq(otpCodes.code, code)))
    .orderBy(desc(otpCodes.createdAt))
    .limit(1);

  if (!otp || otp.expiresAt < new Date()) {
    return Response.json({ error: "Invalid or expired OTP." }, { status: 400 });
  }

  await db.update(otpCodes).set({ verified: true }).where(eq(otpCodes.id, otp.id));

  let [user] = await db.select().from(users).where(eq(users.phone, phone)).limit(1);
  if (!user) {
    const randomPass = await bcrypt.hash(`otp-${phone}-${Date.now()}`, 10);
    [user] = await db
      .insert(users)
      .values({
        name: `Pet Parent ${phone.slice(-4)}`,
        email: `${phone}@petnest-otp.local`,
        phone,
        passwordHash: randomPass,
      })
      .returning();
  }

  await setSessionCookie({ userId: user.id, email: user.email, name: user.name });
  return Response.json({ user: { id: user.id, name: user.name, email: user.email } });
}
