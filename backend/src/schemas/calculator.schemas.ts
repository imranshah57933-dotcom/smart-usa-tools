import { z } from "zod";
import { STATE_CODES } from "../data/usStates";
import { isValidCurrency } from "../data/currencies";

const stateCode = z.enum(STATE_CODES as [string, ...string[]]);

export const tipSchema = z.object({
  billAmount: z.number().positive("Bill amount must be greater than 0"),
  tipPercent: z.number().min(0).max(100, "Tip percent must be between 0 and 100"),
  people: z.number().int().min(1, "At least 1 person is required"),
});

export const hourlySalarySchema = z.object({
  hourlyRate: z.number().min(0),
  hoursPerWeek: z.number().min(0).max(168),
  weeksPerYear: z.number().min(1).max(52),
});

export const loanPaymentSchema = z.object({
  loanAmount: z.number().positive(),
  annualInterestRate: z.number().min(0).max(100),
  termMonths: z.number().int().positive(),
});

export const carPaymentSchema = z.object({
  carPrice: z.number().positive(),
  downPayment: z.number().min(0),
  tradeInValue: z.number().min(0),
  annualInterestRate: z.number().min(0).max(100),
  termMonths: z.number().int().positive(),
  salesTaxPercent: z.number().min(0).max(100),
});

export const creditCardPayoffSchema = z.object({
  balance: z.number().positive(),
  apr: z.number().min(0).max(100),
  monthlyPayment: z.number().positive(),
});

export const rentAffordabilitySchema = z.object({
  monthlyIncome: z.number().positive(),
  monthlyDebt: z.number().min(0),
  rentRatioPercent: z.number().min(1).max(100),
});

export const dateCalculatorSchema = z.object({
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
});

export const budgetPlannerSchema = z.object({
  monthlyIncome: z.number().positive(),
  rent: z.number().min(0),
  utilities: z.number().min(0),
  food: z.number().min(0),
  transport: z.number().min(0),
  debtPayments: z.number().min(0),
  savings: z.number().min(0),
  otherExpenses: z.number().min(0),
});

export const mortgageSchema = z.object({
  homePrice: z.number().positive(),
  downPayment: z.number().min(0),
  annualInterestRate: z.number().min(0).max(100),
  termYears: z.number().int().positive().max(50),
  annualPropertyTax: z.number().min(0),
  annualHomeInsurance: z.number().min(0),
  monthlyHoa: z.number().min(0),
});

export const salesTaxSchema = z.object({
  purchaseAmount: z.number().positive(),
  state: stateCode,
  localTaxPercent: z.number().min(0).max(100).default(0),
});

export const paycheckSchema = z.object({
  grossPay: z.number().positive(),
  payFrequency: z.enum(["weekly", "biweekly", "semimonthly", "monthly", "annual"]),
  filingStatus: z.enum(["single", "married_joint", "married_separate", "head_of_household"]),
  state: stateCode,
  preTaxDeductions: z.number().min(0),
  postTaxDeductions: z.number().min(0),
});

export const stateTaxComparisonSchema = z.object({
  income: z.number().positive(),
  filingStatus: z.enum(["single", "married_joint", "married_separate", "head_of_household"]),
  stateA: stateCode,
  stateB: stateCode,
});

export const inflationSchema = z.object({
  amount: z.number().positive(),
  fromYear: z.number().int().min(1900).max(2100),
  toYear: z.number().int().min(1900).max(2100),
});

export const overtimeSchema = z.object({
  hourlyRate: z.number().min(0),
  regularHours: z.number().min(0).max(168),
  overtimeHours: z.number().min(0).max(168),
  overtimeMultiplier: z.number().min(1).max(3).default(1.5),
});

export const currencyConverterSchema = z
  .object({
    amount: z
      .number()
      .positive("Amount must be greater than 0")
      .max(1_000_000_000, "Amount exceeds maximum allowed"),
    fromCurrency: z
      .string()
      .min(3)
      .max(3)
      .transform((s) => s.toUpperCase()),
    toCurrency: z
      .string()
      .min(3)
      .max(3)
      .transform((s) => s.toUpperCase()),
  })
  .refine((data) => isValidCurrency(data.fromCurrency), {
    message: "Invalid from currency code",
    path: ["fromCurrency"],
  })
  .refine((data) => isValidCurrency(data.toCurrency), {
    message: "Invalid to currency code",
    path: ["toCurrency"],
  });
