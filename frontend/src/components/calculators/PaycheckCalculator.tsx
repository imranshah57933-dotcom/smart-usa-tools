"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { ResultCard } from "@/components/ui/ResultCard";
import { Button } from "@/components/ui/Button";
import { US_STATES, FILING_STATUSES, PAY_FREQUENCIES } from "@/data/states";
import { fetchPaycheckEstimate } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

export function PaycheckCalculator() {
  const [grossPay, setGrossPay] = useState("5000");
  const [payFrequency, setPayFrequency] = useState("monthly");
  const [filingStatus, setFilingStatus] = useState("single");
  const [state, setState] = useState("CA");
  const [preTax, setPreTax] = useState("200");
  const [postTax, setPostTax] = useState("50");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [disclaimer, setDisclaimer] = useState<string | undefined>();
  const [results, setResults] = useState<{
    netPay: number;
    federal: number;
    stateTax: number;
    fica: number;
    isPlaceholder: boolean;
  } | null>(null);

  const stateOptions = US_STATES.map((s) => ({ value: s.code, label: s.name }));
  const filingOptions = FILING_STATUSES.map((s) => ({ value: s.value, label: s.label }));
  const frequencyOptions = PAY_FREQUENCIES.map((f) => ({ value: f.value, label: f.label }));

  async function handleCalculate() {
    setLoading(true);
    setApiError(null);

    const payload = {
      grossPay: parseFloat(grossPay) || 0,
      payFrequency,
      filingStatus,
      state,
      preTaxDeductions: parseFloat(preTax) || 0,
      postTaxDeductions: parseFloat(postTax) || 0,
    };

    const response = await fetchPaycheckEstimate(payload);

    if (response.data) {
      setDisclaimer(response.disclaimer);
      setResults({
        netPay: response.data.estimatedNetPay,
        federal: response.data.federalTaxEstimate,
        stateTax: response.data.stateTaxEstimate,
        fica: response.data.socialSecurityEstimate + response.data.medicareEstimate,
        isPlaceholder: response.data.isEstimate,
      });
    } else {
      setDisclaimer(undefined);
      // Demo placeholder — NOT accurate tax calculation
      const gross = payload.grossPay;
      const taxable = Math.max(gross - payload.preTaxDeductions, 0);
      const federal = taxable * 0.12;
      const stateTax = taxable * 0.05;
      const fica = taxable * 0.0765;
      const netPay = Math.max(taxable - federal - stateTax - fica - payload.postTaxDeductions, 0);

      setApiError(response.error);
      setResults({
        netPay,
        federal,
        stateTax,
        fica,
        isPlaceholder: true,
      });
    }

    setLoading(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Gross Pay ($)" type="number" min="0" value={grossPay} onChange={(e) => setGrossPay(e.target.value)} />
        <SelectField label="Pay Frequency" options={frequencyOptions} value={payFrequency} onChange={(e) => setPayFrequency(e.target.value)} />
        <SelectField label="Filing Status" options={filingOptions} value={filingStatus} onChange={(e) => setFilingStatus(e.target.value)} />
        <SelectField label="State" options={stateOptions} value={state} onChange={(e) => setState(e.target.value)} />
        <InputField label="Pre-tax Deductions ($)" type="number" min="0" value={preTax} onChange={(e) => setPreTax(e.target.value)} />
        <InputField label="Post-tax Deductions ($)" type="number" min="0" value={postTax} onChange={(e) => setPostTax(e.target.value)} />
        <Button onClick={handleCalculate} disabled={loading} className="w-full sm:w-auto">
          {loading ? "Calculating..." : "Calculate Paycheck"}
        </Button>
      </div>
      {results && (
        <ResultCard
          items={[
            { label: "Estimated Net Pay", value: formatCurrency(results.netPay), highlight: true },
            { label: "Est. Federal Tax", value: formatCurrency(results.federal) },
            { label: "Est. State Tax", value: formatCurrency(results.stateTax) },
            { label: "Est. FICA", value: formatCurrency(results.fica) },
          ]}
          notice={
            disclaimer ||
            (results.isPlaceholder
              ? "ESTIMATE ONLY — not official payroll/tax advice. " + (apiError || "")
              : undefined)
          }
        />
      )}
    </div>
  );
}
