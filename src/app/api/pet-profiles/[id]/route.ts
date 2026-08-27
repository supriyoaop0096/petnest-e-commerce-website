import { db } from "@/db";
import { petProfiles } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await db.delete(petProfiles).where(and(eq(petProfiles.id, Number(id)), eq(petProfiles.userId, session.userId)));
  return Response.json({ ok: true });
}
