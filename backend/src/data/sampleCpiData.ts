/**
 * Sample CPI index values (1982-84 = 100 basis approximation).
 * Replace with official BLS CPI data via API integration.
 */
export const SAMPLE_CPI_BY_YEAR: Record<number, number> = {
  2010: 218.1,
  2015: 237.0,
  2018: 251.1,
  2019: 255.7,
  2020: 258.8,
  2021: 271.0,
  2022: 292.7,
  2023: 304.7,
  2024: 313.5,
  2025: 320.0,
  2026: 325.0,
};

export function getCpiForYear(year: number): number | null {
  if (SAMPLE_CPI_BY_YEAR[year] !== undefined) {
    return SAMPLE_CPI_BY_YEAR[year];
  }
  const years = Object.keys(SAMPLE_CPI_BY_YEAR).map(Number).sort((a, b) => a - b);
  if (year < years[0] || year > years[years.length - 1]) return null;
  const lower = years.filter((y) => y <= year).pop()!;
  const upper = years.find((y) => y >= year)!;
  if (lower === upper) return SAMPLE_CPI_BY_YEAR[lower];
  const ratio = (year - lower) / (upper - lower);
  return SAMPLE_CPI_BY_YEAR[lower] + ratio * (SAMPLE_CPI_BY_YEAR[upper] - SAMPLE_CPI_BY_YEAR[lower]);
}
