export function formatINR(amount: number | string): string {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  const safe = Number.isFinite(value) ? value : 0;
  return `₹${safe.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

export function toNumber(value: number | string | null | undefined): number {
  if (value === null || value === undefined) return 0;
  return typeof value === "string" ? parseFloat(value) : value;
}

export function discountPercent(mrp: number | string, price: number | string): number {
  const m = toNumber(mrp);
  const p = toNumber(price);
  if (m <= 0 || p >= m) return 0;
  return Math.round(((m - p) / m) * 100);
}
