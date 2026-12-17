import { headers } from "next/headers";

import { currentIntl, t } from "@/lib/app/i18n";
import { fmtFiat } from "@/lib/app/i18n/format";
import type { SharedTrip } from "@/lib/trip-page/view";

/** Times, money and measures of a shared trip, in the reader's language. Server only. */

export function fmt(at: Date, options: Intl.DateTimeFormatOptions): string {
  try {
    return new Intl.DateTimeFormat(currentIntl(), options).format(at);
  } catch {
    return new Intl.DateTimeFormat(currentIntl(), { ...options, timeZone: "UTC" }).format(at);
  }
}
export const CLOCK: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit" };
export const clock = (iso: string, timeZone: string) => fmt(new Date(iso), { ...CLOCK, timeZone });
/** "19:00" as the reader writes it. */
export const clockText = (hhmm: string) => fmt(new Date(`2000-01-01T${hhmm}:00Z`), { ...CLOCK, timeZone: "UTC" });
const DAY: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" };
export const SHORT_DAY: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" };
export const dayText = (day: string, o = DAY) => fmt(new Date(`${day}T00:00:00Z`), o);

export function rangeOf(trip: Pick<SharedTrip, "startsOn" | "endsOn">): string | null {
  if (!trip.startsOn) return null;
  const a = new Date(`${trip.startsOn}T00:00:00Z`);
  const b = new Date(`${trip.endsOn ?? trip.startsOn}T00:00:00Z`);
  const f = new Intl.DateTimeFormat(currentIntl(), { day: "numeric", month: "short", timeZone: "UTC" }) as Intl.DateTimeFormat & { formatRange?: (x: Date, y: Date) => string };
  return a.getTime() === b.getTime() || !f.formatRange ? f.format(a) : f.formatRange(a, b);
}

export function span(minutes: number | null): string | null {
  if (!minutes || minutes < 1) return null;
  const h = Math.floor(minutes / 60);
  if (h > 0 && minutes % 60 === 0) return new Intl.NumberFormat(currentIntl(), { style: "unit", unit: "hour", unitDisplay: "short" }).format(h);
  return h > 0 ? t("publicPages.flight.hoursMinutes", { h, m: minutes % 60 }) : t("publicPages.flight.minutes", { m: minutes });
}
/** "1 h", "30 min", "5 h 30 min": a clock difference is nearly always whole hours. */
export function offsetText(minutes: number): string {
  const n = Math.abs(minutes);
  if (n % 60) return span(n) ?? "";
  return new Intl.NumberFormat(currentIntl(), { style: "unit", unit: "hour", unitDisplay: "short" }).format(n / 60);
}

export const money = (amount: number, currency: string) => fmtFiat(amount, currency, { whole: true });
export const decimal = (n: number) => new Intl.NumberFormat(currentIntl(), { maximumFractionDigits: 1 }).format(n);
export const kilometres = (n: number) => new Intl.NumberFormat(currentIntl(), { style: "unit", unit: "kilometer", maximumFractionDigits: 1 }).format(n);

export function currencyName(code: string): string {
  try {
    return new Intl.DisplayNames([currentIntl()], { type: "currency" }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** Fahrenheit for a browser set to the United States first, Celsius for everybody else. */
export const degrees = (c: number) => `${/^en-US\b/i.test(headers().get("accept-language") ?? "") ? Math.round((c * 9) / 5 + 32) : c}°`;
