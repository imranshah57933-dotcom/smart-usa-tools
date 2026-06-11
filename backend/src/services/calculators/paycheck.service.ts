import { roundMoney } from "../../utils/money";
import { getStateIncomeTaxRate } from "../../data/sampleStateIncomeTax";
import type { z } from "zod";
import type { paycheckSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof paycheckSchema>;

const FEDERAL_DEMO_RATE = 0.12;
const SS_RATE = 0.062;
const MEDICARE_RATE = 0.0145;

export function calculatePaycheck(input: Input) {
  const taxableIncomeEstimate = roundMoney(
    Math.max(input.grossPay - input.preTaxDeductions, 0)
  );
  const federalTaxEstimate = roundMoney(taxableIncomeEstimate * FEDERAL_DEMO_RATE);
  const socialSecurityEstimate = roundMoney(taxableIncomeEstimate * SS_RATE);
  const medicareEstimate = roundMoney(taxableIncomeEstimate * MEDICARE_RATE);
  const stateRate = getStateIncomeTaxRate(input.state);
  const stateTaxEstimate = roundMoney(taxableIncomeEstimate * stateRate);
  const estimatedNetPay = roundMoney(
    Math.max(
      taxableIncomeEstimate -
        federalTaxEstimate -
        socialSecurityEstimate -
        medicareEstimate -
        stateTaxEstimate -
        input.postTaxDeductions,
      0
    )
  );

  return {
    grossPay: input.grossPay,
    preTaxDeductions: input.preTaxDeductions,
    taxableIncomeEstimate,
    federalTaxEstimate,
    socialSecurityEstimate,
    medicareEstimate,
    stateTaxEstimate,
    postTaxDeductions: input.postTaxDeductions,
    estimatedNetPay,
    isEstimate: true as const,
  };
}
