import { roundMoney } from "../../utils/money";
import type { z } from "zod";
import type { creditCardPayoffSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof creditCardPayoffSchema>;

export function calculateCreditCardPayoff(input: Input) {
  const monthlyRate = input.apr / 100 / 12;
  const minInterest = input.balance * monthlyRate;

  if (input.monthlyPayment <= minInterest) {
    return {
      monthsToPayoff: null,
      yearsToPayoff: null,
      totalInterest: null,
      totalPaid: null,
      warning:
        "Monthly payment is too low to cover interest. Increase your payment to pay off the balance.",
    };
  }

  let remaining = input.balance;
  let months = 0;
  let totalInterest = 0;
  const maxMonths = 600;

  while (remaining > 0.01 && months < maxMonths) {
    const interest = remaining * monthlyRate;
    totalInterest += interest;
    remaining = remaining + interest - input.monthlyPayment;
    months++;
  }

  if (months >= maxMonths) {
    return {
      monthsToPayoff: null,
      yearsToPayoff: null,
      totalInterest: null,
      totalPaid: null,
      warning: "Payoff would take more than 50 years at this payment amount.",
    };
  }

  const totalPaid = roundMoney(input.balance + totalInterest);

  return {
    monthsToPayoff: months,
    yearsToPayoff: roundMoney(months / 12),
    totalInterest: roundMoney(totalInterest),
    totalPaid,
    warning: null,
  };
}
