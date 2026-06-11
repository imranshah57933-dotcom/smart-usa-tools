"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateBudget } from "@/lib/calculators";
import { formatCurrency, formatPercent } from "@/lib/utils";

export function BudgetPlanner() {
  const [income, setIncome] = useState("5000");
  const [rent, setRent] = useState("1500");
  const [utilities, setUtilities] = useState("200");
  const [food, setFood] = useState("500");
  const [transport, setTransport] = useState("300");
  const [debt, setDebt] = useState("250");
  const [savings, setSavings] = useState("500");
  const [other, setOther] = useState("200");
  const [results, setResults] = useState<ReturnType<typeof calculateBudget> | null>(null);

  function handleCalculate() {
    setResults(
      calculateBudget(parseFloat(income) || 0, {
        rent: parseFloat(rent) || 0,
        utilities: parseFloat(utilities) || 0,
        food: parseFloat(food) || 0,
        transport: parseFloat(transport) || 0,
        debt: parseFloat(debt) || 0,
        savings: parseFloat(savings) || 0,
        other: parseFloat(other) || 0,
      })
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Monthly Income ($)" type="number" min="0" value={income} onChange={(e) => setIncome(e.target.value)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField label="Rent ($)" type="number" min="0" value={rent} onChange={(e) => setRent(e.target.value)} />
          <InputField label="Utilities ($)" type="number" min="0" value={utilities} onChange={(e) => setUtilities(e.target.value)} />
          <InputField label="Food ($)" type="number" min="0" value={food} onChange={(e) => setFood(e.target.value)} />
          <InputField label="Transport ($)" type="number" min="0" value={transport} onChange={(e) => setTransport(e.target.value)} />
          <InputField label="Debt Payments ($)" type="number" min="0" value={debt} onChange={(e) => setDebt(e.target.value)} />
          <InputField label="Savings ($)" type="number" min="0" value={savings} onChange={(e) => setSavings(e.target.value)} />
        </div>
        <InputField label="Other Expenses ($)" type="number" min="0" value={other} onChange={(e) => setOther(e.target.value)} />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Budget</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Total Expenses", value: formatCurrency(results.totalExpenses) },
            { label: "Remaining Balance", value: formatCurrency(results.remaining), highlight: true },
            { label: "Savings Rate", value: formatPercent(results.savingsRate) },
          ]}
          notice={results.remaining < 0 ? "Your expenses exceed your income. Consider adjusting your budget." : undefined}
        />
      )}
    </div>
  );
}
