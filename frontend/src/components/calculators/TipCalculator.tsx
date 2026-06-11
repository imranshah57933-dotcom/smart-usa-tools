"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateTip } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";

export function TipCalculator() {
  const [bill, setBill] = useState("50");
  const [tipPercent, setTipPercent] = useState("18");
  const [people, setPeople] = useState("1");
  const [results, setResults] = useState<ReturnType<typeof calculateTip> | null>(null);

  function handleCalculate() {
    const b = parseFloat(bill) || 0;
    const t = parseFloat(tipPercent) || 0;
    const p = parseInt(people, 10) || 1;
    setResults(calculateTip(b, t, p));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Bill Amount ($)" type="number" min="0" step="0.01" value={bill} onChange={(e) => setBill(e.target.value)} />
        <InputField label="Tip Percentage (%)" type="number" min="0" step="1" value={tipPercent} onChange={(e) => setTipPercent(e.target.value)} />
        <InputField label="Number of People" type="number" min="1" step="1" value={people} onChange={(e) => setPeople(e.target.value)} />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Tip</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Tip Amount", value: formatCurrency(results.tip) },
            { label: "Total Amount", value: formatCurrency(results.total), highlight: true },
            { label: "Per Person", value: formatCurrency(results.perPerson) },
          ]}
        />
      )}
    </div>
  );
}
