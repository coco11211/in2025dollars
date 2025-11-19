import { cpiData, MIN_YEAR, MAX_YEAR, TARGET_YEAR } from '../data/cpiData';

export interface CalculationResult {
  originalAmount: number;
  originalYear: number;
  adjustedAmount: number;
  targetYear: number;
  inflationRate: number;
  totalInflation: number;
  yearlyInflation: number;
}

/**
 * Get CPI for a specific year
 */
export function getCPI(year: number): number | null {
  const data = cpiData.find((d) => d.year === year);
  return data ? data.cpi : null;
}

/**
 * Calculate adjusted dollar value
 */
export function calculateInflation(
  amount: number,
  fromYear: number,
  toYear: number = TARGET_YEAR
): CalculationResult | null {
  // Validation
  if (amount <= 0) return null;
  if (fromYear < MIN_YEAR || fromYear > MAX_YEAR) return null;
  if (toYear < MIN_YEAR || toYear > MAX_YEAR) return null;
  if (fromYear === toYear) {
    return {
      originalAmount: amount,
      originalYear: fromYear,
      adjustedAmount: amount,
      targetYear: toYear,
      inflationRate: 0,
      totalInflation: 0,
      yearlyInflation: 0,
    };
  }

  const fromCPI = getCPI(fromYear);
  const toCPI = getCPI(toYear);

  if (!fromCPI || !toCPI) return null;

  // Calculate adjusted amount
  const adjustedAmount = (amount * toCPI) / fromCPI;

  // Calculate inflation metrics
  const totalInflation = ((toCPI - fromCPI) / fromCPI) * 100;
  const years = Math.abs(toYear - fromYear);
  const yearlyInflation = years > 0 ? totalInflation / years : 0;
  const inflationRate = ((toCPI / fromCPI - 1) * 100);

  return {
    originalAmount: amount,
    originalYear: fromYear,
    adjustedAmount: Math.round(adjustedAmount * 100) / 100,
    targetYear: toYear,
    inflationRate: Math.round(inflationRate * 100) / 100,
    totalInflation: Math.round(totalInflation * 100) / 100,
    yearlyInflation: Math.round(yearlyInflation * 100) / 100,
  };
}

/**
 * Format currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

/**
 * Validate year input
 */
export function isValidYear(year: number): boolean {
  return year >= MIN_YEAR && year <= MAX_YEAR && Number.isInteger(year);
}

/**
 * Validate amount input
 */
export function isValidAmount(amount: number): boolean {
  return amount > 0 && amount < 1000000000000; // Max 1 trillion
}
