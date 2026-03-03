/**
 * Formats a number according to Russian locale standards:
 * - Uses space as thousands separator
 * - Uses comma as decimal separator
 * - Always shows 2 decimal places
 *
 * Examples:
 * 839 -> '839,00'
 * 1839 -> '1 839,00'
 * 1839183.9 -> '1 839 183,90'
 * 1839.1839 -> '1 839,18'
 */
export function formatNumber(num: number): string {
  // Round to 2 decimal places first to handle floating point precision
  const rounded = Math.round(num * 100) / 100;

  // Convert to string and split into integer and decimal parts
  const [integerPart, decimalPart] = rounded.toString().split('.');

  // Add spaces as thousands separators for the integer part
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // Ensure we always have 2 decimal places
  const formattedDecimal = decimalPart
    ? decimalPart.padEnd(2, '0').slice(0, 2)
    : '00';

  return `${formattedInteger},${formattedDecimal}`;
}
