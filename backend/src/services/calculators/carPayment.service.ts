import { roundMoney } from "../../utils/money";
import { loanPayment } from "../../utils/math";
import type { z } from "zod";
import type { carPaymentSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof carPaymentSchema>;

export function calculateCarPayment(input: Input) {
  const taxableAmount = Math.max(input.carPrice - input.tradeInValue, 0);
  const taxAmount = roundMoney(taxableAmount * (input.salesTaxPercent / 100));
  const loanAmount = roundMoney(
    Math.max(input.carPrice + taxAmount - input.downPayment - input.tradeInValue, 0)
  );
  const { monthlyPayment, totalPayment, totalInterest } = loanPayment(
    loanAmount,
    input.annualInterestRate,
    input.termMonths
  );

  return { taxAmount, loanAmount, monthlyPayment, totalPayment, totalInterest };
}
