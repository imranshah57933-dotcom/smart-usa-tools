"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { fetchInflationData } from "@/lib/api";
import { formatCurrency, formatPercent } from "@/lib/utils";

export function InflationCalculator() {
  const [amount, setAmount] = useState("100");
  const [fromYear, setFromYear] = useState("2010");
  const [toYear, setToYear] = useState("2024");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    adjusted: number;
    inflation: number;
    isPlaceholder: boolean;
    notice?: string;
  } | null>(null);

  async function handleCalculate() {
    setLoading(true);
    const payload = {
      amount: parseFloat(amount) || 0,
      fromYear: parseInt(fromYear, 10),
      toYear: parseInt(toYear, 10),
    };

    const response = await fetchInflationData(payload);

    if (response.data) {
      setResults({
        adjusted: response.data.adjustedAmount,
        inflation: response.data.inflationPercent,
        isPlaceholder: response.data.isEstimate,
        notice: response.disclaimer,
      });
    } else {
      // Placeholder: rough 2.5% annual inflation demo — NOT CPI data
      const years = Math.abs(payload.toYear - payload.fromYear);
      const cumulative = Math.pow(1.025, years);
      setResults({
        adjusted: payload.amount * cumulative,
        inflation: (cumulative - 1) * 100,
        isPlaceholder: true,
        notice: "PLACEHOLDER using simplified 2.5% annual estimate. Official CPI data requires backend API connection.",
      });
    }
    setLoading(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Amount ($)" type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <InputField label="From Year" type="number" min="1900" max="2100" value={fromYear} onChange={(e) => setFromYear(e.target.value)} />
        <InputField label="To Year" type="number" min="1900" max="2100" value={toYear} onChange={(e) => setToYear(e.target.value)} />
        <Button onClick={handleCalculate} disabled={loading} className="w-full sm:w-auto">
          {loading ? "Calculating..." : "Calculate Inflation"}
        </Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Adjusted Amount", value: formatCurrency(results.adjusted), highlight: true },
            { label: "Cumulative Inflation (est.)", value: formatPercent(results.inflation) },
          ]}
          notice={results.isPlaceholder ? results.notice : undefined}
        />
      )}
    </div>
  );
}
