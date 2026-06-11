import { roundMoney } from "../../utils/money";
import type { z } from "zod";
import type { overtimeSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof overtimeSchema>;

export function calculateOvertime(input: Input) {
  const regularPay = roundMoney(input.hourlyRate * input.regularHours);
  const overtimePay = roundMoney(
    input.hourlyRate * input.overtimeMultiplier * input.overtimeHours
  );
  const totalPay = roundMoney(regularPay + overtimePay);

  return { regularPay, overtimePay, totalPay };
}
