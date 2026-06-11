import { describe, it, expect } from "vitest";
import { calculateTip } from "../tip.service";
import { calculateHourlySalary } from "../hourlySalary.service";
import { calculateLoanPayment } from "../loanPayment.service";
import { calculateCreditCardPayoff } from "../creditCardPayoff.service";
import { calculateBudgetPlanner } from "../budgetPlanner.service";

describe("Tip Calculator", () => {
  it("calculates tip correctly", () => {
    const result = calculateTip({ billAmount: 80, tipPercent: 20, people: 2 });
    expect(result.tipAmount).toBe(16);
    expect(result.totalAmount).toBe(96);
    expect(result.amountPerPerson).toBe(48);
    expect(result.tipPerPerson).toBe(8);
  });
});

describe("Hourly to Salary", () => {
  it("calculates annual salary", () => {
    const result = calculateHourlySalary({ hourlyRate: 25, hoursPerWeek: 40, weeksPerYear: 52 });
    expect(result.weeklyPay).toBe(1000);
    expect(result.annualSalary).toBe(52000);
    expect(result.monthlyPayEstimate).toBe(4333.33);
  });
});

describe("Loan Payment", () => {
  it("calculates monthly payment", () => {
    const result = calculateLoanPayment({
      loanAmount: 20000,
      annualInterestRate: 7.5,
      termMonths: 60,
    });
    expect(result.monthlyPayment).toBeGreaterThan(390);
    expect(result.monthlyPayment).toBeLessThan(410);
    expect(result.totalInterest).toBeGreaterThan(0);
  });
});

describe("Credit Card Payoff", () => {
  it("returns warning when payment too low", () => {
    const result = calculateCreditCardPayoff({
      balance: 5000,
      apr: 22.99,
      monthlyPayment: 10,
    });
    expect(result.warning).not.toBeNull();
    expect(result.monthsToPayoff).toBeNull();
  });

  it("calculates payoff months", () => {
    const result = calculateCreditCardPayoff({
      balance: 5000,
      apr: 22.99,
      monthlyPayment: 200,
    });
    expect(result.monthsToPayoff).toBeGreaterThan(0);
    expect(result.warning).toBeNull();
  });
});

describe("Budget Planner", () => {
  it("calculates expenses and remaining", () => {
    const result = calculateBudgetPlanner({
      monthlyIncome: 5000,
      rent: 1500,
      utilities: 250,
      food: 600,
      transport: 400,
      debtPayments: 300,
      savings: 500,
      otherExpenses: 300,
    });
    expect(result.totalExpenses).toBe(3850);
    expect(result.remainingBalance).toBe(1150);
    expect(result.savingsRatePercent).toBe(10);
  });
});
