"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateCreditCardPayoff } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";

export function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState("5000");
  const [apr, setApr] = useState("22");
  const [payment, setPayment] = useState("200");
  const [results, setResults] = useState<ReturnType<typeof calculateCreditCardPayoff> | null>(null);

  function handleCalculate() {
    setResults(
      calculateCreditCardPayoff(
        parseFloat(balance) || 0,
        parseFloat(apr) || 0,
        parseFloat(payment) || 0
      )
    );
  }

  const formatMonths = (m: number) => {
    if (!Number.isFinite(m)) return "N/A";
    const years = Math.floor(m / 12);
    const months = m % 12;
    if (years === 0) return `${months} months`;
    return `${years} yr ${months} mo`;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Current Balance ($)" type="number" min="0" value={balance} onChange={(e) => setBalance(e.target.value)} />
        <InputField label="APR (%)" type="number" min="0" step="0.01" value={apr} onChange={(e) => setApr(e.target.value)} />
        <InputField label="Monthly Payment ($)" type="number" min="0" value={payment} onChange={(e) => setPayment(e.target.value)} />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Payoff</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Estimated Payoff Time", value: formatMonths(results.months), highlight: true },
            { label: "Estimated Total Interest", value: Number.isFinite(results.totalInterest) ? formatCurrency(results.totalInterest) : "N/A" },
          ]}
          notice={results.warning || undefined}
        />
      )}
    </div>
  );
}
