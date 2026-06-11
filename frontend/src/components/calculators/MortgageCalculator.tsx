"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateMortgage } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";

export function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState("350000");
  const [downPayment, setDownPayment] = useState("70000");
  const [rate, setRate] = useState("6.5");
  const [term, setTerm] = useState("30");
  const [propertyTax, setPropertyTax] = useState("4200");
  const [insurance, setInsurance] = useState("1200");
  const [hoa, setHoa] = useState("0");
  const [results, setResults] = useState<ReturnType<typeof calculateMortgage> | null>(null);

  function handleCalculate() {
    setResults(
      calculateMortgage(
        parseFloat(homePrice) || 0,
        parseFloat(downPayment) || 0,
        parseFloat(rate) || 0,
        parseInt(term, 10) || 30,
        parseFloat(propertyTax) || 0,
        parseFloat(insurance) || 0,
        parseFloat(hoa) || 0
      )
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Home Price ($)" type="number" min="0" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} />
        <InputField label="Down Payment ($)" type="number" min="0" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} />
        <InputField label="Interest Rate (%)" type="number" min="0" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} />
        <InputField label="Loan Term (years)" type="number" min="1" value={term} onChange={(e) => setTerm(e.target.value)} />
        <InputField label="Annual Property Tax ($)" type="number" min="0" value={propertyTax} onChange={(e) => setPropertyTax(e.target.value)} />
        <InputField label="Annual Home Insurance ($)" type="number" min="0" value={insurance} onChange={(e) => setInsurance(e.target.value)} />
        <InputField label="Monthly HOA ($)" type="number" min="0" value={hoa} onChange={(e) => setHoa(e.target.value)} />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Mortgage</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Principal & Interest", value: formatCurrency(results.principalAndInterest) },
            { label: "Estimated Monthly Total", value: formatCurrency(results.monthlyTotal), highlight: true },
            { label: "Loan Amount", value: formatCurrency(results.loanAmount) },
          ]}
        />
      )}
    </div>
  );
}
