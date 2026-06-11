"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateOvertime } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";

export function OvertimeCalculator() {
  const [hourly, setHourly] = useState("20");
  const [regularHours, setRegularHours] = useState("40");
  const [overtimeHours, setOvertimeHours] = useState("10");
  const [multiplier, setMultiplier] = useState("1.5");
  const [results, setResults] = useState<ReturnType<typeof calculateOvertime> | null>(null);

  function handleCalculate() {
    setResults(
      calculateOvertime(
        parseFloat(hourly) || 0,
        parseFloat(regularHours) || 0,
        parseFloat(overtimeHours) || 0,
        parseFloat(multiplier) || 1.5
      )
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Hourly Rate ($)" type="number" min="0" step="0.01" value={hourly} onChange={(e) => setHourly(e.target.value)} />
        <InputField label="Regular Hours" type="number" min="0" value={regularHours} onChange={(e) => setRegularHours(e.target.value)} />
        <InputField label="Overtime Hours" type="number" min="0" value={overtimeHours} onChange={(e) => setOvertimeHours(e.target.value)} />
        <InputField label="Overtime Multiplier" type="number" min="1" step="0.1" value={multiplier} onChange={(e) => setMultiplier(e.target.value)} hint="1.5 is the standard federal overtime rate" />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Overtime Pay</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Regular Pay", value: formatCurrency(results.regularPay) },
            { label: "Overtime Pay", value: formatCurrency(results.overtimePay) },
            { label: "Total Pay", value: formatCurrency(results.total), highlight: true },
          ]}
        />
      )}
    </div>
  );
}
