"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateCarPayment } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";

export function CarPaymentCalculator() {
  const [carPrice, setCarPrice] = useState("30000");
  const [downPayment, setDownPayment] = useState("3000");
  const [tradeIn, setTradeIn] = useState("5000");
  const [rate, setRate] = useState("5.9");
  const [term, setTerm] = useState("60");
  const [salesTax, setSalesTax] = useState("7");
  const [results, setResults] = useState<ReturnType<typeof calculateCarPayment> | null>(null);

  function handleCalculate() {
    setResults(
      calculateCarPayment(
        parseFloat(carPrice) || 0,
        parseFloat(downPayment) || 0,
        parseFloat(tradeIn) || 0,
        parseFloat(rate) || 0,
        parseInt(term, 10) || 0,
        parseFloat(salesTax) || 0
      )
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Car Price ($)" type="number" min="0" value={carPrice} onChange={(e) => setCarPrice(e.target.value)} />
        <InputField label="Down Payment ($)" type="number" min="0" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} />
        <InputField label="Trade-in Value ($)" type="number" min="0" value={tradeIn} onChange={(e) => setTradeIn(e.target.value)} />
        <InputField label="Interest Rate (% APR)" type="number" min="0" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} />
        <InputField label="Loan Term (months)" type="number" min="1" value={term} onChange={(e) => setTerm(e.target.value)} />
        <InputField label="Sales Tax Estimate (%)" type="number" min="0" step="0.01" value={salesTax} onChange={(e) => setSalesTax(e.target.value)} hint="Varies by state and locality" />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Payment</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Estimated Monthly Payment", value: formatCurrency(results.monthlyPayment), highlight: true },
            { label: "Loan Amount", value: formatCurrency(results.loanAmount) },
            { label: "Sales Tax", value: formatCurrency(results.salesTax) },
            { label: "Total Interest", value: formatCurrency(results.totalInterest) },
          ]}
        />
      )}
    </div>
  );
}
