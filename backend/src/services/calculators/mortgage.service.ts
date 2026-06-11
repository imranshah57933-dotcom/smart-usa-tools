import { roundMoney } from "../../utils/money";
import { loanPayment } from "../../utils/math";
import type { z } from "zod";
import type { mortgageSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof mortgageSchema>;

export function calculateMortgage(input: Input) {
  const loanAmount = roundMoney(Math.max(input.homePrice - input.downPayment, 0));
  const termMonths = input.termYears * 12;
  const { monthlyPayment: principalAndInterest, totalInterest } = loanPayment(
    loanAmount,
    input.annualInterestRate,
    termMonths
  );
  const monthlyPropertyTax = roundMoney(input.annualPropertyTax / 12);
  const monthlyHomeInsurance = roundMoney(input.annualHomeInsurance / 12);
  const monthlyHoa = roundMoney(input.monthlyHoa);
  const estimatedMonthlyTotal = roundMoney(
    principalAndInterest + monthlyPropertyTax + monthlyHomeInsurance + monthlyHoa
  );

  return {
    loanAmount,
    principalAndInterest,
    monthlyPropertyTax,
    monthlyHomeInsurance,
    monthlyHoa,
    estimatedMonthlyTotal,
    totalInterest,
  };
}
