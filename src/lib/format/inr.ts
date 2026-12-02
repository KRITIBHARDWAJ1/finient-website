/**
 * GEN-06: Indian English number conventions.
 * ₹ with lakh/crore grouping (₹12,50,000), short forms (₹25 lakh, ₹1.25 Cr)
 * and financial years written "FY 2026-27".
 *
 * Uses only erasable TypeScript syntax so Node can run the unit tests
 * directly (no build step, no extra packages).
 */

const LAKH = 100_000;
const CRORE = 10_000_000;

const groupedRupees = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

/** ₹12,50,000 — full amount with Indian digit grouping, rounded to the rupee. */
export function formatINR(amount: number): string {
  assertFinite(amount);
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  return `${sign}₹${groupedRupees.format(Math.abs(rounded))}`;
}

/**
 * ₹25 lakh · ₹1.25 Cr · ₹85,000 — short form for headlines and results.
 * Amounts under 1 lakh are shown in full. Up to `decimals` decimals,
 * trailing zeros removed (₹1.5 Cr, not ₹1.50 Cr).
 */
export function formatINRShort(amount: number, decimals = 2): string {
  assertFinite(amount);
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);

  if (abs >= CRORE) return `${sign}₹${trimDecimals(abs / CRORE, decimals)} Cr`;
  if (abs >= LAKH) return `${sign}₹${trimDecimals(abs / LAKH, decimals)} lakh`;
  return formatINR(amount);
}

/** ₹459 lakh · ₹4,822 lakh: a figure already in lakh (MIS tables), Indian grouping. */
export function formatLakhFigure(lakhs: number, decimals = 0): string {
  assertFinite(lakhs);
  const sign = lakhs < 0 ? "-" : "";
  const text = new Intl.NumberFormat("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(Math.abs(lakhs));
  return `${sign}₹${text} lakh`;
}

/** 4,59,00,000.00: an amount with Indian grouping and paise, as accounting exports print it (no ₹ sign). */
export function formatIndianAmount(amount: number): string {
  assertFinite(amount);
  return new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
}

/** "FY 2026-27" for the financial year starting 1 April of `startYear`. */
export function formatFY(startYear: number): string {
  if (!Number.isInteger(startYear) || startYear < 1000 || startYear > 9998) {
    throw new RangeError(`Invalid financial year start: ${startYear}`);
  }
  const endYY = String((startYear + 1) % 100).padStart(2, "0");
  return `FY ${startYear}-${endYY}`;
}

/** Start year of the Indian financial year (1 April – 31 March) containing `date`. */
export function financialYearOf(date: Date): number {
  const year = date.getFullYear();
  return date.getMonth() >= 3 ? year : year - 1; // getMonth(): 3 = April
}

function trimDecimals(value: number, decimals: number): string {
  // Round down: the brief's proof rule (p.24) says published figures are rounded down.
  const factor = 10 ** decimals;
  const floored = Math.floor(value * factor + 1e-9) / factor;
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(floored);
}

function assertFinite(amount: number): void {
  if (!Number.isFinite(amount)) {
    throw new RangeError(`Amount must be a finite number, got ${amount}`);
  }
}
