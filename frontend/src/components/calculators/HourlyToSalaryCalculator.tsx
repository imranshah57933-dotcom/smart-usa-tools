"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateHourlyToSalary } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";

export function HourlyToSalaryCalculator() {
  const [hourly, setHourly] = useState("25");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");
  const [results, setResults] = useState<ReturnType<typeof calculateHourlyToSalary> | null>(null);

  function handleCalculate() {
    setResults(
      calculateHourlyToSalary(
        parseFloat(hourly) || 0,
        parseFloat(hoursPerWeek) || 0,
        parseFloat(weeksPerYear) || 52
      )
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Hourly Rate ($)" type="number" min="0" step="0.01" value={hourly} onChange={(e) => setHourly(e.target.value)} />
        <InputField label="Hours per Week" type="number" min="0" step="1" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} />
        <InputField label="Weeks per Year" type="number" min="1" step="1" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} hint="Typically 52, or 50 to account for time off" />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Salary</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Weekly Pay", value: formatCurrency(results.weekly) },
            { label: "Monthly Estimate", value: formatCurrency(results.monthly) },
            { label: "Annual Salary", value: formatCurrency(results.annual), highlight: true },
          ]}
        />
      )}
    </div>
  );
}
