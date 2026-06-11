import { roundMoney } from "../../utils/money";
import { SAMPLE_STATE_SALES_TAX } from "../../data/sampleSalesTaxRates";
import type { z } from "zod";
import type { salesTaxSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof salesTaxSchema>;

export function calculateSalesTax(input: Input) {
  const state = input.state.toUpperCase();
  const stateTaxPercent = SAMPLE_STATE_SALES_TAX[state] ?? 0;
  const localTaxPercent = input.localTaxPercent ?? 0;
  const combinedTaxPercent = roundMoney(stateTaxPercent + localTaxPercent);
  const taxAmount = roundMoney(input.purchaseAmount * (combinedTaxPercent / 100));
  const totalAmount = roundMoney(input.purchaseAmount + taxAmount);

  return {
    state,
    stateTaxPercent,
    localTaxPercent,
    combinedTaxPercent,
    taxAmount,
    totalAmount,
  };
}
