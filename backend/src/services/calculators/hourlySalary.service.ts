import { roundMoney } from "../../utils/money";
import type { z } from "zod";
import type { hourlySalarySchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof hourlySalarySchema>;

export function calculateHourlySalary(input: Input) {
  const weeklyPay = roundMoney(input.hourlyRate * input.hoursPerWeek);
  const annualSalary = roundMoney(weeklyPay * input.weeksPerYear);
  const monthlyPayEstimate = roundMoney(annualSalary / 12);

  return { weeklyPay, monthlyPayEstimate, annualSalary };
}
