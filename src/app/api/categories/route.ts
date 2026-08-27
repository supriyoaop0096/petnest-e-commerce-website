import { getAllCategories } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const cats = await getAllCategories();
  return Response.json({ categories: cats });
}
