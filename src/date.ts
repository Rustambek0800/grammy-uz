const MONTHS = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
];
const WEEKDAYS = [
  "yakshanba", "dushanba", "seshanba", "chorshanba",
  "payshanba", "juma", "shanba",
];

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
  // Month and weekday names are our own, as not every runtime ships Uzbek.
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;

  const [y, m, d] = [get("year"), get("month"), get("day")].map(Number) as
    [number, number, number];
  let result = `${d}-${MONTHS[m - 1]}`;
  if (year) result = `${y}-yil ${result}`;
  if (weekday) {
    result += `, ${WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}`;
  }
  if (time) result += `, ${get("hour")}:${get("minute")}`;
  return result;
}
