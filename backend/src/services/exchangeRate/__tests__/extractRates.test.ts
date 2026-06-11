import { describe, it, expect } from "vitest";
import { extractRatesFromProviderResponse } from "../exchangeRate.service";

describe("extractRatesFromProviderResponse", () => {
  it("parses shape 1: base + rates", () => {
    const result = extractRatesFromProviderResponse({
      base: "USD",
      rates: { EUR: 0.92, GBP: 0.78 },
    });
    expect(result.base).toBe("USD");
    expect(result.rates.EUR).toBe(0.92);
    expect(result.rates.GBP).toBe(0.78);
  });

  it("parses shape 2: base_code + conversion_rates", () => {
    const result = extractRatesFromProviderResponse({
      base_code: "USD",
      conversion_rates: { EUR: 0.92, PKR: 278.5 },
    });
    expect(result.base).toBe("USD");
    expect(result.rates.PKR).toBe(278.5);
  });

  it("parses shape 3: nested result with rates", () => {
    const result = extractRatesFromProviderResponse({
      result: { base: "USD", rates: { EUR: 0.91 } },
    });
    expect(result.rates.EUR).toBe(0.91);
  });

  it("parses RapidAPI shape: base + result as rates map", () => {
    const result = extractRatesFromProviderResponse({
      success: true,
      base: "USD",
      date: "2026-06-11",
      result: { EUR: 0.87, PKR: 278.5, USD: 1 },
    });
    expect(result.base).toBe("USD");
    expect(result.rates.PKR).toBe(278.5);
    expect(result.rates.EUR).toBe(0.87);
  });

  it("parses shape 4: nested data", () => {
    const result = extractRatesFromProviderResponse({
      data: { base: "EUR", rates: { USD: 1.09 } },
    });
    expect(result.base).toBe("EUR");
    expect(result.rates.USD).toBe(1.09);
  });

  it("throws on invalid response", () => {
    expect(() => extractRatesFromProviderResponse({ foo: "bar" })).toThrow(
      "Invalid exchange rate provider response"
    );
  });
});
