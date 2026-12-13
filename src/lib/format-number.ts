import { siteConfig } from "@/config/site";

export function formatNumber(value: number): string {
  return value.toLocaleString(siteConfig.numberLocale);
}

export function formatPercent(value: number): string {
  return `${formatNumber(value)}%`;
}

const LAKH = 100_000;
const CRORE = 10_000_000;
/** The one fixed non-en-US locale: Indian digit grouping, still identical on server and client. */
const inrGrouping = new Intl.NumberFormat("en-IN");

/** Tenths of a unit as text, dropping a trailing ".0": 29 → "2.9", 120 → "12". */
function formatTenths(tenths: number): string {
  return tenths % 10 === 0 ? String(tenths / 10) : (tenths / 10).toFixed(1);
}

/**
 * Short rupee form: ₹48,000 · ₹2.9L · ₹1.2Cr. Rounds to whole rupees first, then picks the
 * bucket, so a value that rounds up to 100 lakh reads ₹1Cr, never ₹100L.
 */
export function formatInrCompact(value: number): string {
  const rupees = Math.round(value);
  if (rupees < LAKH) return `₹${inrGrouping.format(rupees)}`;

  const lakhTenths = Math.round(rupees / (LAKH / 10));
  if (lakhTenths < 100 * 10) return `₹${formatTenths(lakhTenths)}L`;

  return `₹${formatTenths(Math.round(rupees / (CRORE / 10)))}Cr`;
}

/** Whole leads, with "<1" for a fraction so a tiny recovery never reads as zero. */
export function formatLeadsCount(value: number): string {
  if (value > 0 && value < 1) return "<1";
  return formatNumber(Math.round(value));
}
