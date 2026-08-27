import { getAllBreeds } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const breeds = await getAllBreeds();
  return Response.json({ breeds });
}
