/**
 * Simplified demo state income tax effective rates — NOT official.
 * Replace with real bracket engine for production.
 */
export const SAMPLE_STATE_INCOME_TAX_RATE: Record<string, number> = {
  TX: 0, FL: 0, WA: 0, NV: 0, WY: 0, AK: 0, SD: 0, TN: 0, NH: 0,
  CA: 0.04, NY: 0.065, IL: 0.0495, PA: 0.0307, OH: 0.035, GA: 0.055,
  NC: 0.0475, NJ: 0.055, VA: 0.0575, MA: 0.05, AZ: 0.025, CO: 0.044,
};

export function getStateIncomeTaxRate(state: string): number {
  return SAMPLE_STATE_INCOME_TAX_RATE[state.toUpperCase()] ?? 0.05;
}
