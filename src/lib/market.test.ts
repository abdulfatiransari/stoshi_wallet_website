import { describe, expect, it } from "vitest";
import { parseMarket, fmtPrice } from "./market";
describe("market", () => {
  it("parses backend /market rows", () => {
    const coins = parseMarket([
      {
        id: "ethereum",
        symbol: "eth",
        name: "Ethereum",
        current_price: 3200.5,
        price_change_percentage_24h: 2.1,
      },
      {
        id: "bitcoin",
        symbol: "btc",
        name: "Bitcoin",
        current_price: 97000,
        price_change_percentage_24h: -1,
      },
    ]);
    expect(coins.map((c) => c.symbol)).toEqual(["BTC", "ETH"]);
    expect(fmtPrice(coins[0].price)).toBe("$97,000");
  });
  it("honest empty on bad data", () => {
    expect(parseMarket(null)).toEqual([]);
    expect(fmtPrice(null)).toBe("-");
  });
});
