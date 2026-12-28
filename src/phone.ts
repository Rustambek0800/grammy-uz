/**
 * Converts an Uzbek phone number to the `+998XXXXXXXXX` form.
 * Accepts `+998...`, `998...` and the 9-digit local form, with spaces,
 * dashes, dots or brackets. Returns `undefined` if it is not such a number.
 */
export function normalizePhone(input: string): string | undefined {
  const compact = input.trim().replace(/[\s().\-\u2010-\u2015]/g, "");
  const match = /^(?:\+?998)?([2-9]\d{8})$/.exec(compact);
  return match ? `+998${match[1]}` : undefined;
}

/** Formats a number as `+998 90 123 45 67`, or returns `undefined` if invalid. */
export function formatPhone(input: string): string | undefined {
  return normalizePhone(input)?.replace(
    /^(\+998)(\d{2})(\d{3})(\d{2})(\d{2})$/,
    "$1 $2 $3 $4 $5",
  );
}
