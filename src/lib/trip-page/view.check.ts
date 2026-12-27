/** npx sucrase-node src/lib/trip-page/view.check.ts */
import { contrast, groundOf } from "./tint";
import { NAME_RE, flightConclusion, stayConclusion, dayRouteUrl, ideasOf, votesOpen, bringOf, isSearching, nextStepOf, onlyFlights, orderStays, routeOf, timeOf, type StayOption, type TripStep, dayOf, daysLater, daysOf, mapUrl, orderFlights, photoAt, skyOf, stillOpen, wallClock, type FlightOption, type TripItem } from "./view";

let fails = 0;
function eq(name: string, a: unknown, b: unknown) {
  const ja = JSON.stringify(a);
  const jb = JSON.stringify(b);
  if (ja !== jb) {
    fails++;
    console.log("FAIL", name, ja, "!=", jb);
  } else console.log("ok  ", name);
}

const item = (o: Partial<TripItem>): TripItem => ({ kind: "restaurant", title: "x", startsAt: "2027-01-15T20:00:00Z", startsTz: "Europe/Rome", endsAt: null, endsTz: null, allDay: false, from: null, to: null, address: null, photo: null, facts: {}, ...o });

eq("a late dinner stays on its local day", dayOf("2027-01-15T23:30:00Z", "Europe/Rome"), "2027-01-16");
eq("a day in the Americas", dayOf("2027-01-16T02:00:00Z", "America/New_York"), "2027-01-15");
eq("a zone nobody knows reads UTC", dayOf("2027-01-15T23:30:00Z", "Not/AZone"), "2027-01-15");
const days = daysOf({
  items: [item({ title: "late", startsAt: "2027-01-16T19:00:00Z" }), item({ title: "fair", startsAt: "2027-01-15T23:00:00Z", allDay: true }), item({ title: "first", startsAt: "2027-01-15T18:00:00Z" })],
  weather: { credit: "c", days: [{ day: "2027-01-16", min: 1, max: 2, rainChance: null, code: 0, usual: true }, { day: "2027-01-17", min: 1, max: 2, rainChance: null, code: 0, usual: true }] },
});
const titles = (d: (typeof days)[number]) => d.entries.map((e) => (e.kind === "item" ? e.item.title : `${e.step.step} ${e.step.time}`));
eq("days in order, all day first, no empty day without the trip's dates", days.map((d) => [d.day, titles(d), !!d.weather]), [["2027-01-15", ["first"], false], ["2027-01-16", ["fair", "late"], true]]);
const leg = { origin: "LIS", destination: "FCO", departsLocal: "", arrivesLocal: "", durationMinutes: null, stops: 0, flights: [] };
const f = (amount: number, labels: string[], picked = false): FlightOption => ({ airline: null, amount, labels, out: leg, back: null, bags: { checked: 0, carryOn: 0 }, picked });
eq("pick, best, then price", orderFlights([f(300, []), f(100, ["cheapest"]), f(200, ["best"]), f(900, [], true)]).map((o) => o.amount), [900, 200, 100, 300]);
eq("nothing open without options", stillOpen({ options: null }), []);
eq("a picked flight is settled", stillOpen({ options: { currency: "EUR", people: 1, flights: { asOf: null, options: [f(1, [], true)] }, stays: null } }), []);
eq("a flight to choose is open", stillOpen({ options: { currency: "EUR", people: 1, flights: { asOf: null, options: [f(1, [])] }, stays: null } }), ["flight"]);
eq("lands the next day", daysLater({ departsLocal: "2027-01-31T21:10:00", arrivesLocal: "2027-02-01T01:05:00" }), 1);
eq("lands the same day", daysLater({ departsLocal: "2027-01-31T20:00:00", arrivesLocal: "2027-01-31T23:55:00" }), 0);
eq("the airport's clock is not moved", wallClock("2027-01-15T20:05:00").toISOString(), "2027-01-15T20:05:00.000Z");
eq("sky", [0, 2, 3, 45, 61, 75, 80, 86, 95].map(skyOf), ["sun", "partly", "cloud", "fog", "rain", "snow", "rain", "snow", "storm"]);
eq("only unsplash is resized", photoAt("https://a.test/x.jpg", 10, 10), "https://a.test/x.jpg");
eq("unsplash keeps its own query", new URL(photoAt("https://images.unsplash.com/p?ixid=1", 1200, 630)).searchParams.get("ixid"), "1");
eq("no address, no map", mapUrl(item({})), null);

const step = (o: Partial<TripStep>): TripStep => ({ day: "2027-01-15", time: "18:00", step: "airport", from: "Madrid", to: null, landsDay: null, landsTime: null, flight: "IB1", booked: true, ...o });
const full = daysOf({ startsOn: "2027-01-15", endsOn: "2027-01-17", weather: null, items: [item({ title: "dinner", startsAt: "2027-01-15T20:30:00Z" })], steps: [step({}), step({ day: "2027-01-17", step: "fly", time: "09:00" })] });
eq("every day of the trip, steps by the clock among the plans", full.map((d) => [d.day, titles(d)]), [["2027-01-15", ["airport 18:00", "dinner"]], ["2027-01-16", []], ["2027-01-17", ["fly 09:00"]]]);
eq("a trip with nothing on it has no days to draw", daysOf({ startsOn: "2027-01-15", endsOn: "2027-01-17", weather: null, items: [], steps: [] }).length, 0);
eq("the place's own clock", timeOf("2027-01-15T20:30:00Z", "Europe/Rome"), "21:30");
const st = (name: string, o: Partial<StayOption> = {}): StayOption => ({ name, area: null, photo: null, stars: null, guestRating: null, nights: 2, amount: 1, freeCancellation: false, picked: false, ...o });
const opts = (flights: FlightOption[], stays: StayOption[]) => ({ currency: "EUR", people: 1, flights: flights.length ? { asOf: null, options: flights } : null, stays: stays.length ? { asOf: null, options: stays } : null });
eq("the suggested place first, the rest as they came", orderStays([st("a"), st("b"), st("c", { recommended: true })]).map((o) => o.name), ["c", "a", "b"]);
const named = { ...f(1, []), recommended: true, out: { ...leg, originCity: "Madrid", destinationCity: "Rome" } };
eq("the route of what is suggested", routeOf({ items: [], options: opts([named], []) }), { from: "Madrid", to: "Rome" });
eq("the route of what is booked wins", routeOf({ items: [item({ kind: "flight", from: "Oslo", to: "Pisa" })], options: opts([named], []) }), { from: "Oslo", to: "Pisa" });
const table = item({ booked: false, bookUrl: "https://www.opentable.it/r/x" });
const next = (o: Parameters<typeof nextStepOf>[0], today = "2027-01-10") => nextStepOf(o, today)?.kind ?? null;
eq("next: the flight, then the place, then the table, then the airport", [
  next({ items: [table], options: opts([f(1, [])], [st("a")]), steps: [step({})] }),
  next({ items: [table], options: opts([f(1, [], true)], [st("a")]), steps: [step({})] }),
  next({ items: [table], options: null, steps: [step({})] }),
  next({ items: [], options: null, steps: [step({ booked: false }), step({})] }),
  next({ items: [], options: null, steps: [step({})] }, "2027-01-16"),
], ["flight", "stay", "table", "airport", null]);
eq("what to bring, in order, without what this page does not know", bringOf({ bring: ["shoes", "sword", "coat"] }), ["coat", "shoes"]);
eq("an older server: nothing to bring, nothing being looked for", [bringOf({}), isSearching({}, "flight")], [[], false]);
eq("flights until there is a train", [onlyFlights({ items: [item({ kind: "flight" }), item({})] }), onlyFlights({ items: [item({ kind: "train" })] })], [true, false]);
eq("no tone: HOLD's blue", [null, undefined, "red", "#fff", "#808080", '#9f705d;}body{x:y'].map((x) => groundOf(x)), [null, null, null, null, null, null]);
const hues = ["#9f705d", "#d8c020", "#20c040", "#2040d8", "#c02090", "#67bbe8", "#3a2a20", "#f5e6c8"];
const faint = hues.flatMap((x) => {
  const g = groundOf(x)!;
  return (["dark", "light"] as const).flatMap((m) => (["top", "middle", "ground"] as const).flatMap((on) => (["ink", "sub", "dim"] as const).filter((w) => contrast(g[m][w], g[m][on]) < 4.5).map((w) => `${x} ${m} ${w}/${on} ${contrast(g[m][w], g[m][on]).toFixed(2)}`)));
});
eq("every word reads over every photo's tone (4.5:1)", faint, []);
eq("a booked table is nothing to do", next({ items: [item({ booked: true, bookUrl: null })], options: null }), null);

const stop = (title: string, address: string | null, way: TripItem["way"] = null) => ({ kind: "item" as const, item: item({ title, address, way }) });
eq("a day's route: only stops with an address, walking when every way is a walk", [
  dayRouteUrl([stop("Museum", "Via A 1")]),
  dayRouteUrl([stop("Museum", "Via A 1"), stop("Hotel", null), stop("Lunch", "Via B 2", { from: "stop", mode: "walk", minutes: 8 })])?.includes("travelmode=walking"),
  dayRouteUrl([stop("Museum", "Via A 1"), stop("Lunch", "Via B 2", { from: "stop", mode: "transit", minutes: 20 })])?.includes("travelmode=transit"),
], [null, true, true]);
eq("names: letters only", ["Laura", "José María", "O'Neil", "李雷", "a@b", "http://x", "Laura!", "x".repeat(25)].map((n) => NAME_RE.test(n)), [true, true, true, true, false, false, false, false]);
eq("an older server: no ideas, no votes", [ideasOf({}, "eat"), votesOpen({})], [[], false]);

const why = (o: object) => ({ more: 48, direct: false, minutesLess: null, cabinBag: false, ...o });
const said = (a: FlightOption, b: FlightOption, items: TripItem[] = []) => flightConclusion({ items, options: opts([a, b], []) })?.key ?? null;
eq("the flights' title says why, and only what is true", [
  said({ ...f(168, []), recommended: true, why: why({ direct: true, cabinBag: true }) }, f(120, [])),
  said({ ...f(168, []), recommended: true, why: why({ minutesLess: 90 }) }, f(120, [])),
  said({ ...f(168, []), recommended: true, why: null }, f(120, [])),
  said({ ...f(100, []), recommended: true, out: { ...leg, stops: 0 }, back: null }, f(120, [])),
  said({ ...f(100, []), recommended: true, out: { ...leg, stops: 1 }, back: null }, f(120, [])),
  said({ ...f(100, []), recommended: true }, f(120, []), [item({ kind: "flight" })]),
], ["headDirect", "headShorter", null, "headCheapestDirect", "headCheapestFlight", null]);
const slept = (labels: string[]) => stayConclusion({ items: [], options: opts([], [st("a", { recommended: true, labels }), st("b")]) })?.key ?? null;
eq("and the place's", [slept(["cheapest", "top_rated"]), slept(["top_rated"]), slept(["cheapest"]), slept([])], ["headTopCheapest", "headTopRated", "headCheapestStay", null]);
eq("one option is no comparison", flightConclusion({ items: [], options: opts([{ ...f(1, []), recommended: true }], []) }), null);

if (fails) process.exit(1);
console.log("all good");
