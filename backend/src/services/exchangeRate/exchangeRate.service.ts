import { env } from "../../config/env";
import { SAMPLE_USD_RATES, SAMPLE_RATES_LAST_UPDATED } from "../../data/sampleExchangeRates";

export interface ExchangeRateResult {
  base: string;
  rates: Record<string, number>;
  lastUpdated: string;
  source: string;
  isEstimate: boolean;
}

export interface ExtractedRates {
  base: string;
  rates: Record<string, number>;
  lastUpdated?: string;
}

interface CacheEntry {
  data: ExchangeRateResult;
  expiresAt: number;
}

const RAPIDAPI_SOURCE = "RapidAPI Currency Converter Pro";
const FALLBACK_SOURCE = "Fallback exchange rate data";
const FETCH_TIMEOUT_MS = 10_000;

const cache = new Map<string, CacheEntry>();
let configLogged = false;

function devLog(message: string): void {
  if (env.NODE_ENV === "development") {
    console.log(`[ExchangeRate] ${message}`);
  }
}

function logProviderConfig(): void {
  if (configLogged || env.NODE_ENV !== "development") return;
  configLogged = true;
  console.log("Exchange provider:", env.EXCHANGE_RATE_PROVIDER);
  console.log("RapidAPI base URL:", env.EXCHANGE_RATE_API_BASE_URL || "(not set)");
  console.log("RapidAPI host:", env.EXCHANGE_RATE_RAPIDAPI_HOST || "(not set)");
  console.log("RapidAPI key exists:", Boolean(env.EXCHANGE_RATE_API_KEY));
}

function getCacheKey(base: string): string {
  return base.toUpperCase();
}

function getValidCache(base: string): ExchangeRateResult | null {
  const entry = cache.get(getCacheKey(base));
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) return null;
  // Never serve cached fallback as valid — always retry live provider
  if (entry.data.isEstimate) return null;
  return entry.data;
}

function getStaleCache(base: string): ExchangeRateResult | null {
  const entry = cache.get(getCacheKey(base));
  if (!entry?.data || entry.data.isEstimate) return null;
  return entry.data;
}

function setCache(base: string, data: ExchangeRateResult): void {
  if (data.isEstimate) return;
  cache.set(getCacheKey(base), {
    data,
    expiresAt: Date.now() + env.EXCHANGE_RATE_CACHE_TTL_SECONDS * 1000,
  });
}

function normalizeRates(rates: unknown): Record<string, number> {
  if (!rates || typeof rates !== "object" || Array.isArray(rates)) {
    throw new Error("Invalid exchange rate provider response");
  }

  const result: Record<string, number> = {};
  for (const [key, val] of Object.entries(rates as Record<string, unknown>)) {
    if (typeof val === "number" && Number.isFinite(val)) {
      result[key.toUpperCase()] = val;
    }
  }

  if (Object.keys(result).length === 0) {
    throw new Error("Invalid exchange rate provider response");
  }

  return result;
}

function extractDate(obj: Record<string, unknown>): string | undefined {
  const candidates = [
    obj.lastUpdated,
    obj.last_updated,
    obj.date,
    obj.time_last_update_utc,
    obj.updated_at,
    obj.timestamp,
  ];

  for (const c of candidates) {
    if (typeof c === "string" && c.length > 0) return c;
    if (typeof c === "number" && Number.isFinite(c)) {
      return new Date(c * (c < 1e12 ? 1000 : 1)).toISOString();
    }
  }

  return undefined;
}

function buildExtracted(base: string, rates: Record<string, number>, lastUpdated?: string): ExtractedRates {
  const baseUpper = base.toUpperCase();
  rates[baseUpper] = rates[baseUpper] ?? 1;
  return { base: baseUpper, rates, lastUpdated };
}

export function extractRatesFromProviderResponse(responseData: unknown): ExtractedRates {
  const d = responseData as Record<string, unknown>;

  // Shape: { base, rates }
  if (d.base && d.rates) {
    return buildExtracted(String(d.base), normalizeRates(d.rates), extractDate(d));
  }

  // Shape: { base, conversion_rates }
  if (d.base && d.conversion_rates) {
    return buildExtracted(String(d.base), normalizeRates(d.conversion_rates), extractDate(d));
  }

  // Shape: { base, result: { AED: 3.67, ... } } — RapidAPI Currency Converter Pro
  if (d.base && d.result && typeof d.result === "object" && !Array.isArray(d.result)) {
    const resultObj = d.result as Record<string, unknown>;
    if (resultObj.rates) {
      return buildExtracted(
        String(d.base ?? resultObj.base ?? "USD"),
        normalizeRates(resultObj.rates),
        extractDate(d) ?? extractDate(resultObj)
      );
    }
    if (resultObj.conversion_rates) {
      return buildExtracted(
        String(d.base ?? resultObj.base ?? "USD"),
        normalizeRates(resultObj.conversion_rates),
        extractDate(d) ?? extractDate(resultObj)
      );
    }
    return buildExtracted(String(d.base), normalizeRates(d.result), extractDate(d));
  }

  // Shape: { result: { base, rates } }
  if (d.result && typeof d.result === "object") {
    const result = d.result as Record<string, unknown>;
    if (result.base && result.rates) {
      return buildExtracted(String(result.base), normalizeRates(result.rates), extractDate(result));
    }
    if (result.base && result.conversion_rates) {
      return buildExtracted(
        String(result.base),
        normalizeRates(result.conversion_rates),
        extractDate(result)
      );
    }
  }

  // Shape: { data: { base, rates } } or { data: { base, conversion_rates } }
  if (d.data && typeof d.data === "object") {
    const data = d.data as Record<string, unknown>;
    const base = String(data.base ?? d.base ?? "USD");
    if (data.rates) {
      return buildExtracted(base, normalizeRates(data.rates), extractDate(data) ?? extractDate(d));
    }
    if (data.conversion_rates) {
      return buildExtracted(
        base,
        normalizeRates(data.conversion_rates),
        extractDate(data) ?? extractDate(d)
      );
    }
  }

  // Shape: { base_code, conversion_rates }
  if (d.base_code && d.conversion_rates) {
    return buildExtracted(String(d.base_code), normalizeRates(d.conversion_rates), extractDate(d));
  }

  const keys = Object.keys(d).join(", ");
  throw new Error(`Invalid exchange rate provider response (keys: ${keys})`);
}

function getSampleRates(base: string): ExchangeRateResult {
  const baseUpper = base.toUpperCase();
  const usdToBase = SAMPLE_USD_RATES[baseUpper] ?? 1;
  const rates: Record<string, number> = {};

  for (const [code, usdRate] of Object.entries(SAMPLE_USD_RATES)) {
    rates[code] = usdRate / usdToBase;
  }
  rates[baseUpper] = rates[baseUpper] ?? 1;

  return {
    base: baseUpper,
    rates,
    lastUpdated: SAMPLE_RATES_LAST_UPDATED,
    source: FALLBACK_SOURCE,
    isEstimate: true,
  };
}

async function fetchFromRapidApi(base: string): Promise<{ result: ExchangeRateResult | null; reason?: string }> {
  const apiKey = env.EXCHANGE_RATE_API_KEY;
  const host = env.EXCHANGE_RATE_RAPIDAPI_HOST;
  const baseUrl = env.EXCHANGE_RATE_API_BASE_URL;

  if (!apiKey) return { result: null, reason: "API key missing" };
  if (!host) return { result: null, reason: "RapidAPI host missing" };
  if (!baseUrl) return { result: null, reason: "RapidAPI base URL missing" };

  const baseUpper = base.toUpperCase();
  const separator = baseUrl.includes("?") ? "&" : "?";
  const url = `${baseUrl}${separator}base=${encodeURIComponent(baseUpper)}`;

  devLog(`Calling RapidAPI for base ${baseUpper}`);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-host": host,
        "x-rapidapi-key": apiKey,
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    devLog(`RapidAPI status ${response.status} for base ${baseUpper}`);

    const json = await response.json();
    devLog(`RapidAPI response keys: ${Object.keys(json as object).join(", ")}`);

    if (!response.ok) {
      return { result: null, reason: `request failed (HTTP ${response.status})` };
    }

    const extracted = extractRatesFromProviderResponse(json);
    devLog(
      `RapidAPI parsed ${Object.keys(extracted.rates).length} rates for base ${extracted.base}`
    );

    const lastUpdated = extracted.lastUpdated
      ? new Date(extracted.lastUpdated).toISOString()
      : new Date().toISOString();

    return {
      result: {
        base: extracted.base,
        rates: extracted.rates,
        lastUpdated,
        source: RAPIDAPI_SOURCE,
        isEstimate: false,
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    devLog(`RapidAPI error for base ${baseUpper}: ${message}`);
    return { result: null, reason: `request failed (${message})` };
  }
}

async function fetchFromExternalApi(
  base: string
): Promise<{ result: ExchangeRateResult | null; reason?: string }> {
  if (env.EXCHANGE_RATE_PROVIDER !== "rapidapi") {
    return { result: null, reason: `provider not rapidapi (got ${env.EXCHANGE_RATE_PROVIDER})` };
  }
  return fetchFromRapidApi(base);
}

export async function getExchangeRates(base: string = "USD"): Promise<ExchangeRateResult> {
  logProviderConfig();
  const baseUpper = base.toUpperCase();

  const validCache = getValidCache(baseUpper);
  if (validCache) {
    devLog(`Using cached rates for base ${baseUpper}`);
    return validCache;
  }

  const { result: external, reason } = await fetchFromExternalApi(baseUpper);
  if (external) {
    setCache(baseUpper, external);
    devLog(`Using RapidAPI rates for base ${baseUpper}`);
    return external;
  }

  const staleCache = getStaleCache(baseUpper);
  if (staleCache) {
    devLog(`Fallback reason: ${reason ?? "unknown"} — using expired cache for base ${baseUpper}`);
    return staleCache;
  }

  devLog(`Fallback reason: ${reason ?? "unknown"} — using sample rates for base ${baseUpper}`);
  return getSampleRates(baseUpper);
}

export function getCrossRate(
  rates: Record<string, number>,
  fromCurrency: string,
  toCurrency: string
): number {
  const from = fromCurrency.toUpperCase();
  const to = toCurrency.toUpperCase();
  if (from === to) return 1;

  const fromRate = rates[from];
  const toRate = rates[to];
  if (fromRate === undefined || toRate === undefined) {
    throw new Error(`Exchange rate not available for ${from} or ${to}`);
  }

  return toRate / fromRate;
}
