/** npx sucrase-node src/lib/trip-page/view.check.ts */
import { dayOf, daysLater, daysOf, mapUrl, orderFlights, photoAt, skyOf, stillOpen, wallClock, type FlightOption, type TripItem } from "./view";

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
eq("days in order, all day first, no empty day", days.map((d) => [d.day, d.items.map((i) => i.title), !!d.weather]), [["2027-01-15", ["first"], false], ["2027-01-16", ["fair", "late"], true]]);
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

if (fails) process.exit(1);
console.log("all good");
