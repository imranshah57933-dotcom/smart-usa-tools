import { roundMoney } from "../../utils/money";
import { getStateIncomeTaxRate } from "../../data/sampleStateIncomeTax";
import type { z } from "zod";
import type { stateTaxComparisonSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof stateTaxComparisonSchema>;

function estimateState(state: string, income: number) {
  const rate = getStateIncomeTaxRate(state);
  const estimatedStateTax = roundMoney(income * rate);
  const estimatedAfterStateTaxIncome = roundMoney(income - estimatedStateTax);
  return { state: state.toUpperCase(), estimatedStateTax, estimatedAfterStateTaxIncome };
}

export function calculateStateTaxComparison(input: Input) {
  const stateA = estimateState(input.stateA, input.income);
  const stateB = estimateState(input.stateB, input.income);
  const difference = roundMoney(Math.abs(stateA.estimatedStateTax - stateB.estimatedStateTax));

  return { stateA, stateB, difference, isEstimate: true as const };
}
