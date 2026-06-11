export function calculateTip(bill: number, tipPercent: number, people: number) {
  const tip = bill * (tipPercent / 100);
  const total = bill + tip;
  const perPerson = people > 0 ? total / people : total;
  return { tip, total, perPerson };
}

export function calculateHourlyToSalary(hourly: number, hoursPerWeek: number, weeksPerYear: number) {
  const weekly = hourly * hoursPerWeek;
  const annual = weekly * weeksPerYear;
  const monthly = annual / 12;
  return { weekly, monthly, annual };
}

export function calculateLoanPayment(principal: number, annualRate: number, termMonths: number) {
  if (principal <= 0 || termMonths <= 0) {
    return { monthlyPayment: 0, totalInterest: 0, totalCost: 0 };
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
  const totalCost = monthlyPayment * termMonths;
  const totalInterest = totalCost - principal;
  return { monthlyPayment, totalInterest, totalCost };
}

export function calculateCarPayment(
  carPrice: number,
  downPayment: number,
  tradeIn: number,
  annualRate: number,
  termMonths: number,
  salesTaxPercent: number
) {
  const taxableAmount = Math.max(carPrice - tradeIn, 0);
  const salesTax = taxableAmount * (salesTaxPercent / 100);
  const loanAmount = Math.max(carPrice + salesTax - downPayment - tradeIn, 0);
  const { monthlyPayment, totalInterest, totalCost } = calculateLoanPayment(
    loanAmount,
    annualRate,
    termMonths
  );
  return { monthlyPayment, loanAmount, totalInterest, totalCost, salesTax };
}

export function calculateCreditCardPayoff(balance: number, apr: number, monthlyPayment: number) {
  if (balance <= 0) {
    return { months: 0, totalInterest: 0, warning: null };
  }
  const monthlyRate = apr / 100 / 12;
  const minPayment = balance * monthlyRate;
  if (monthlyPayment <= minPayment) {
    return {
      months: Infinity,
      totalInterest: Infinity,
      warning:
        "Monthly payment is too low to cover interest. Increase your payment to pay off the balance.",
    };
  }
  let remaining = balance;
  let months = 0;
  let totalInterest = 0;
  const maxMonths = 600;
  while (remaining > 0.01 && months < maxMonths) {
    const interest = remaining * monthlyRate;
    totalInterest += interest;
    remaining = remaining + interest - monthlyPayment;
    months++;
  }
  return {
    months: months >= maxMonths ? Infinity : months,
    totalInterest: months >= maxMonths ? Infinity : totalInterest,
    warning: months >= maxMonths ? "Payoff would take more than 50 years at this rate." : null,
  };
}

export function calculateRentAffordability(
  income: number,
  debt: number,
  rentRatio: number
) {
  const maxRent = Math.max(income * (rentRatio / 100) - debt * 0.1, 0);
  const low = maxRent * 0.85;
  const high = maxRent * 1.1;
  const leftover = income - debt - maxRent;
  return { suggestedRent: maxRent, rangeLow: low, rangeHigh: high, leftover };
}

export function calculateDateDifference(start: Date, end: Date) {
  const msPerDay = 1000 * 60 * 60 * 24;
  const diffMs = Math.abs(end.getTime() - start.getTime());
  const days = Math.floor(diffMs / msPerDay);
  const weeks = days / 7;
  const months = days / 30.44;
  return { days, weeks, months };
}

export function calculateBudget(
  income: number,
  expenses: {
    rent: number;
    utilities: number;
    food: number;
    transport: number;
    debt: number;
    savings: number;
    other: number;
  }
) {
  const totalExpenses = Object.values(expenses).reduce((a, b) => a + b, 0);
  const remaining = income - totalExpenses;
  const savingsRate = income > 0 ? (expenses.savings / income) * 100 : 0;
  return { totalExpenses, remaining, savingsRate };
}

export function calculateMortgage(
  homePrice: number,
  downPayment: number,
  annualRate: number,
  termYears: number,
  propertyTax: number,
  insurance: number,
  hoa: number
) {
  const loanAmount = Math.max(homePrice - downPayment, 0);
  const { monthlyPayment: pi } = calculateLoanPayment(loanAmount, annualRate, termYears * 12);
  const monthlyTax = propertyTax / 12;
  const monthlyInsurance = insurance / 12;
  const monthlyTotal = pi + monthlyTax + monthlyInsurance + hoa;
  return { principalAndInterest: pi, monthlyTotal, loanAmount };
}

export function calculateOvertime(
  hourlyRate: number,
  regularHours: number,
  overtimeHours: number,
  overtimeMultiplier: number
) {
  const regularPay = hourlyRate * regularHours;
  const overtimePay = hourlyRate * overtimeMultiplier * overtimeHours;
  const total = regularPay + overtimePay;
  return { regularPay, overtimePay, total };
}

export function calculateSalesTax(amount: number, stateRate: number, localRate: number) {
  const combinedRate = stateRate + localRate;
  const tax = amount * (combinedRate / 100);
  const total = amount + tax;
  return { tax, total, combinedRate };
}
