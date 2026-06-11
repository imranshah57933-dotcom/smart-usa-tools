import { roundMoney } from "../../utils/money";
import type { z } from "zod";
import type { tipSchema } from "../../schemas/calculator.schemas";

type TipInput = z.infer<typeof tipSchema>;

export function calculateTip(input: TipInput) {
  const tipAmount = roundMoney(input.billAmount * (input.tipPercent / 100));
  const totalAmount = roundMoney(input.billAmount + tipAmount);
  const amountPerPerson = roundMoney(totalAmount / input.people);
  const tipPerPerson = roundMoney(tipAmount / input.people);

  return { tipAmount, totalAmount, amountPerPerson, tipPerPerson };
}
