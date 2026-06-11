import { roundMoney } from "../../utils/money";
import { getCpiForYear } from "../../data/sampleCpiData";
import { ApiError } from "../../utils/ApiError";
import type { z } from "zod";
import type { inflationSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof inflationSchema>;

export function calculateInflation(input: Input) {
  const cpiFrom = getCpiForYear(input.fromYear);
  const cpiTo = getCpiForYear(input.toYear);

  if (cpiFrom === null || cpiTo === null) {
    throw new ApiError(
      `CPI data not available for years ${input.fromYear} to ${input.toYear}. Sample data covers 2010–2026.`,
      400
    );
  }

  const adjustedAmount = roundMoney(input.amount * (cpiTo / cpiFrom));
  const inflationPercent = roundMoney(((cpiTo / cpiFrom) - 1) * 100);

  return {
    originalAmount: input.amount,
    adjustedAmount,
    fromYear: input.fromYear,
    toYear: input.toYear,
    inflationPercent,
    isEstimate: true as const,
  };
}
