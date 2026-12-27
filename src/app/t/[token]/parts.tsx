import type { ReactNode } from "react";

import { currentIntl, listText, t } from "@/lib/app/i18n";
import {
  dayOf,
  daysLater,
  mapUrl,
  skyOf,
  wallClock,
  type Bring,
  type FlightLeg,
  type FlightOption,
  type SharedTrip,
  type Sky,
  type StayOption,
  type TripIdea,
  type TripItem,
  type TripStep,
  type TripWay,
} from "@/lib/trip-page/view";

import { Vote } from "./Votes";

import { CLOCK, SHORT_DAY, clock, clockText, currencyName, dayText, decimal, degrees, fmt, kilometres, money, offsetText, span } from "./words";

/** The pieces of a shared trip's page. What each one may say is settled by the server; none of them adds to it. */

/**
 * The one thing to do, as HiChat draws it (Alex, 22-Dec-2026): white with dark
 * ink in every look, never amber. A hairline and a soft shadow keep it a button
 * on Light's #F5F5F7 ground too.
 */
export const CTA = "flex h-[52px] w-full items-center justify-center rounded-[26px] border border-[var(--line)] bg-white px-6 text-center text-[16px] font-extrabold text-[#0F0F1A] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_18px_rgba(0,0,0,0.10)] transition-transform duration-150 ease-out active:scale-[0.97]";
export const PLAIN = "flex h-[48px] w-full items-center justify-center rounded-[24px] border border-[var(--chip-line)] bg-[var(--chip)] px-6 text-center text-[15px] font-extrabold transition-transform duration-150 ease-out active:scale-[0.97]";
export const QUIET = "text-[14px] font-bold underline decoration-[var(--chip-line)] underline-offset-4 hover:decoration-current";
export const CARD = "rounded-[22px] border border-[var(--line)] bg-[var(--card)] backdrop-blur-xl";
export const SUB = "text-[color:var(--sub)]";
export const DIM = "text-[color:var(--dim)]";
const TITLE = "text-[17px] font-extrabold leading-[22px]";

export function Chip({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <span className={`inline-flex min-h-[26px] shrink-0 items-center self-start whitespace-nowrap rounded-[13px] px-2.5 text-[12.5px] font-extrabold ${strong ? "bg-[var(--solid)] text-[color:var(--on-solid)]" : "border border-[var(--chip-line)] bg-[var(--chip)]"}`}>{children}</span>
  );
}

const pickText = (madeBy: string | null) => (madeBy ? t("publicPages.trip.picked", { name: madeBy }) : t("publicPages.trip.pickedNoName"));

/** Who chose it: the maker, or HOLD while nobody has. */
function Chosen({ picked, recommended, madeBy }: { picked: boolean; recommended?: boolean; madeBy: string | null }) {
  if (picked) return <Chip strong>{pickText(madeBy)}</Chip>;
  return recommended ? <Chip strong>{t("publicPages.trip.suggests")}</Chip> : null;
}

/** Something to know, in a line of its own. */
export function Notice({ icon, children }: { icon: "moon" | "clock" | "bell"; children: ReactNode }) {
  return (
    <p className={`flex items-start gap-2.5 px-1 text-[14px] leading-[20px] ${SUB}`}>
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-px shrink-0">
        {icon === "moon" ? <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z" /> : null}
        {icon === "clock" ? <path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 7.5V12l3 2" /> : null}
        {icon === "bell" ? <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15zM10 21h4" /> : null}
      </svg>
      <span>{children}</span>
    </p>
  );
}

/** A part of the trip still being looked for. The page reads itself again, and what is found takes its place. */
export function Searching({ children }: { children: ReactNode }) {
  return (
    <div role="status" className={`${CARD} flex min-h-[84px] items-center gap-3 px-4 py-4 text-[15px] font-bold`}>
      <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--ink)] motion-safe:animate-pulse" />
      {children}
    </div>
  );
}

const BRING_WORD = {
  document: "publicPages.trip.bringDocument",
  adapter: "publicPages.trip.bringAdapter",
  coat: "publicPages.trip.bringCoat",
  layers: "publicPages.trip.bringLayers",
  light: "publicPages.trip.bringLight",
  sun: "publicPages.trip.bringSun",
  umbrella: "publicPages.trip.bringUmbrella",
  shoes: "publicPages.trip.bringShoes",
} as const satisfies Record<Bring, string>;

const BRING_DRAWING: Record<Bring, string> = {
  document: "M6 3.5h12v17H6zM12 8a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM9 16.5h6",
  adapter: "M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4",
  coat: "M9 3.5 5 6 3.5 14h3V20.5h11V14h3L19 6l-4-2.5-3 4zM12 7.5v13",
  layers: "M9 4 3.5 7.5 5.5 12l2-1v9h9v-9l2 1 2-4.5L15 4a3 3 0 0 1-6 0z",
  light: "M8.5 4 4 7l2 3.5 1.5-.8V20h9V9.7l1.5.8L20 7l-4.5-3a3.5 3.5 0 0 1-7 0z",
  sun: "M3 10h18M4 10c0 4 1.5 6 4 6s3.5-2 4-4c.5 2 1.5 4 4 4s4-2 4-6",
  umbrella: "M3.5 12a8.5 8.5 0 0 1 17 0zM12 3.5V2.5M12 12v6.5a2 2 0 0 0 4 0",
  shoes: "M3.5 7v9.5h17V14c0-1.5-1-2.3-2.5-2.7L13.5 10 11 7c-2 1.5-5 1.5-7.5 0zM3.5 14h17",
};

/** The same list for everyone going. What one person packs is theirs, in the app. */
export function ToBring({ what, also = [] }: { what: readonly Bring[]; also?: readonly string[] }) {
  return (
    <ul className={`${CARD} grid gap-x-6 px-4 py-1.5 sm:grid-cols-2 lg:grid-cols-3`}>
      {also.map((label, n) => (
        <li key={`a${n}`} className="flex min-h-[48px] items-center gap-3 py-2 text-[15px] font-bold leading-[20px]" dir="auto">
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 text-[color:var(--sub)]">
            <circle cx="9" cy="8" r="3" />
            <circle cx="16.5" cy="9" r="2.5" />
            <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M14.5 14.3c.6-.2 1.3-.3 2-.3 2.3 0 4 1.5 4.5 4" />
          </svg>
          {label}
        </li>
      ))}
      {what.map((b) => (
        <li key={b} className="flex min-h-[48px] items-center gap-3 py-2 text-[15px] font-bold leading-[20px]">
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 text-[color:var(--sub)]">
            <path d={BRING_DRAWING[b]} />
          </svg>
          {t(BRING_WORD[b])}
        </li>
      ))}
    </ul>
  );
}

/** When the prices were read, in UTC's words and the reader's language: they move. */
export function AsOf({ at }: { at: string | null }) {
  if (!at) return null;
  return <p className={`px-1 text-[12.5px] ${DIM}`}>{t("publicPages.trip.asOf", { date: fmt(new Date(at), { day: "numeric", month: "long", timeZone: "UTC" }) })}</p>;
}

function Photo({ url }: { url: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a supplier's photo, any host.
    <img src={url} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-[84px] w-[84px] shrink-0 rounded-[16px] bg-[var(--chip)] object-cover" />
  );
}

// ── booked ──────────────────────────────────────────────────────────────────

/** Under a title: the route, the company and its number, or the venue. */
export function lineOf(i: TripItem): string | null {
  const f = i.facts;
  const route = i.from && i.to ? `${i.from} → ${i.to}` : f.fromIata && f.toIata ? `${f.fromIata} → ${f.toIata}` : null;
  const company = [f.airline ?? f.operator ?? f.company, f.flightNumber ?? f.trainNumber].filter(Boolean).join(" ");
  // "Lisbon to Rome" has said the route already.
  const said = !!route && (route === i.title || (!!i.from && !!i.to && i.title.includes(i.from) && i.title.includes(i.to)));
  const parts = [said ? null : route, company || null, f.venue && f.venue !== i.title ? f.venue : null];
  return parts.filter(Boolean).join(" · ") || null;
}

const statusOf = (i: TripItem) => (i.booked === false ? t("publicPages.trip.idea") : t("publicPages.trip.booked"));

/** Something in the plan: when, where from and to, nothing about what it cost. */
export function Booked({ item: i }: { item: TripItem }) {
  const clocks = !i.allDay && i.kind !== "stay";
  const endTz = i.endsTz ?? i.startsTz;
  const at = (iso: string, tz: string) => `${fmt(new Date(iso), { ...SHORT_DAY, timeZone: tz })}${clocks ? `, ${clock(iso, tz)}` : ""}`;
  // The same day twice says its date once: "Fri, Jan 15, 8:00 PM → 11:55 PM".
  const end = !i.endsAt ? null : clocks && dayOf(i.endsAt, endTz) === dayOf(i.startsAt, i.startsTz) ? clock(i.endsAt, endTz) : at(i.endsAt, endTz);
  return (
    <article className={`${CARD} flex gap-3.5 p-4`}>
      {i.photo ? <Photo url={i.photo} /> : null}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className={TITLE} dir="auto">
            {i.title}
          </h3>
          <Chip>{statusOf(i)}</Chip>
        </div>
        <p className="mt-1 text-[14.5px] font-bold tabular-nums">{[at(i.startsAt, i.startsTz), end].filter(Boolean).join(" → ")}</p>
        {lineOf(i) ? (
          <p className={`mt-0.5 text-[13.5px] ${SUB}`} dir="auto">
            {lineOf(i)}
          </p>
        ) : null}
      </div>
    </article>
  );
}

// ── flights ─────────────────────────────────────────────────────────────────

const airlineOf = (o: FlightOption) => o.airline ?? o.out.flights[0] ?? `${o.out.origin} → ${o.out.destination}`;
const local = (s: string, o: Intl.DateTimeFormatOptions) => fmt(wallClock(s), { ...o, timeZone: "UTC" });

function bagsText(o: FlightOption): string {
  return [
    o.bags.carryOn > 0 ? t("publicPages.trip.cabinBag") : t("publicPages.trip.noCabinBag"),
    o.bags.checked > 0 ? t("publicPages.trip.checkedBags", { count: o.bags.checked }) : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

/** "48 € more than the cheapest, but: direct and 2 h 25 min shorter." */
function whyText(o: FlightOption, currency: string): string | null {
  if (!o.why) return null;
  const reasons = [
    o.why.direct ? t("publicPages.trip.direct") : null,
    o.why.minutesLess ? t("publicPages.trip.whyShorter", { time: span(o.why.minutesLess) ?? "" }) : null,
    o.why.cabinBag ? t("publicPages.trip.cabinBag") : null,
  ].filter((r): r is string => !!r);
  if (!reasons.length) return null;
  const tag = currentIntl();
  // Mid sentence, so small letters; German keeps its nouns as they are.
  const said = /^de\b/.test(tag) ? reasons : reasons.map((r) => r.charAt(0).toLocaleLowerCase(tag) + r.slice(1));
  return t("publicPages.trip.whyFlight", { amount: money(o.why.more, currency), reasons: listText(said) });
}

function Clocks({ leg, big = false }: { leg: FlightLeg; big?: boolean }) {
  const later = daysLater(leg);
  return (
    // A route reads left to right in Arabic too; each clock keeps its own direction.
    <p dir="ltr" className={`font-extrabold tabular-nums rtl:text-right ${big ? "text-[20px] leading-[25px] tracking-[-0.3px]" : "text-[15px]"}`}>
      <bdi>{local(leg.departsLocal, CLOCK)}</bdi> <span className={big ? SUB : undefined}>{leg.origin}</span> → <bdi>{local(leg.arrivesLocal, CLOCK)}</bdi>
      {later > 0 ? <sup className="ms-0.5 text-[10.5px]">+{later}</sup> : null} <span className={big ? SUB : undefined}>{leg.destination}</span>
    </p>
  );
}

const stopsText = (leg: FlightLeg) => (leg.stops ? [t("publicPages.trip.stops", { count: leg.stops }), leg.via?.length ? leg.via.join(", ") : null].filter(Boolean).join(" ") : t("publicPages.trip.direct"));
const legFacts = (leg: FlightLeg) => [stopsText(leg), span(leg.durationMinutes), leg.flights.join(" + ") || null].filter(Boolean).join(" · ");

function Leg({ leg, name }: { leg: FlightLeg; name: string }) {
  return (
    <div>
      <p className={`text-[13px] font-bold ${SUB}`}>
        {name} · {local(leg.departsLocal, SHORT_DAY)}
      </p>
      <Clocks leg={leg} big />
      <p className={`mt-0.5 text-[13.5px] tabular-nums ${SUB}`}>{legFacts(leg)}</p>
    </div>
  );
}

function Price({ amount, currency, people }: { amount: number; currency: string; people: number }) {
  return (
    <p className="shrink-0 text-end">
      <span className="block text-[22px] font-extrabold leading-[26px] tracking-[-0.3px] tabular-nums">{money(amount, currency)}</span>
      {people > 1 ? <span className={`block text-[13px] font-bold tabular-nums ${SUB}`}>{t("publicPages.trip.each", { amount: money(amount / people, currency) })}</span> : null}
    </p>
  );
}

function flightLabels(o: FlightOption): string[] {
  return [
    // "HOLD suggests" has said it already.
    o.labels.includes("best") && !o.recommended ? t("publicPages.trip.best") : null,
    o.labels.includes("cheapest") ? t("publicPages.trip.cheapest") : null,
    o.labels.includes("no_early_start") ? t("publicPages.trip.noEarlyStart") : null,
  ].filter((l): l is string => !!l);
}

type Money = { currency: string; people: number };

export function Flight({ option: o, currency, people, madeBy }: { option: FlightOption; madeBy: string | null } & Money) {
  const labels = flightLabels(o);
  const facts = [bagsText(o), o.refundable ? t("publicPages.trip.refundable") : null].filter(Boolean).join(" · ");
  const why = whyText(o, currency);
  return (
    <article className={`${CARD} p-4 sm:p-5`}>
      {o.picked || o.recommended || labels.length ? (
        <div className="mb-3 flex flex-wrap gap-1.5">
          <Chosen picked={o.picked} recommended={o.recommended} madeBy={madeBy} />
          {labels.map((l) => (
            <Chip key={l}>{l}</Chip>
          ))}
        </div>
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className={TITLE}>{airlineOf(o)}</h3>
          {o.operatedBy?.length ? <p className={`text-[13.5px] ${SUB}`}>{t("publicPages.trip.operatedBy", { name: listText(o.operatedBy) })}</p> : null}
        </div>
        <Price amount={o.amount} currency={currency} people={people} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-6">
        <Leg leg={o.out} name={t("publicPages.trip.wayThere")} />
        {o.back ? <Leg leg={o.back} name={t("publicPages.trip.wayBack")} /> : null}
      </div>
      <p className={`mt-3 text-[13.5px] ${SUB}`}>{facts}</p>
      {why ? <p className="mt-2 text-[14.5px] font-bold leading-[20px]">{why}</p> : null}
      <Vote refOf={o.ref} />
    </article>
  );
}

const TH = `px-3 py-2.5 text-start text-[13px] font-bold ${SUB}`;
const TD = "border-t border-[var(--hair)] px-3 py-3 align-top";

/** The rest of the flights: cards on a phone, side by side on a wide screen. */
export function OtherFlights({ options, currency, people, madeBy }: { options: FlightOption[]; madeBy: string | null } & Money) {
  if (!options.length) return null;
  const back = options.some((o) => o.back);
  return (
    <>
      <div className="flex flex-col gap-2.5 md:hidden">
        {options.map((o, n) => (
          <Flight key={n} option={o} currency={currency} people={people} madeBy={madeBy} />
        ))}
      </div>
      <div className={`${CARD} hidden px-2 pb-1 md:block`}>
        <table className="w-full border-collapse">
          <caption className="sr-only">{t("publicPages.trip.otherFlights")}</caption>
          <thead>
            <tr>
              <th scope="col" className={TH}>{t("publicPages.trip.otherFlights")}</th>
              <th scope="col" className={TH}>{t("publicPages.trip.wayThere")}</th>
              {back ? <th scope="col" className={TH}>{t("publicPages.trip.wayBack")}</th> : null}
              <th scope="col" className={TH}>{t("publicPages.trip.bags")}</th>
              <th scope="col" className={`${TH} text-end`}>{t("publicPages.trip.price")}</th>
            </tr>
          </thead>
          <tbody>
            {options.map((o, n) => (
              <tr key={n}>
                <td className={TD}>
                  <span className="block text-[15px] font-extrabold">{airlineOf(o)}</span>
                  {o.operatedBy?.length ? <span className={`block text-[13px] ${SUB}`}>{t("publicPages.trip.operatedBy", { name: listText(o.operatedBy) })}</span> : null}
                  {flightLabels(o).length ? <span className={`block text-[13px] font-bold ${SUB}`}>{flightLabels(o).join(" · ")}</span> : null}
                  <Vote refOf={o.ref} />
                </td>
                {[o.out, ...(back ? [o.back] : [])].map((l, k) => (
                  <td key={k} className={TD}>
                    {l ? (
                      <>
                        <Clocks leg={l} />
                        <span className={`block text-[13px] tabular-nums ${SUB}`}>{legFacts(l)}</span>
                      </>
                    ) : null}
                  </td>
                ))}
                <td className={`${TD} max-w-[190px] text-[13.5px] ${SUB}`}>{bagsText(o)}</td>
                <td className={TD}>
                  <Price amount={o.amount} currency={currency} people={people} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ── stays ───────────────────────────────────────────────────────────────────

const perNight = (o: StayOption) => o.perNight ?? o.amount / Math.max(1, o.nights);

function ratingText(o: StayOption): string | null {
  if (!o.guestRating) return null;
  return [decimal(o.guestRating), o.reviewCount ? t("publicPages.trip.reviews", { count: o.reviewCount }) : null].filter(Boolean).join(" · ");
}

/** `lead`: the one suggested, with its photo beside it on a wide screen. */
export function Stay({ option: o, currency, people, madeBy, lead = false, href = null }: { option: StayOption; madeBy: string | null; lead?: boolean; href?: string | null } & Money) {
  const chips = [o.labels?.includes("cheapest") ? t("publicPages.trip.cheapest") : null, o.labels?.includes("top_rated") ? t("publicPages.trip.topRated") : null].filter((c): c is string => !!c);
  const where = [o.area, o.centreKm != null ? t("publicPages.trip.fromCentre", { distance: kilometres(o.centreKm) }) : null].filter(Boolean).join(" · ");
  const stars = o.stars ? "★".repeat(Math.min(5, Math.round(o.stars))) : null;
  return (
    <article className={`${CARD} flex flex-col overflow-hidden ${lead ? "md:flex-row" : ""}`}>
      {o.photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- a supplier's photo, any host.
        <img src={o.photo} alt="" loading="lazy" referrerPolicy="no-referrer" className={`w-full bg-[var(--chip)] object-cover ${lead ? "h-[230px] md:h-auto md:min-h-[280px] md:w-[46%]" : "h-[180px]"}`} />
      ) : null}
      <div className={`flex min-w-0 flex-1 flex-col p-4 ${lead ? "sm:p-5" : ""}`}>
        {o.picked || o.recommended || chips.length ? (
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            <Chosen picked={o.picked} recommended={o.recommended} madeBy={madeBy} />
            {chips.map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </div>
        ) : null}
        <h3 className={lead ? "text-[22px] font-extrabold leading-[27px] tracking-[-0.3px]" : TITLE} dir="auto">
          {o.name}
        </h3>
        {ratingText(o) || stars ? <p className="mt-1 text-[14px] font-bold tabular-nums">{[ratingText(o), stars].filter(Boolean).join(" · ")}</p> : null}
        {where ? (
          <p className={`mt-0.5 text-[13.5px] leading-[19px] ${SUB}`} dir="auto">
            {where}
          </p>
        ) : null}
        {o.room ? (
          <p className={`mt-0.5 text-[13.5px] leading-[19px] ${SUB}`} dir="auto">
            {o.room}
          </p>
        ) : null}
        {o.freeCancellation ? <p className={`mt-0.5 text-[13.5px] ${SUB}`}>{t("publicPages.trip.freeCancellation")}</p> : null}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1 pt-3">
          <p>
            <span className="block text-[22px] font-extrabold leading-[26px] tracking-[-0.3px] tabular-nums">{money(o.amount, currency)}</span>
            <span className={`block text-[13.5px] tabular-nums ${SUB}`}>
              {t("publicPages.trip.nights", { count: o.nights })} · {t("publicPages.trip.aNight", { amount: money(perNight(o), currency) })}
            </span>
          </p>
          {people > 1 ? <p className={`text-[13.5px] font-bold tabular-nums ${SUB}`}>{t("publicPages.trip.each", { amount: money(o.amount / people, currency) })}</p> : null}
        </div>
        {href ? (
          <a href={href} className={`mt-3 self-start ${QUIET}`}>
            {t("publicPages.trip.seeHotel")}
          </a>
        ) : null}
        <Vote refOf={o.ref} />
      </div>
    </article>
  );
}

/** Every place side by side, on a screen wide enough to read it. */
export function CompareStays({ options, currency }: { options: StayOption[]; currency: string }) {
  if (options.length < 2) return null;
  const centre = options.some((o) => o.centreKm != null);
  return (
    <div className={`${CARD} hidden px-2 pb-1 md:block`}>
      <table className="w-full border-collapse text-[14px] tabular-nums">
        <caption className="sr-only">{t("publicPages.trip.compare")}</caption>
        <thead>
          <tr>
            <th scope="col" className={TH}>{t("publicPages.trip.compare")}</th>
            <th scope="col" className={TH}>{t("publicPages.trip.rating")}</th>
            {centre ? <th scope="col" className={TH}>{t("publicPages.trip.toCentre")}</th> : null}
            <th scope="col" className={TH}>{t("publicPages.trip.freeCancellation")}</th>
            <th scope="col" className={`${TH} text-end`}>{t("publicPages.trip.perNight")}</th>
            <th scope="col" className={`${TH} text-end`}>{t("publicPages.trip.total")}</th>
          </tr>
        </thead>
        <tbody>
          {options.map((o, n) => (
            <tr key={n}>
              <th scope="row" className={`${TD} text-start text-[15px] font-extrabold`} dir="auto">
                {o.name}
              </th>
              <td className={TD}>{ratingText(o) ?? ""}</td>
              {centre ? <td className={TD}>{o.centreKm != null ? kilometres(o.centreKm) : ""}</td> : null}
              <td className={TD}>{o.freeCancellation ? t("publicPages.trip.yes") : t("publicPages.trip.no")}</td>
              <td className={`${TD} text-end`}>{money(perNight(o), currency)}</td>
              <td className={`${TD} text-end font-extrabold`}>{money(o.amount, currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── days ────────────────────────────────────────────────────────────────────

/** "12 min walk from where you stay", between two rows of a day. */
export function wayText(w: TripWay): string {
  const how = t(w.mode === "walk" ? "publicPages.trip.wayWalk" : w.mode === "transit" ? "publicPages.trip.wayTransit" : "publicPages.trip.wayCar", { time: span(w.minutes) ?? "" });
  return w.from === "stay" ? t("publicPages.trip.wayFromStay", { way: how }) : how;
}

function Way({ way }: { way: TripWay }) {
  return (
    <li className={`flex items-center gap-3 py-1 text-[13px] font-bold ${SUB}`}>
      <span className="flex w-[70px] shrink-0 justify-center" aria-hidden>
        <span className="h-4 border-s border-dashed border-[var(--chip-line)]" />
      </span>
      <span className="tabular-nums">{wayText(way)}</span>
    </li>
  );
}

function Row({ time, title, line, chip }: { time: string; title: string; line: string | null; chip?: string | null }) {
  return (
    <li className="flex gap-3 border-t border-[var(--hair)] py-3 first:border-t-0 last:pb-0.5 [li+&]:border-t-0">
      <span className={`w-[70px] shrink-0 pt-px text-[13.5px] font-bold tabular-nums ${SUB}`}>{time}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold leading-[20px]" dir="auto">
          {title}
        </span>
        {line ? (
          <span className={`block text-[13.5px] leading-[19px] ${SUB}`} dir="auto">
            {line}
          </span>
        ) : null}
      </span>
      {chip ? <Chip>{chip}</Chip> : null}
    </li>
  );
}

export function DayItem({ item: i }: { item: TripItem }) {
  const line = [lineOf(i), dietText(i)].filter(Boolean).join(" · ") || null;
  const row = <Row time={i.allDay ? t("publicPages.trip.allDay") : clock(i.startsAt, i.startsTz)} title={i.title} line={line} chip={i.booked === false ? t("publicPages.trip.idea") : null} />;
  return i.way ? (
    <>
      <Way way={i.way} />
      {row}
    </>
  ) : (
    row
  );
}

export function DayStep({ step: s }: { step: TripStep }) {
  if (s.step === "airport") return <Row time={clockText(s.time)} title={t("publicPages.trip.atAirport")} line={[s.from, s.flight].filter(Boolean).join(" · ") || null} />;
  const lands = s.landsTime ? t("publicPages.trip.landsAt", { time: [s.landsDay && s.landsDay !== s.day ? dayText(s.landsDay, SHORT_DAY) : null, clockText(s.landsTime)].filter(Boolean).join(", ") }) : null;
  return <Row time={clockText(s.time)} title={t("publicPages.trip.flyTo", { from: s.from ?? "", to: s.to ?? "" })} line={[s.flight, lands].filter(Boolean).join(" · ") || null} chip={t("publicPages.trip.idea")} />;
}

// ── food and plans ──────────────────────────────────────────────────────────

const DIETS: Record<string, string> = { gluten_free: "dietGlutenFree", vegan: "dietVegan", vegetarian: "dietVegetarian", halal: "dietHalal", kosher: "dietKosher" };
export const dietText = (i: TripItem) => (i.facts.diet && DIETS[i.facts.diet] ? t(`publicPages.trip.${DIETS[i.facts.diet]}` as "publicPages.trip.dietVegan") : null);

export function Place({ item: i }: { item: TripItem }) {
  const map = mapUrl(i);
  const diet = dietText(i);
  const facts = [i.facts.cuisine, i.facts.priceBand].filter(Boolean).join(" · ");
  return (
    <article className={`${CARD} flex gap-3.5 p-4`}>
      {i.photo ? <Photo url={i.photo} /> : null}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className={TITLE} dir="auto">
            {i.title}
          </h3>
          <Chip>{statusOf(i)}</Chip>
        </div>
        <p className="mt-1 text-[14px] font-bold tabular-nums">
          {fmt(new Date(i.startsAt), { ...SHORT_DAY, timeZone: i.startsTz })}
          {i.allDay ? "" : `, ${clock(i.startsAt, i.startsTz)}`}
        </p>
        {facts ? <p className={`mt-0.5 text-[13.5px] ${SUB}`}>{facts}</p> : null}
        {i.address ? (
          <p className={`mt-0.5 text-[13.5px] leading-[19px] ${SUB}`} dir="auto">
            {i.address}
          </p>
        ) : null}
        {diet ? (
          <p className="mt-1.5 text-[13.5px] leading-[19px]">
            <b>{diet}.</b> <span className={SUB}>{t("publicPages.trip.dietNote")}</span>
          </p>
        ) : null}
        {i.bookUrl || map ? (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {i.bookUrl ? (
              <a href={i.bookUrl} target="_blank" rel="noreferrer noopener" className={QUIET}>
                {t("publicPages.trip.bookTable")}
              </a>
            ) : null}
            {map ? (
              <a href={map} target="_blank" rel="noreferrer noopener" className={QUIET}>
                {t("publicPages.trip.openMap")}
              </a>
            ) : null}
          </p>
        ) : null}
      </div>
    </article>
  );
}

/** A place still to choose: its photo, what it is, and a vote. Choosing it happens in HOLD. */
export function Idea({ idea: i }: { idea: TripIdea }) {
  const facts = [
    i.rating ? `★ ${decimal(i.rating)}${i.reviews ? ` (${new Intl.NumberFormat(currentIntl()).format(i.reviews)})` : ""}` : null,
    i.cuisine,
    i.priceBand,
    i.from ? t("publicPages.trip.fromPrice", { amount: money(i.from.amount, i.from.currency) }) : null,
    span(i.minutes),
  ]
    .filter(Boolean)
    .join(" · ");
  const diet = i.diet && DIETS[i.diet] ? t(`publicPages.trip.${DIETS[i.diet]}` as "publicPages.trip.dietVegan") : null;
  const map = mapUrl(i);
  return (
    <article className={`${CARD} flex flex-col overflow-hidden`}>
      {i.photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- a supplier's photo, any host.
        <img src={i.photo} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-[150px] w-full bg-[var(--chip)] object-cover" />
      ) : null}
      <div className="flex flex-1 flex-col p-4">
        <h3 className={TITLE} dir="auto">
          {i.title}
        </h3>
        {facts ? <p className={`mt-1 text-[13.5px] font-bold tabular-nums ${SUB}`}>{facts}</p> : null}
        {i.address ? (
          <p className={`mt-0.5 text-[13.5px] leading-[19px] ${SUB}`} dir="auto">
            {i.address}
          </p>
        ) : null}
        {diet ? (
          <p className="mt-1.5 text-[13.5px] leading-[19px]">
            <b>{diet}.</b> <span className={SUB}>{t("publicPages.trip.dietNote")}</span>
          </p>
        ) : null}
        {i.bookUrl || map ? (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {i.bookUrl ? (
              <a href={i.bookUrl} target="_blank" rel="noreferrer noopener" className={QUIET}>
                {t("publicPages.trip.seeOnOpenTable")}
              </a>
            ) : null}
            {map ? (
              <a href={map} target="_blank" rel="noreferrer noopener" className={QUIET}>
                {t("publicPages.trip.openMap")}
              </a>
            ) : null}
          </p>
        ) : null}
        <div className="mt-auto">
          <Vote refOf={i.ref} />
        </div>
      </div>
    </article>
  );
}

// ── before you go ───────────────────────────────────────────────────────────

export function Before({ trip }: { trip: SharedTrip }) {
  const w = trip.weather;
  const a = trip.about;
  const docs = a ? { schengen: "docsEu", eu: "docsEu", uk: "docsUk", passport: "docsPassport" }[a.docs.kind] : null;
  const clockMove = a?.clock?.from ? t(a.clock.minutes > 0 ? "publicPages.trip.clockAhead" : "publicPages.trip.clockBehind", { time: offsetText(a.clock.minutes), place: a.clock.from }) : null;
  return (
    <>
      {w?.days.length ? (
        <div className={`${CARD} py-4`}>
          <h3 className="px-4 text-[16px] font-extrabold">{t("publicPages.trip.weather")}</h3>
          <ul className="mt-3 flex gap-5 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {w.days.map((d) => (
              <li key={d.day} className="flex w-[58px] shrink-0 flex-col items-center gap-1 text-center">
                <span className={`whitespace-nowrap text-[13px] font-bold ${SUB}`}>{dayText(d.day, { weekday: "short", day: "numeric", timeZone: "UTC" })}</span>
                <SkyIcon sky={skyOf(d.code)} size={26} />
                <span className="text-[15px] font-extrabold tabular-nums">{degrees(d.max)}</span>
                <span className={`text-[13px] font-bold tabular-nums ${SUB}`}>{degrees(d.min)}</span>
                {d.rainChance && d.rainChance >= 20 ? <span className={`text-[12px] tabular-nums ${SUB}`}>{t("publicPages.trip.rain", { percent: d.rainChance })}</span> : null}
              </li>
            ))}
          </ul>
          <p className={`mt-3 px-4 text-[12px] ${DIM}`}>
            {w.days.some((d) => d.usual) ? `${t("publicPages.trip.usualWeather")} · ` : ""}
            {w.credit}
          </p>
        </div>
      ) : null}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        <Fact title={t("publicPages.trip.papers")} body={docs ? t(`publicPages.trip.${docs}` as "publicPages.trip.docsEu") : t("publicPages.trip.papersBody")}>
          {a?.docs.url ? (
            <a href={a.docs.url} target="_blank" rel="noreferrer noopener" className={`mt-2 inline-block ${QUIET}`}>
              {t("publicPages.trip.official")}
            </a>
          ) : null}
        </Fact>
        {a?.currency ? <Fact title={t("publicPages.trip.money")} body={t("publicPages.trip.moneyBody", { currency: currencyName(a.currency) })} /> : null}
        {clockMove ? <Fact title={t("publicPages.trip.clock")} body={clockMove} /> : null}
        {trip.plugs?.length ? <Fact title={t("publicPages.trip.plugs")} body={t("publicPages.trip.plugsBody", { types: listText(trip.plugs, "disjunction") })} /> : null}
        {a?.emergency ? <Fact title={t("publicPages.trip.emergency")} body={t("publicPages.trip.emergencyBody", { number: a.emergency })} /> : null}
      </div>
    </>
  );
}

function Fact({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <div className={`${CARD} px-4 py-3.5`}>
      <h3 className="text-[16px] font-extrabold">{title}</h3>
      <p className={`mt-0.5 text-[14.5px] leading-[20px] ${SUB}`}>{body}</p>
      {children}
    </div>
  );
}

const CLOUD = "M7 18.5h9.5a4 4 0 0 0 .6-7.95 5.6 5.6 0 0 0-10.8-1.2A4.6 4.6 0 0 0 7 18.5z";
const HIGH = "M7 14.5h9.5a3.6 3.6 0 0 0 .5-7.15 5.2 5.2 0 0 0-10-1.1A4.2 4.2 0 0 0 7 14.5z";

export function SkyIcon({ sky, size }: { sky: Sky; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
      {sky === "sun" ? <path d="M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /> : null}
      {sky === "partly" ? (
        <>
          <path d="M15.5 6.2a3.6 3.6 0 0 1 4.3 5M17 1.8v1.4M21.8 5l-1.1.9M23 10h-1.4" />
          <path d="M5.8 20h8.7a3.7 3.7 0 0 0 .5-7.35 5.2 5.2 0 0 0-10-1.05A4.25 4.25 0 0 0 5.8 20z" />
        </>
      ) : null}
      {sky === "cloud" ? <path d={CLOUD} /> : null}
      {sky === "fog" ? <path d={`${HIGH}M5 18h14M8 21.5h8`} /> : null}
      {sky === "rain" ? <path d={`${HIGH}M8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3`} /> : null}
      {sky === "snow" ? <path d={`${HIGH}M8 18.2v.01M12 18.2v.01M16 18.2v.01M10 21.2v.01M14 21.2v.01`} strokeWidth={2} /> : null}
      {sky === "storm" ? <path d={`${HIGH}M12.5 16.5l-2.2 3h3l-1.8 3`} /> : null}
    </svg>
  );
}
