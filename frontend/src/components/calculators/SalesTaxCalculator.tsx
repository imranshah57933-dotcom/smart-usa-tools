"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { US_STATES, DEMO_STATE_SALES_TAX } from "@/data/states";
import { calculateSalesTax } from "@/lib/calculators";
import { formatCurrency, formatPercent } from "@/lib/utils";

export function SalesTaxCalculator() {
  const [amount, setAmount] = useState("100");
  const [state, setState] = useState("CA");
  const [localRate, setLocalRate] = useState("0");
  const [results, setResults] = useState<ReturnType<typeof calculateSalesTax> | null>(null);

  const stateOptions = US_STATES.map((s) => ({ value: s.code, label: s.name }));

  function handleCalculate() {
    const stateRate = DEMO_STATE_SALES_TAX[state] ?? 0;
    setResults(
      calculateSalesTax(parseFloat(amount) || 0, stateRate, parseFloat(localRate) || 0)
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Purchase Amount ($)" type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <SelectField label="State" options={stateOptions} value={state} onChange={(e) => setState(e.target.value)} hint="Uses demo average state rates — not official" />
        <InputField label="Local Tax Rate (%) — optional" type="number" min="0" step="0.01" value={localRate} onChange={(e) => setLocalRate(e.target.value)} hint="Add city/county tax if known" />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Sales Tax</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Combined Tax Rate", value: formatPercent(results.combinedRate) },
            { label: "Estimated Sales Tax", value: formatCurrency(results.tax), highlight: true },
            { label: "Estimated Total", value: formatCurrency(results.total) },
          ]}
          notice="Demo state rates only. Local taxes may vary. Verify with official sources."
        />
      )}
    </div>
  );
}
