import { db } from "@/db";
import { petProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ pets: [] });
  const rows = await db.select().from(petProfiles).where(eq(petProfiles.userId, session.userId));
  return Response.json({ pets: rows });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: "Please sign in to add a pet profile." }, { status: 401 });
  const body = await req.json();
  const [row] = await db
    .insert(petProfiles)
    .values({
      userId: session.userId,
      name: String(body.name || "").slice(0, 80),
      species: String(body.species || "dog"),
      breed: String(body.breed || "").slice(0, 100),
      ageYears: Math.max(0, Number(body.ageYears) || 0),
    })
    .returning();
  return Response.json({ pet: row });
}
