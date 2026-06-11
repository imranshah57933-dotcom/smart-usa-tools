import { loanPayment } from "../../utils/math";
import type { z } from "zod";
import type { loanPaymentSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof loanPaymentSchema>;

export function calculateLoanPayment(input: Input) {
  const result = loanPayment(input.loanAmount, input.annualInterestRate, input.termMonths);
  return {
    monthlyPayment: result.monthlyPayment,
    totalPayment: result.totalPayment,
    totalInterest: result.totalInterest,
  };
}
