import { db } from "@/db";
import { otpCodes } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const phone = String(body.phone || "").trim();
  if (!/^\d{10}$/.test(phone)) {
    return Response.json({ error: "Enter a valid 10-digit mobile number." }, { status: 400 });
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
  await db.insert(otpCodes).values({ phone, code, expiresAt });

  // No SMS gateway configured in this sandbox — OTP is echoed back so the
  // demo flow can be completed end-to-end.
  return Response.json({ ok: true, demoCode: code });
}
