"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateLoanPayment } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";

export function LoanPaymentCalculator() {
  const [amount, setAmount] = useState("20000");
  const [rate, setRate] = useState("6");
  const [term, setTerm] = useState("60");
  const [results, setResults] = useState<ReturnType<typeof calculateLoanPayment> | null>(null);

  function handleCalculate() {
    setResults(
      calculateLoanPayment(parseFloat(amount) || 0, parseFloat(rate) || 0, parseInt(term, 10) || 0)
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Loan Amount ($)" type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <InputField label="Annual Interest Rate (%)" type="number" min="0" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} />
        <InputField label="Loan Term (months)" type="number" min="1" value={term} onChange={(e) => setTerm(e.target.value)} />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Payment</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Monthly Payment", value: formatCurrency(results.monthlyPayment), highlight: true },
            { label: "Total Interest", value: formatCurrency(results.totalInterest) },
            { label: "Total Cost", value: formatCurrency(results.totalCost) },
          ]}
        />
      )}
    </div>
  );
}
