import { daysBetween } from "../../utils/dates";
import type { z } from "zod";
import type { dateCalculatorSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof dateCalculatorSchema>;

export function calculateDateDifference(input: Input) {
  return daysBetween(input.startDate, input.endDate);
}
