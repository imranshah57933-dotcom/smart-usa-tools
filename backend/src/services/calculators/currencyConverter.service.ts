import { isValidCurrency } from "../../data/currencies";
import { getExchangeRates, getCrossRate } from "../exchangeRate/exchangeRate.service";
import { roundMoney, roundRate } from "../../utils/money";
import { ApiError } from "../../utils/ApiError";
import type { z } from "zod";
import type { currencyConverterSchema } from "../../schemas/calculator.schemas";

type Input = z.infer<typeof currencyConverterSchema>;

export async function convertCurrency(input: Input) {
  const from = input.fromCurrency.toUpperCase();
  const to = input.toCurrency.toUpperCase();

  if (!isValidCurrency(from)) {
    throw new ApiError(`Invalid currency code: ${from}`, 400, [`fromCurrency: ${from} is not supported`]);
  }
  if (!isValidCurrency(to)) {
    throw new ApiError(`Invalid currency code: ${to}`, 400, [`toCurrency: ${to} is not supported`]);
  }

  if (from === to) {
    return {
      amount: input.amount,
      fromCurrency: from,
      toCurrency: to,
      rate: 1,
      convertedAmount: roundMoney(input.amount),
      inverseRate: 1,
      lastUpdated: new Date().toISOString(),
      source: "Same currency",
      isEstimate: false,
    };
  }

  const rateData = await getExchangeRates(from);
  const rate = getCrossRate(rateData.rates, from, to);
  const convertedAmount = roundMoney(input.amount * rate);
  const inverseRate = roundRate(1 / rate);

  return {
    amount: input.amount,
    fromCurrency: from,
    toCurrency: to,
    rate: roundRate(rate),
    convertedAmount,
    inverseRate,
    lastUpdated: rateData.lastUpdated,
    source: rateData.source,
    isEstimate: rateData.isEstimate,
  };
}
