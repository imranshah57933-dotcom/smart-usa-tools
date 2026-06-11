import { Router } from "express";
import { validateBody } from "../middleware/validateRequest";
import { calculatorController, calculatorErrorWrapper } from "../controllers/calculator.controller";
import {
  tipSchema,
  hourlySalarySchema,
  loanPaymentSchema,
  carPaymentSchema,
  creditCardPayoffSchema,
  rentAffordabilitySchema,
  dateCalculatorSchema,
  budgetPlannerSchema,
  mortgageSchema,
  salesTaxSchema,
  paycheckSchema,
  stateTaxComparisonSchema,
  inflationSchema,
  overtimeSchema,
  currencyConverterSchema,
} from "../schemas/calculator.schemas";

const router = Router();

router.post("/tip", validateBody(tipSchema), calculatorController.tip);
router.post("/hourly-to-salary", validateBody(hourlySalarySchema), calculatorController.hourlyToSalary);
router.post("/loan-payment", validateBody(loanPaymentSchema), calculatorController.loanPayment);
router.post("/car-payment", validateBody(carPaymentSchema), calculatorController.carPayment);
router.post("/credit-card-payoff", validateBody(creditCardPayoffSchema), calculatorController.creditCardPayoff);
router.post("/rent-affordability", validateBody(rentAffordabilitySchema), calculatorController.rentAffordability);
router.post("/date", validateBody(dateCalculatorSchema), calculatorController.date);
router.post("/budget-planner", validateBody(budgetPlannerSchema), calculatorController.budgetPlanner);
router.post("/mortgage", validateBody(mortgageSchema), calculatorController.mortgage);
router.post("/sales-tax", validateBody(salesTaxSchema), calculatorController.salesTax);
router.post("/paycheck", validateBody(paycheckSchema), calculatorController.paycheck);
router.post("/state-tax-comparison", validateBody(stateTaxComparisonSchema), calculatorController.stateTaxComparison);
router.post("/inflation", validateBody(inflationSchema), calculatorErrorWrapper(calculatorController.inflation));
router.post("/overtime", validateBody(overtimeSchema), calculatorController.overtime);
router.get("/currencies", calculatorController.currencies);
router.post(
  "/currency-converter",
  validateBody(currencyConverterSchema),
  calculatorController.currencyConverter
);

export default router;
