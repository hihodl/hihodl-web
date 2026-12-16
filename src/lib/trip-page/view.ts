/**
 * What /t/<token> works out from a shared trip before drawing it. Pure: no
 * React, no `@/` imports, so view.check.ts runs it under sucrase-node.
 */

export type PageKind = "flight" | "stay" | "train" | "ferry" | "cruise" | "car" | "restaurant" | "activity" | "tour" | "event" | "concert";

export interface TripItem {
  kind: PageKind;
  title: string;
  startsAt: string;
  startsTz: string;
  endsAt: string | null;
  endsTz: string | null;
  allDay: boolean;
  from: string | null;
  to: string | null;
  address: string | null;
  photo: string | null;
  facts: Record<string, string>;
}

export interface FlightLeg {
  origin: string;
  destination: string;
  /** The airport's own clock, with no zone: "2027-01-15T20:00:00". */
  departsLocal: string;
  arrivesLocal: string;
  durationMinutes: number | null;
  stops: number;
  flights: string[];
}

export interface FlightOption {
  airline: string | null;
  amount: number;
  labels: string[];
  out: FlightLeg;
  back: FlightLeg | null;
  bags: { checked: number; carryOn: number };
  picked: boolean;
}

export interface StayOption {
  name: string;
  area: string | null;
  photo: string | null;
  stars: number | null;
  guestRating: number | null;
  nights: number;
  amount: number;
  freeCancellation: boolean;
  picked: boolean;
}

export interface TripWeatherDay {
  day: string;
  min: number;
  max: number;
  rainChance: number | null;
  code: number;
  usual: boolean;
}

export interface SharedTrip {
  access: "link" | "hold";
  name: string | null;
  place: string | null;
  startsOn: string | null;
  endsOn: string | null;
  cover: { url: string; credit: { name: string; url: string } | null } | null;
  madeBy: string | null;
  people: number;
  items: TripItem[];
  options: {
    currency: string;
    people: number;
    flights: { asOf: string | null; options: FlightOption[] } | null;
    stays: { asOf: string | null; options: StayOption[] } | null;
  } | null;
  weather?: { days: TripWeatherDay[]; credit: string } | null;
  plugs?: string[] | null;
  joinUrl?: string | null;
  expiresAt: string;
}

/** How somebody gets there, whatever it rides on. */
export const GETTING_THERE: ReadonlySet<PageKind> = new Set<PageKind>(["flight", "train", "ferry", "cruise", "car"]);
export const PLACES: ReadonlySet<PageKind> = new Set<PageKind>(["restaurant", "activity", "tour", "event", "concert"]);

/** The local day of an instant in its own zone: "2027-01-15". */
export function dayOf(iso: string, tz: string): string {
  const at = new Date(iso);
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
  } catch {
    return at.toISOString().slice(0, 10);
  }
}

export interface TripDay {
  day: string;
  items: TripItem[];
  weather: TripWeatherDay | null;
}

/** The trip by local day, in order. A day with only weather is not a day of the plan. */
export function daysOf(trip: Pick<SharedTrip, "items" | "weather">): TripDay[] {
  const by = new Map<string, TripItem[]>();
  for (const i of trip.items) {
    const d = dayOf(i.startsAt, i.startsTz);
    by.set(d, [...(by.get(d) ?? []), i]);
  }
  return [...by.keys()].sort().map((day) => ({
    day,
    // What runs all day first, then by the clock.
    items: by.get(day)!.sort((a, b) => Number(b.allDay) - Number(a.allDay) || a.startsAt.localeCompare(b.startsAt)),
    weather: trip.weather?.days.find((w) => w.day === day) ?? null,
  }));
}

/** What the maker picked, then the best overall, then by price. */
export function orderFlights(options: readonly FlightOption[]): FlightOption[] {
  const rank = (o: FlightOption) => (o.picked ? 0 : o.labels.includes("best") ? 1 : 2);
  return [...options].sort((a, b) => rank(a) - rank(b) || a.amount - b.amount);
}

/** What the maker picked first; the rest keep the server's order, which is best value first. */
export function orderStays(options: readonly StayOption[]): StayOption[] {
  return [...options].sort((a, b) => Number(b.picked) - Number(a.picked));
}

/** What nobody has picked yet, among what has options. */
export function stillOpen(trip: Pick<SharedTrip, "options">): Array<"flight" | "stay"> {
  const open = (list: ReadonlyArray<{ picked: boolean }> | undefined) => !!list?.length && !list.some((o) => o.picked);
  const out: Array<"flight" | "stay"> = [];
  if (open(trip.options?.flights?.options)) out.push("flight");
  if (open(trip.options?.stays?.options)) out.push("stay");
  return out;
}

/** How many days after leaving it lands, by each airport's own calendar: the "+1" beside 01:05. */
export function daysLater(leg: Pick<FlightLeg, "departsLocal" | "arrivesLocal">): number {
  const day = (s: string) => Date.parse(`${s.slice(0, 10)}T00:00:00Z`);
  const n = Math.round((day(leg.arrivesLocal) - day(leg.departsLocal)) / 86_400_000);
  return Number.isFinite(n) ? n : 0;
}

/** An airport clock with no zone, as an instant to format in UTC, so no browser shifts it. */
export function wallClock(local: string): Date {
  return new Date(`${local.slice(0, 16)}:00Z`);
}

export type Sky = "sun" | "partly" | "cloud" | "fog" | "rain" | "snow" | "storm";

/** The WMO weather code as one of seven drawings. */
export function skyOf(code: number): Sky {
  if (code >= 95) return "storm";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 51) return "rain";
  if (code === 45 || code === 48) return "fog";
  if (code === 3) return "cloud";
  if (code === 1 || code === 2) return "partly";
  return "sun";
}

/** The place's photo at the size asked. Unsplash resizes by query; any other address is left alone. */
export function photoAt(url: string, w: number, h: number): string {
  try {
    const u = new URL(url);
    if (u.hostname !== "images.unsplash.com") return url;
    for (const [k, v] of Object.entries({ w: String(w), h: String(h), fit: "crop", crop: "entropy", q: "80", auto: "format" })) u.searchParams.set(k, v);
    return u.toString();
  } catch {
    return url;
  }
}

/** An item's place on a map, by its address and name. */
export function mapUrl(item: Pick<TripItem, "title" | "address">): string | null {
  if (!item.address) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title}, ${item.address}`)}`;
}
