export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!/^\d{6}$/.test(code)) {
    return Response.json({ error: "Invalid pincode" }, { status: 400 });
  }
  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${code}`, {
      cache: "no-store",
    });
    const data = await res.json();
    const record = data?.[0];
    if (record?.Status !== "Success" || !record.PostOffice?.length) {
      return Response.json({ error: "Pincode not found" }, { status: 404 });
    }
    const po = record.PostOffice[0];
    return Response.json({ city: po.District, state: po.State });
  } catch {
    return Response.json({ error: "Lookup failed" }, { status: 502 });
  }
}
