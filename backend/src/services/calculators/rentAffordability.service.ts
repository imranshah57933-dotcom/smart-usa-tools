import { roundMoney } from "../../utils/money";
import type { z } from "zod";
import type { rentAffordabilitySchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof rentAffordabilitySchema>;

export function calculateRentAffordability(input: Input) {
  const incomeAfterDebt = roundMoney(input.monthlyIncome - input.monthlyDebt);
  const suggestedRent = roundMoney(input.monthlyIncome * (input.rentRatioPercent / 100));
  const lowerRange = roundMoney(suggestedRent * 0.85);
  const upperRange = roundMoney(suggestedRent * 1.15);
  const remainingAfterSuggestedRentAndDebt = roundMoney(
    input.monthlyIncome - input.monthlyDebt - suggestedRent
  );

  return {
    suggestedRent,
    lowerRange,
    upperRange,
    incomeAfterDebt,
    remainingAfterSuggestedRentAndDebt,
  };
}
