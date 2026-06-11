export function daysBetween(startDate: string, endDate: string): {
  days: number;
  weeks: number;
  monthsEstimate: number;
} {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error("Invalid date");
  }

  const msPerDay = 1000 * 60 * 60 * 24;
  const diffMs = Math.abs(end.getTime() - start.getTime());
  const days = Math.floor(diffMs / msPerDay);
  const weeks = Math.floor(days / 7);
  const monthsEstimate = roundTo2(days / 30.44);

  return { days, weeks, monthsEstimate };
}

function roundTo2(n: number): number {
  return Math.round(n * 100) / 100;
}
