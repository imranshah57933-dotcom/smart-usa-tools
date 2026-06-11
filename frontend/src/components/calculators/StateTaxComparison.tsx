"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { US_STATES, FILING_STATUSES } from "@/data/states";
import { fetchStateTaxComparison } from "@/lib/api";
import { formatCurrency, formatPercent } from "@/lib/utils";

export function StateTaxComparison() {
  const [stateA, setStateA] = useState("TX");
  const [stateB, setStateB] = useState("CA");
  const [income, setIncome] = useState("80000");
  const [filingStatus, setFilingStatus] = useState("single");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    stateALabel: string;
    stateBLabel: string;
    taxA: number;
    taxB: number;
    rateA: number;
    rateB: number;
    isPlaceholder: boolean;
    notice?: string;
  } | null>(null);

  const stateOptions = US_STATES.map((s) => ({ value: s.code, label: s.name }));
  const filingOptions = FILING_STATUSES.map((s) => ({ value: s.value, label: s.label }));

  async function handleCompare() {
    setLoading(true);
    const inc = parseFloat(income) || 0;
    const response = await fetchStateTaxComparison({ stateA, stateB, income: inc, filingStatus });

    const labelA = US_STATES.find((s) => s.code === stateA)?.name || stateA;
    const labelB = US_STATES.find((s) => s.code === stateB)?.name || stateB;

    if (response.data) {
      setResults({
        stateALabel: labelA,
        stateBLabel: labelB,
        taxA: response.data.stateA.estimatedStateTax,
        taxB: response.data.stateB.estimatedStateTax,
        rateA: inc > 0 ? (response.data.stateA.estimatedStateTax / inc) * 100 : 0,
        rateB: inc > 0 ? (response.data.stateB.estimatedStateTax / inc) * 100 : 0,
        isPlaceholder: response.data.isEstimate,
        notice: response.disclaimer,
      });
    } else {
      // Placeholder demo rates — NOT official
      const demoRates: Record<string, number> = {
        TX: 0, FL: 0, WA: 0, NV: 0, CA: 0.09, NY: 0.065, IL: 0.0495,
      };
      const rateA = demoRates[stateA] ?? 0.05;
      const rateB = demoRates[stateB] ?? 0.05;
      setResults({
        stateALabel: labelA,
        stateBLabel: labelB,
        taxA: inc * rateA,
        taxB: inc * rateB,
        rateA: rateA * 100,
        rateB: rateB * 100,
        isPlaceholder: true,
        notice: "PLACEHOLDER comparison using simplified demo rates. Backend tax engine required for accurate results.",
      });
    }
    setLoading(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <SelectField label="State A" options={stateOptions} value={stateA} onChange={(e) => setStateA(e.target.value)} />
        <SelectField label="State B" options={stateOptions} value={stateB} onChange={(e) => setStateB(e.target.value)} />
        <InputField label="Annual Income ($)" type="number" min="0" value={income} onChange={(e) => setIncome(e.target.value)} />
        <SelectField label="Filing Status" options={filingOptions} value={filingStatus} onChange={(e) => setFilingStatus(e.target.value)} />
        <Button onClick={handleCompare} disabled={loading} className="w-full sm:w-auto">
          {loading ? "Comparing..." : "Compare States"}
        </Button>
      </div>
      {results && (
        <ResultCard
          title="State Tax Comparison"
          items={[
            { label: `${results.stateALabel} Est. Tax`, value: formatCurrency(results.taxA) },
            { label: `${results.stateALabel} Effective Rate`, value: formatPercent(results.rateA) },
            { label: `${results.stateBLabel} Est. Tax`, value: formatCurrency(results.taxB), highlight: true },
            { label: `${results.stateBLabel} Effective Rate`, value: formatPercent(results.rateB) },
            {
              label: "Difference",
              value: formatCurrency(Math.abs(results.taxA - results.taxB)),
            },
          ]}
          notice={results.isPlaceholder ? results.notice : undefined}
        />
      )}
    </div>
  );
}
