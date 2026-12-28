/** Non-breaking space, so that Telegram never wraps an amount in the middle. */
const NBSP = "\u00A0";

const UNITS: Record<string, number> = {
  ming: 1_000,
  mln: 1_000_000,
  million: 1_000_000,
  mlrd: 1_000_000_000,
  milliard: 1_000_000_000,
};

/** Formats an amount as `1 250 000 so'm`. Fractions are rounded to whole so'm. */
export function formatSom(amount: number): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError("The amount must be a finite number");
  }
  const rounded = Math.round(Math.abs(amount));
  const digits = BigInt(rounded).toString()
    .replace(/\B(?=(\d{3})+$)/g, NBSP);
  const sign = amount < 0 && rounded !== 0 ? "-" : "";
  return `${sign}${digits}${NBSP}so'm`;
}

/**
 * Reads an amount typed by a user: `1 250 000 so'm`, `1.250.000`, `150 ming`,
 * `1,5 mln`. Returns `undefined` if the text is not clearly an amount.
 */
export function parseSom(input: string): number | undefined {
  const text = input.trim().toLowerCase()
    .replace(/[\u2018\u2019\u02BB\u02BC`]/g, "'")
    .replace(/\s*(?:so'?m|sum|uzs)$/, "");
  const match = /^(\d[\d\s.,]*?)\s*(ming|mln|million|mlrd|milliard)?$/.exec(text);
  if (!match) return undefined;

  const number = match[1]!;
  const unit = match[2] ? UNITS[match[2]]! : 1;
  let value: number;
  if (/^(?:\d+|\d{1,3}(?:\s\d{3})+|\d{1,3}(?:\.\d{3})+|\d{1,3}(?:,\d{3})+)$/.test(number)) {
    // With a unit, "1.250 mln" could mean two different amounts.
    if (unit !== 1 && /[.,]/.test(number)) return undefined;
    value = Number(number.replace(/[\s.,]/g, ""));
  } else if (unit !== 1 && /^\d+[.,]\d{1,2}$/.test(number)) {
    value = Number(number.replace(",", "."));
  } else {
    return undefined;
  }
  const result = Math.round(value * unit);
  return Number.isSafeInteger(result) ? result : undefined;
}
