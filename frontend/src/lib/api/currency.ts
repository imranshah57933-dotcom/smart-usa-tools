import type { ApiResponse } from "@/lib/api";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

export interface CurrencyInfo {
  code: string;
  name: string;
  country: string;
  symbol: string;
  flag: string;
}

export interface CurrencyConversionResult {
  amount: number;
  fromCurrency: string;
  toCurrency: string;
  rate: number;
  convertedAmount: number;
  inverseRate: number;
  lastUpdated: string;
  source: string;
  isEstimate: boolean;
}

interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message: string;
  disclaimer?: string;
}

interface ApiErrorResponse {
  success: false;
  message: string;
  errors: string[];
}

async function currencyFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  if (!API_BASE) {
    return {
      data: null,
      error: "API not configured. Set NEXT_PUBLIC_API_URL in .env.local",
    };
  }

  try {
    const response = await fetch(`${API_BASE}/api/v1${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    const json = (await response.json()) as ApiSuccessResponse<T> | ApiErrorResponse;

    if (!response.ok || !json.success) {
      const err = json as ApiErrorResponse;
      return { data: null, error: err.message || `Request failed: ${response.status}` };
    }

    const success = json as ApiSuccessResponse<T>;
    return { data: success.data, error: null, disclaimer: success.disclaimer };
  } catch {
    return {
      data: null,
      error: "Currency conversion is temporarily unavailable. Please try again later.",
    };
  }
}

export function fetchCurrencies() {
  return currencyFetch<{ currencies: CurrencyInfo[] }>("/calculators/currencies");
}

export function convertCurrency(payload: {
  amount: number;
  fromCurrency: string;
  toCurrency: string;
}) {
  return currencyFetch<CurrencyConversionResult>("/calculators/currency-converter", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
