/**
 * Backend API client for Smart USA Tools.
 * Set NEXT_PUBLIC_API_URL in .env.local (e.g. http://localhost:8787)
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message: string;
  disclaimer?: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors: string[];
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  disclaimer?: string;
}

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  if (!API_BASE) {
    return {
      data: null,
      error: "API not configured. Set NEXT_PUBLIC_API_URL when backend is ready.",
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
      return {
        data: null,
        error: err.message || `Request failed: ${response.status}`,
      };
    }

    const success = json as ApiSuccessResponse<T>;
    return {
      data: success.data,
      error: null,
      disclaimer: success.disclaimer,
    };
  } catch {
    return { data: null, error: "Network error. Please try again later." };
  }
}

// --- Paycheck ---

export interface PaycheckEstimateRequest {
  grossPay: number;
  payFrequency: string;
  filingStatus: string;
  state: string;
  preTaxDeductions: number;
  postTaxDeductions: number;
}

export interface PaycheckEstimateResponse {
  grossPay: number;
  preTaxDeductions: number;
  taxableIncomeEstimate: number;
  federalTaxEstimate: number;
  socialSecurityEstimate: number;
  medicareEstimate: number;
  stateTaxEstimate: number;
  postTaxDeductions: number;
  estimatedNetPay: number;
  isEstimate: boolean;
}

export function fetchPaycheckEstimate(payload: PaycheckEstimateRequest) {
  return apiFetch<PaycheckEstimateResponse>("/calculators/paycheck", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// --- State Tax Comparison ---

export interface StateTaxComparisonRequest {
  stateA: string;
  stateB: string;
  income: number;
  filingStatus: string;
}

export interface StateTaxComparisonResponse {
  stateA: { state: string; estimatedStateTax: number; estimatedAfterStateTaxIncome: number };
  stateB: { state: string; estimatedStateTax: number; estimatedAfterStateTaxIncome: number };
  difference: number;
  isEstimate: boolean;
}

export function fetchStateTaxComparison(payload: StateTaxComparisonRequest) {
  return apiFetch<StateTaxComparisonResponse>("/calculators/state-tax-comparison", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// --- Inflation ---

export interface InflationRequest {
  amount: number;
  fromYear: number;
  toYear: number;
}

export interface InflationResponse {
  originalAmount: number;
  adjustedAmount: number;
  fromYear: number;
  toYear: number;
  inflationPercent: number;
  isEstimate: boolean;
}

export function fetchInflationData(payload: InflationRequest) {
  return apiFetch<InflationResponse>("/calculators/inflation", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// --- Contact ---

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function submitContactForm(payload: ContactFormPayload) {
  return apiFetch<{ received: boolean }>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// --- Generic calculator helper ---

export function postCalculator<TInput, TOutput>(path: string, payload: TInput) {
  return apiFetch<TOutput>(`/calculators/${path}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// --- Generators ---

export function postGenerator<TInput, TOutput>(path: string, payload: TInput) {
  return apiFetch<TOutput>(`/generators/${path}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// --- Content ---

export function fetchToolsList() {
  return apiFetch<{ tools: unknown[] }>("/content/tools");
}

export function fetchToolBySlug(slug: string) {
  return apiFetch<{ tool: unknown; relatedTools: unknown[] }>(`/content/tools/${slug}`);
}
