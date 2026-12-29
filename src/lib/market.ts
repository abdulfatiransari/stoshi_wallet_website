export type Coin = {
  symbol: string;
  name: string;
  price: number | null;
  change24h: number | null;
};
const WANTED = [
  "bitcoin",
  "ethereum",
  "binancecoin",
  "matic-network",
  "tether",
  "usd-coin",
];
export function parseMarket(data: unknown): Coin[] {
  if (!Array.isArray(data)) return [];
  const rows = data.filter(
    (r): r is Record<string, unknown> => !!r && typeof r === "object",
  );
  const picked = WANTED.map((id) => rows.find((r) => r.id === id)).filter(
    Boolean,
  ) as Record<string, unknown>[];
  const list = picked.length ? picked : rows.slice(0, 6);
  return list
    .map((r) => ({
      symbol: String(r.symbol ?? "").toUpperCase(),
      name: String(r.name ?? ""),
      price: typeof r.current_price === "number" ? r.current_price : null,
      change24h:
        typeof r.price_change_percentage_24h === "number"
          ? r.price_change_percentage_24h
          : null,
    }))
    .filter((c) => c.symbol);
}
export async function fetchMarket(): Promise<Coin[]> {
  const base = process.env.NEXT_PUBLIC_WALLET_API_URL;
  if (!base) return [];
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/market`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return [];
    return parseMarket(await res.json());
  } catch {
    return [];
  }
}
export const fmtPrice = (v: number | null) =>
  v === null
    ? "-"
    : "$" + v.toLocaleString("en-US", { maximumFractionDigits: v < 1 ? 4 : 2 });
