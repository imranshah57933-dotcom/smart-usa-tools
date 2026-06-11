import { roundMoney } from "../../utils/money";
import type { z } from "zod";
import type { budgetPlannerSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof budgetPlannerSchema>;

export function calculateBudgetPlanner(input: Input) {
  const totalExpenses = roundMoney(
    input.rent +
      input.utilities +
      input.food +
      input.transport +
      input.debtPayments +
      input.savings +
      input.otherExpenses
  );
  const remainingBalance = roundMoney(input.monthlyIncome - totalExpenses);
  const savingsRatePercent = roundMoney((input.savings / input.monthlyIncome) * 100);
  const expenseRatePercent = roundMoney((totalExpenses / input.monthlyIncome) * 100);

  return { totalExpenses, remainingBalance, savingsRatePercent, expenseRatePercent };
}
