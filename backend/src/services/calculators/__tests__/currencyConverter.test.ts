import { describe, it, expect } from "vitest";
import { convertCurrency } from "../currencyConverter.service";

describe("Currency Converter", () => {
  it("converts USD to EUR", async () => {
    const result = await convertCurrency({
      amount: 100,
      fromCurrency: "USD",
      toCurrency: "EUR",
    });
    expect(result.amount).toBe(100);
    expect(result.fromCurrency).toBe("USD");
    expect(result.toCurrency).toBe("EUR");
    expect(result.rate).toBeGreaterThan(0);
    expect(result.convertedAmount).toBeGreaterThan(0);
    expect(typeof result.isEstimate).toBe("boolean");
  });

  it("returns rate 1 for same currency", async () => {
    const result = await convertCurrency({
      amount: 250,
      fromCurrency: "USD",
      toCurrency: "USD",
    });
    expect(result.rate).toBe(1);
    expect(result.convertedAmount).toBe(250);
    expect(result.inverseRate).toBe(1);
  });

  it("rejects invalid currency", async () => {
    await expect(
      convertCurrency({ amount: 100, fromCurrency: "XXX", toCurrency: "USD" })
    ).rejects.toThrow();
  });

  it("converts USD to PKR with sample rates", async () => {
    const result = await convertCurrency({
      amount: 1,
      fromCurrency: "USD",
      toCurrency: "PKR",
    });
    expect(result.convertedAmount).toBeGreaterThan(200);
  });
});
