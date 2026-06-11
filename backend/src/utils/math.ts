import { roundMoney } from "./money";

export function loanPayment(
  principal: number,
  annualRate: number,
  termMonths: number
): { monthlyPayment: number; totalPayment: number; totalInterest: number } {
  if (principal <= 0 || termMonths <= 0) {
    return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0 };
  }

  const monthlyRate = annualRate / 100 / 12;
  let monthlyPayment: number;

  if (monthlyRate === 0) {
    monthlyPayment = principal / termMonths;
  } else {
    monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
      (Math.pow(1 + monthlyRate, termMonths) - 1);
  }

  const totalPayment = monthlyPayment * termMonths;
  const totalInterest = totalPayment - principal;

  return {
    monthlyPayment: roundMoney(monthlyPayment),
    totalPayment: roundMoney(totalPayment),
    totalInterest: roundMoney(totalInterest),
  };
}

export function sanitizeString(value: string, maxLength = 500): string {
  return value.trim().slice(0, maxLength);
}
