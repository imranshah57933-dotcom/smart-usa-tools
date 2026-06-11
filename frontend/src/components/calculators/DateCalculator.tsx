"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { calculateDateDifference } from "@/lib/calculators";
import { formatNumber } from "@/lib/utils";

export function DateCalculator() {
  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-06-11");
  const [results, setResults] = useState<ReturnType<typeof calculateDateDifference> | null>(null);

  function handleCalculate() {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return;
    setResults(calculateDateDifference(start, end));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Start Date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        <InputField label="End Date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        <Button onClick={handleCalculate} className="w-full sm:w-auto">Calculate Difference</Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Days Between", value: `${results.days} days`, highlight: true },
            { label: "Weeks Between", value: `${formatNumber(results.weeks, 1)} weeks` },
            { label: "Months (estimate)", value: `${formatNumber(results.months, 1)} months` },
          ]}
        />
      )}
    </div>
  );
}
