import { Request, Response, NextFunction } from "express";
import { sendSuccess } from "../utils/response";
import {
  FINANCE_TAX_DISCLAIMER,
  SALES_TAX_DISCLAIMER,
  OVERTIME_DISCLAIMER,
  MORTGAGE_DISCLAIMER,
  PAYCHECK_DISCLAIMER,
  STATE_TAX_DISCLAIMER,
  INFLATION_DISCLAIMER,
  CURRENCY_DISCLAIMER,
} from "../data/disclaimerText";
import { CURRENCIES } from "../data/currencies";
import { convertCurrency } from "../services/calculators/currencyConverter.service";
import { calculateTip } from "../services/calculators/tip.service";
import { calculateHourlySalary } from "../services/calculators/hourlySalary.service";
import { calculateLoanPayment } from "../services/calculators/loanPayment.service";
import { calculateCarPayment } from "../services/calculators/carPayment.service";
import { calculateCreditCardPayoff } from "../services/calculators/creditCardPayoff.service";
import { calculateRentAffordability } from "../services/calculators/rentAffordability.service";
import { calculateDateDifference } from "../services/calculators/dateCalculator.service";
import { calculateBudgetPlanner } from "../services/calculators/budgetPlanner.service";
import { calculateMortgage } from "../services/calculators/mortgage.service";
import { calculateSalesTax } from "../services/calculators/salesTax.service";
import { calculatePaycheck } from "../services/calculators/paycheck.service";
import { calculateStateTaxComparison } from "../services/calculators/stateTaxComparison.service";
import { calculateInflation } from "../services/calculators/inflation.service";
import { calculateOvertime } from "../services/calculators/overtime.service";

export const calculatorController = {
  tip: (req: Request, res: Response) => {
    sendSuccess(res, calculateTip(req.body), "Calculation completed successfully");
  },

  hourlyToSalary: (req: Request, res: Response) => {
    sendSuccess(res, calculateHourlySalary(req.body), "Calculation completed successfully");
  },

  loanPayment: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateLoanPayment(req.body),
      "Calculation completed successfully",
      FINANCE_TAX_DISCLAIMER
    );
  },

  carPayment: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateCarPayment(req.body),
      "Calculation completed successfully",
      FINANCE_TAX_DISCLAIMER
    );
  },

  creditCardPayoff: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateCreditCardPayoff(req.body),
      "Calculation completed successfully",
      FINANCE_TAX_DISCLAIMER
    );
  },

  rentAffordability: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateRentAffordability(req.body),
      "Calculation completed successfully",
      FINANCE_TAX_DISCLAIMER
    );
  },

  date: (req: Request, res: Response) => {
    sendSuccess(res, calculateDateDifference(req.body), "Calculation completed successfully");
  },

  budgetPlanner: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateBudgetPlanner(req.body),
      "Calculation completed successfully",
      FINANCE_TAX_DISCLAIMER
    );
  },

  mortgage: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateMortgage(req.body),
      "Calculation completed successfully",
      MORTGAGE_DISCLAIMER
    );
  },

  salesTax: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateSalesTax(req.body),
      "Calculation completed successfully",
      SALES_TAX_DISCLAIMER
    );
  },

  paycheck: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculatePaycheck(req.body),
      "Calculation completed successfully",
      PAYCHECK_DISCLAIMER
    );
  },

  stateTaxComparison: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateStateTaxComparison(req.body),
      "Calculation completed successfully",
      STATE_TAX_DISCLAIMER
    );
  },

  inflation: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateInflation(req.body),
      "Calculation completed successfully",
      INFLATION_DISCLAIMER
    );
  },

  overtime: (req: Request, res: Response) => {
    sendSuccess(
      res,
      calculateOvertime(req.body),
      "Calculation completed successfully",
      OVERTIME_DISCLAIMER
    );
  },

  currencies: (_req: Request, res: Response) => {
    sendSuccess(res, { currencies: CURRENCIES }, "Currencies retrieved successfully");
  },

  currencyConverter: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await convertCurrency(req.body);
      sendSuccess(res, result, "Currency converted successfully", CURRENCY_DISCLAIMER);
    } catch (error) {
      next(error);
    }
  },
};

export function calculatorErrorWrapper(
  handler: (req: Request, res: Response) => void
) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      handler(req, res);
    } catch (error) {
      next(error);
    }
  };
}
