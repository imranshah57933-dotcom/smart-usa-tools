export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Higher precision for small exchange rates (e.g. 1 PKR in USD). */
export function roundRate(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const decimals = value < 0.01 ? 6 : value < 1 ? 4 : 2;
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function formatMoney(value: number): number {
  return roundMoney(value);
}
