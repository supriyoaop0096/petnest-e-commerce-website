import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  if (!email || !email.includes("@")) {
    return Response.json({ error: "Please provide a valid email." }, { status: 400 });
  }
  try {
    await db.insert(newsletterSubscribers).values({ email }).onConflictDoNothing();
  } catch {
    // ignore duplicate errors
  }
  return Response.json({ ok: true });
}
