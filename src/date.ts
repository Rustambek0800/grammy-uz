export interface FormatDateOptions {
  /** Adds the year: `2026-yil 29-dekabr, seshanba`. Default: `false` */
  year?: boolean;
  /** Adds the weekday. Default: `true` */
  weekday?: boolean;
  /** Adds the time: `29-dekabr, seshanba, 14:05`. Default: `false` */
  time?: boolean;
  /** IANA time zone. Default: `Asia/Tashkent` */
  timeZone?: string;
}

/** Formats a date in Uzbek, in Tashkent time unless told otherwise. */
export function formatDate(
  date: Date,
  { year = false, weekday = true, time = false, timeZone = "Asia/Tashkent" }:
    FormatDateOptions = {},
): string {
  const f = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("uz-Latn", { timeZone, ...options }).format(date);
  return [
    `${year ? `${f({ year: "numeric" })}-yil ` : ""}${f({ day: "numeric" })}-${f({ month: "long" })}`,
    weekday && f({ weekday: "long" }),
    time && f({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }),
  ].filter(Boolean).join(", ").toLowerCase();
}
