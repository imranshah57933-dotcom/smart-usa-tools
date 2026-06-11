"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateRentAffordability } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";

export function RentAffordabilityCalculator() {
  const [income, setIncome] = useState("5000");
  const [debt, setDebt] = useState("300");
  const [ratio, setRatio] = useState("30");
  const [results, setResults] = useState<ReturnType<typeof calculateRentAffordability> | null>(null);

  function handleCalculate() {
    setResults(
      calculateRentAffordability(
        parseFloat(income) || 0,
        parseFloat(debt) || 0,
        parseFloat(ratio) || 30
      )
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Monthly Income ($)" type="number" min="0" value={income} onChange={(e) => setIncome(e.target.value)} />
        <InputField label="Monthly Debt Payments ($)" type="number" min="0" value={debt} onChange={(e) => setDebt(e.target.value)} />
        <InputField label="Preferred Rent Ratio (%)" type="number" min="1" max="50" value={ratio} onChange={(e) => setRatio(e.target.value)} hint="30% is a common guideline" />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Rent Budget</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Suggested Rent", value: formatCurrency(results.suggestedRent), highlight: true },
            { label: "Affordable Range", value: `${formatCurrency(results.rangeLow)} – ${formatCurrency(results.rangeHigh)}` },
            { label: "Estimated Monthly Leftover", value: formatCurrency(results.leftover) },
          ]}
        />
      )}
    </div>
  );
}
