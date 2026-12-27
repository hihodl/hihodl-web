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
  /** false: an idea put on the day, nobody has booked it. Absent from an older server: booked. */
  booked?: boolean;
  /** An idea's page on OpenTable. */
  bookUrl?: string | null;
  facts: Record<string, string>;
  /** How long to get here from the stop before it that day, or from where they sleep. */
  way?: TripWay | null;
}

export interface TripWay {
  from: "stay" | "stop";
  mode: "walk" | "transit" | "car";
  minutes: number;
}

/** A place to eat or a thing to do still to choose. */
export interface TripIdea {
  ref: string;
  kind: "eat" | "do";
  title: string;
  photo: string | null;
  rating: number | null;
  reviews: number | null;
  cuisine: string | null;
  priceBand: string | null;
  from: { amount: number; currency: string } | null;
  minutes: number | null;
  address: string | null;
  bookUrl: string | null;
  diet: string | null;
}

/** Who prefers what, by first name. `open` from three people on. */
export interface TripVotes {
  open: boolean;
  of: Record<string, { count: number; names: string[] }>;
  mine: string[];
}

export interface FlightLeg {
  origin: string;
  destination: string;
  /** The airport's own clock, with no zone: "2027-01-15T20:00:00". */
  departsLocal: string;
  arrivesLocal: string;
  durationMinutes: number | null;
  stops: number;
  via?: string[];
  originCity?: string | null;
  destinationCity?: string | null;
  flights: string[];
}

export interface FlightOption {
  /** What names it on this page. Absent from an older server: no vote. */
  ref?: string;
  airline: string | null;
  amount: number;
  labels: string[];
  out: FlightLeg;
  back: FlightLeg | null;
  bags: { checked: number; carryOn: number };
  picked: boolean;
  operatedBy?: string[];
  refundable?: boolean | null;
  recommended?: boolean;
  /** Against the cheapest: each is there only when it is true and in its favour. */
  why?: { more: number; direct: boolean; minutesLess: number | null; cabinBag: boolean } | null;
}

export interface StayOption {
  ref?: string;
  name: string;
  area: string | null;
  photo: string | null;
  stars: number | null;
  guestRating: number | null;
  nights: number;
  amount: number;
  freeCancellation: boolean;
  picked: boolean;
  reviewCount?: number | null;
  perNight?: number;
  room?: string | null;
  centreKm?: number | null;
  labels?: string[];
  recommended?: boolean;
}

/** On the clock of the place: be at the airport, or the suggested flight while none is booked. */
export interface TripStep {
  day: string;
  time: string;
  step: "airport" | "fly";
  from: string | null;
  to: string | null;
  landsDay: string | null;
  landsTime: string | null;
  flight: string | null;
  booked: boolean;
}

export interface TripAbout {
  country: string;
  currency: string | null;
  emergency: string | null;
  docs: { kind: "schengen" | "eu" | "uk" | "passport"; url: string | null };
  clock: { from: string | null; minutes: number } | null;
}

export interface TripWeatherDay {
  day: string;
  min: number;
  max: number;
  rainChance: number | null;
  code: number;
  usual: boolean;
}

/** What to take, from the weather and the plan. The server's own words for it; one this page does not know is not drawn. */
export const BRING = ["document", "adapter", "coat", "layers", "light", "sun", "umbrella", "shoes"] as const;
export type Bring = (typeof BRING)[number];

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
    summary?: { flight: number; stay: number; total: number; each: number; nights: number } | null;
    hours?: { after: string | null; before: string | null } | null;
  } | null;
  weather?: { days: TripWeatherDay[]; credit: string } | null;
  plugs?: string[] | null;
  steps?: TripStep[];
  lateArrival?: string | null;
  about?: TripAbout | null;
  watching?: boolean;
  joinUrl?: string | null;
  /** The photo's tone, "#9f705d". Absent from an older server. */
  tint?: string | null;
  /** What is being looked for right now. */
  searching?: string[];
  bring?: string[];
  /** What somebody in the trip added for everyone, in their words. */
  bringAlso?: string[];
  ideas?: TripIdea[];
  votes?: TripVotes;
  waysCredit?: string | null;
  expiresAt: string;
}

/** How somebody gets there, whatever it rides on. */
export const GETTING_THERE: ReadonlySet<PageKind> = new Set<PageKind>(["flight", "train", "ferry", "cruise", "car"]);
export const DOING: ReadonlySet<PageKind> = new Set<PageKind>(["activity", "tour", "event", "concert"]);

export const isSearching = (trip: Pick<SharedTrip, "searching">, what: "flight" | "stay") => Array.isArray(trip.searching) && trip.searching.includes(what);
export const bringOf = (trip: Pick<SharedTrip, "bring">): Bring[] => (Array.isArray(trip.bring) ? BRING.filter((b) => trip.bring!.includes(b)) : []);
/** Only flights on it, so the section says "Flights"; a train or a car makes it how they get there. */
export const onlyFlights = (trip: Pick<SharedTrip, "items">) => trip.items.every((i) => i.kind === "flight" || !GETTING_THERE.has(i.kind));

/** The local day of an instant in its own zone: "2027-01-15". */
export function dayOf(iso: string, tz: string): string {
  const at = new Date(iso);
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
  } catch {
    return at.toISOString().slice(0, 10);
  }
}

/** The local clock of an instant in its own zone: "20:05". */
export function timeOf(iso: string, tz: string): string {
  const at = new Date(iso);
  try {
    return new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(at);
  } catch {
    return at.toISOString().slice(11, 16);
  }
}

export type DayEntry = { kind: "item"; item: TripItem } | { kind: "step"; step: TripStep };

export interface TripDay {
  day: string;
  entries: DayEntry[];
  weather: TripWeatherDay | null;
}

/** Days drawn one by one; a longer trip draws only those with something on them. */
const DAYS_IN_FULL = 31;

/** The trip by local day, in order: every day of it, the empty ones too, so nobody wonders if one was lost. */
export function daysOf(trip: Pick<SharedTrip, "items" | "weather"> & Partial<Pick<SharedTrip, "startsOn" | "endsOn" | "steps">>): TripDay[] {
  const by = new Map<string, Array<{ at: string; entry: DayEntry }>>();
  const put = (day: string, at: string, entry: DayEntry) => by.set(day, [...(by.get(day) ?? []), { at, entry }]);
  // What runs all day first, then by the clock.
  for (const i of trip.items) put(dayOf(i.startsAt, i.startsTz), i.allDay ? "" : timeOf(i.startsAt, i.startsTz), { kind: "item", item: i });
  for (const step of trip.steps ?? []) put(step.day, step.time, { kind: "step", step });
  if (by.size && trip.startsOn && trip.endsOn) {
    const first = Date.parse(`${trip.startsOn}T00:00:00Z`);
    const days = Math.round((Date.parse(`${trip.endsOn}T00:00:00Z`) - first) / 86_400_000) + 1;
    if (days > 0 && days <= DAYS_IN_FULL) {
      for (let n = 0; n < days; n++) {
        const day = new Date(first + n * 86_400_000).toISOString().slice(0, 10);
        if (!by.has(day)) by.set(day, []);
      }
    }
  }
  return [...by.keys()].sort().map((day) => ({
    day,
    entries: by
      .get(day)!
      .sort((a, b) => a.at.localeCompare(b.at))
      .map((e) => e.entry),
    weather: trip.weather?.days.find((w) => w.day === day) ?? null,
  }));
}

const suggested = <T extends { recommended?: boolean; picked: boolean }>(list: readonly T[] | undefined): T | null => list?.find((o) => o.recommended) ?? list?.find((o) => o.picked) ?? null;
export const suggestedFlight = (trip: Pick<SharedTrip, "options">) => suggested(trip.options?.flights?.options);
export const suggestedStay = (trip: Pick<SharedTrip, "options">) => suggested(trip.options?.stays?.options);

/** What a section concludes, for its title to say (27-Dec-2026). `key` is the words' (`trip.<key>`). */
export type Conclusion = { key: "headDirect" | "headShorter" | "headBag" | "headCheapestDirect" | "headCheapestFlight" | "headTopCheapest" | "headTopRated" | "headCheapestStay"; amount: number; minutes?: number };

/** The suggested flight against the rest: only what the options show. Null with nothing to compare, or one already booked. The app says the same (tripPageView.ts). */
export function flightConclusion(trip: Pick<SharedTrip, "items" | "options">): Conclusion | null {
  const all = trip.options?.flights?.options ?? [];
  const o = suggestedFlight(trip);
  if (!o || all.length < 2 || trip.items.some((i) => GETTING_THERE.has(i.kind))) return null;
  if (o.why?.direct) return { key: "headDirect", amount: o.why.more };
  if (o.why?.minutesLess) return { key: "headShorter", amount: o.why.more, minutes: o.why.minutesLess };
  if (o.why?.cabinBag) return { key: "headBag", amount: o.why.more };
  if (all.some((x) => x.amount < o.amount)) return null;
  return { key: o.out.stops === 0 && (!o.back || o.back.stops === 0) ? "headCheapestDirect" : "headCheapestFlight", amount: o.amount };
}

/** The same for the place to stay. */
export function stayConclusion(trip: Pick<SharedTrip, "items" | "options">): Conclusion | null {
  const all = trip.options?.stays?.options ?? [];
  const o = suggestedStay(trip);
  if (!o || all.length < 2 || trip.items.some((i) => i.kind === "stay")) return null;
  const amount = o.perNight ?? o.amount / Math.max(1, o.nights);
  const top = !!o.labels?.includes("top_rated");
  const cheap = !!o.labels?.includes("cheapest");
  return top && cheap ? { key: "headTopCheapest", amount } : top ? { key: "headTopRated", amount } : cheap ? { key: "headCheapestStay", amount } : null;
}

/** "Madrid → Rome": from the flight booked, else the suggested one. */
export function routeOf(trip: Pick<SharedTrip, "items" | "options">): { from: string; to: string } | null {
  const booked = trip.items.find((i) => i.kind === "flight" && i.from && i.to);
  if (booked) return { from: booked.from!, to: booked.to! };
  const out = suggestedFlight(trip)?.out;
  return out ? { from: out.originCity ?? out.origin, to: out.destinationCity ?? out.destination } : null;
}

export type NextStep =
  | { kind: "flight"; option: FlightOption | null }
  | { kind: "stay"; option: StayOption | null }
  | { kind: "table"; item: TripItem }
  | { kind: "airport"; step: TripStep };

/**
 * The one thing to do now: choose the flight, then where to stay, then book
 * the table, then be at the airport. Null once the trip has begun and nothing
 * is left. `today`: "2027-01-15".
 */
export function nextStepOf(trip: Pick<SharedTrip, "items" | "options" | "steps">, today: string): NextStep | null {
  const open = stillOpen(trip);
  if (open.includes("flight")) return { kind: "flight", option: suggestedFlight(trip) };
  if (open.includes("stay")) return { kind: "stay", option: suggestedStay(trip) };
  const table = trip.items.find((i) => i.kind === "restaurant" && i.booked === false && i.bookUrl && dayOf(i.startsAt, i.startsTz) >= today);
  if (table) return { kind: "table", item: table };
  const step = trip.steps?.find((x) => x.step === "airport" && x.booked && x.day >= today);
  return step ? { kind: "airport", step } : null;
}

/** What the maker picked, then the best overall, then by price. */
export function orderFlights(options: readonly FlightOption[]): FlightOption[] {
  const rank = (o: FlightOption) => (o.recommended || o.picked ? 0 : o.labels.includes("best") ? 1 : 2);
  return [...options].sort((a, b) => rank(a) - rank(b) || a.amount - b.amount);
}

/** What the maker picked first; the rest keep the server's order, which is best value first. */
export function orderStays(options: readonly StayOption[]): StayOption[] {
  const first = (o: StayOption) => Number(o.recommended === true || o.picked);
  return [...options].sort((a, b) => first(b) - first(a));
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

export const ideasOf = (trip: Pick<SharedTrip, "ideas">, kind: TripIdea["kind"]): TripIdea[] => (Array.isArray(trip.ideas) ? trip.ideas.filter((i) => i.kind === kind) : []);
export const votesOpen = (trip: Pick<SharedTrip, "votes">) => trip.votes?.open === true;

/** A first name as the backend takes it: letters, a space, an apostrophe or a dash, 24 at most. */
export const NAME_RE = /^[\p{L}\p{M}](?:[\p{L}\p{M}'’-]| (?=[\p{L}\p{M}])){0,23}$/u;

/**
 * The day's stops on a map, in order, as a route: only those with an address
 * (never where they sleep, which the page does not have). Walking when every
 * way between them is a walk. Null for fewer than two.
 */
export function dayRouteUrl(entries: readonly DayEntry[]): string | null {
  const stops = entries.flatMap((e) => (e.kind === "item" && e.item.address && !e.item.allDay ? [e.item] : []));
  if (stops.length < 2 || stops.length > 10) return null;
  const at = (i: TripItem) => `${i.title}, ${i.address}`;
  const q = new URLSearchParams({ api: "1", origin: at(stops[0]), destination: at(stops[stops.length - 1]) });
  if (stops.length > 2) q.set("waypoints", stops.slice(1, -1).map(at).join("|"));
  q.set("travelmode", stops.slice(1).every((s) => s.way?.mode === "walk") ? "walking" : "transit");
  return `https://www.google.com/maps/dir/?${q}`;
}

/** An item's place on a map, by its address and name. */
export function mapUrl(item: Pick<TripItem, "title" | "address">): string | null {
  if (!item.address) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title}, ${item.address}`)}`;
}
