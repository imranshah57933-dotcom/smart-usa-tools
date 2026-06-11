"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeftRight, Copy, Check, Loader2, AlertCircle } from "lucide-react";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { SearchableCurrencySelect } from "./SearchableCurrencySelect";
import {
  FALLBACK_CURRENCIES,
  POPULAR_CONVERSIONS,
  formatCurrencyAmount,
  formatRate,
  type CurrencyInfo,
} from "@/data/currencies";
import { fetchCurrencies, convertCurrency, type CurrencyConversionResult } from "@/lib/api/currency";

export function CurrencyConverterClient() {
  const searchParams = useSearchParams();
  const [amount, setAmount] = useState(searchParams.get("amount") || "100");
  const [fromCurrency, setFromCurrency] = useState(searchParams.get("from") || "USD");
  const [toCurrency, setToCurrency] = useState(searchParams.get("to") || "EUR");
  const [currencies, setCurrencies] = useState<CurrencyInfo[]>(FALLBACK_CURRENCIES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CurrencyConversionResult | null>(null);
  const [disclaimer, setDisclaimer] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchCurrencies().then((res) => {
      if (res.data?.currencies?.length) {
        setCurrencies(res.data.currencies);
      }
    });
  }, []);

  const handleConvert = useCallback(async () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      setError("Please enter a valid amount greater than 0.");
      return;
    }

    setLoading(true);
    setError(null);

    const response = await convertCurrency({
      amount: numAmount,
      fromCurrency,
      toCurrency,
    });

    if (response.data) {
      setResult(response.data);
      setDisclaimer(response.disclaimer || null);
    } else {
      setResult(null);
      setError(response.error || "Currency conversion is temporarily unavailable. Please try again later.");
    }

    setLoading(false);
  }, [amount, fromCurrency, toCurrency]);

  useEffect(() => {
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    if (from || to) {
      handleConvert();
    }
    // Only auto-convert when landing via query params
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSwap() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult(null);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleConvert();
  }

  async function handleCopy() {
    if (!result) return;
    const text = `${formatCurrencyAmount(result.amount, result.fromCurrency)} = ${formatCurrencyAmount(result.convertedAmount, result.toCurrency)}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function formatLastUpdated(iso: string) {
    try {
      return new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  }

  return (
    <div className="space-y-10">
      <div className="card p-6 sm:p-8">
        <div className="space-y-5" onKeyDown={handleKeyDown}>
          <InputField
            label="Amount"
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
            <SearchableCurrencySelect
              label="From"
              value={fromCurrency}
              currencies={currencies}
              onChange={setFromCurrency}
            />
            <button
              type="button"
              onClick={handleSwap}
              className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-border bg-brand-50 text-brand-600 transition-colors hover:bg-brand-100 sm:mb-0.5"
              aria-label="Swap currencies"
            >
              <ArrowLeftRight className="h-5 w-5" />
            </button>
            <SearchableCurrencySelect
              label="To"
              value={toCurrency}
              currencies={currencies}
              onChange={setToCurrency}
            />
          </div>

          <Button onClick={handleConvert} disabled={loading} className="w-full sm:w-auto">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Converting...
              </>
            ) : (
              "Convert Currency"
            )}
          </Button>
        </div>

        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {result && !error && (
          <div className="mt-8 rounded-xl border border-brand-200 bg-brand-50/50 p-6">
            <p className="text-sm font-medium text-text-muted">Converted Amount</p>
            <p className="mt-2 text-3xl font-bold text-brand-700 sm:text-4xl">
              {formatCurrencyAmount(result.convertedAmount, result.toCurrency)}
            </p>
            <p className="mt-2 text-sm text-text-muted">
              {formatCurrencyAmount(result.amount, result.fromCurrency)} ={" "}
              {formatCurrencyAmount(result.convertedAmount, result.toCurrency)}
            </p>

            <div className="mt-5 space-y-2 rounded-lg bg-white/80 p-4 text-sm">
              <p className="text-text-muted">
                1 {result.fromCurrency} = {formatRate(result.rate)} {result.toCurrency}
              </p>
              <p className="text-text-muted">
                1 {result.toCurrency} = {formatRate(result.inverseRate)} {result.fromCurrency}
              </p>
              <p className="text-xs text-text-muted">
                Last updated: {formatLastUpdated(result.lastUpdated)} · Source: {result.source}
                {result.isEstimate && " (estimate)"}
              </p>
            </div>

            <Button variant="outline" size="sm" onClick={handleCopy} className="mt-4">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy Result"}
            </Button>

            {disclaimer && (
              <p className="mt-4 text-xs leading-relaxed text-amber-800">{disclaimer}</p>
            )}
          </div>
        )}
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-text">Popular Conversions</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_CONVERSIONS.map((pair) => (
            <Link
              key={pair.label}
              href={`/tools/currency-converter?from=${pair.from}&to=${pair.to}&amount=100`}
              className="card px-4 py-3 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {pair.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
