import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache, type ReactNode } from "react";

import { Refresh } from "@/app/f/[token]/Refresh";
import { DownloadLink } from "@/components/site/DownloadLink";
import { currentIntl, listText, t } from "@/lib/app/i18n";
import { fmtFiat } from "@/lib/app/i18n/format";
import { applyRequestLocale } from "@/lib/app/i18n/server";
import { getSharedTrip } from "@/lib/trip-page/server";
import {
  GETTING_THERE,
  PLACES,
  dayOf,
  daysLater,
  daysOf,
  mapUrl,
  orderFlights,
  orderStays,
  photoAt,
  skyOf,
  stillOpen,
  wallClock,
  type FlightLeg,
  type FlightOption,
  type SharedTrip,
  type Sky,
  type StayOption,
  type TripItem,
} from "@/lib/trip-page/view";

import { Frame, Note } from "./Frame";
import { OpenInHold } from "./OpenInHold";

/**
 * /t/<token>: a trip somebody shared (16-Dec-2026), for anybody with the link
 * and no account. The photo and what is still to choose, how they get there,
 * where they stay, day by day, food and plans, before you go. Drawn from the
 * live plan on every read, so it never goes out of date.
 *
 * The backend decides what may be seen (trips/trip-page/trip-page.ts): no
 * codes, tickets, names, street of a stay, or anything paid. This page has
 * nothing else to leak. Who owes whom is in the app only.
 *
 * The token is the only key: never cached (`force-dynamic`, and `no-store`
 * from next.config.js), never indexed (noindex here and `X-Robots-Tag`), never
 * sent on as a Referer, replaced in analytics. It is NOT in robots.txt, unlike
 * /f/: Twitterbot and LinkedIn obey that file, and a trip sent to friends
 * needs its picture and title.
 */

export const dynamic = "force-dynamic";

const load = cache((token: string) => getSharedTrip(token, headers()));

const titleOf = (trip: SharedTrip) => trip.name || trip.place || t("publicPages.trip.untitled");

export async function generateMetadata({ params }: { params: { token: string } }): Promise<Metadata> {
  await applyRequestLocale();
  const found = await load(params.token);
  const base: Metadata = {
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
    referrer: "no-referrer",
    alternates: { canonical: null },
  };
  if (found.kind === "hold_only") {
    const title = t("publicPages.trip.holdOnlyTitle");
    return { ...base, title, openGraph: { title, siteName: "HOLD" } };
  }
  if (found.kind !== "found") return { ...base, title: "HOLD" };
  const { trip } = found;
  const title = titleOf(trip);
  const description = [rangeOf(trip), trip.madeBy ? t("publicPages.trip.by", { name: trip.madeBy }) : null].filter(Boolean).join(" · ") || t("publicPages.trip.metaDescription");
  const images = trip.cover ? [{ url: photoAt(trip.cover.url, 1200, 630), width: 1200, height: 630, alt: title }] : undefined;
  return {
    ...base,
    title,
    description,
    openGraph: { title, description, siteName: "HOLD", ...(images ? { images } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images: images.map((i) => i.url) } : {}) },
  };
}

// ── words for times and money ───────────────────────────────────────────────

function fmt(at: Date, options: Intl.DateTimeFormatOptions): string {
  try {
    return new Intl.DateTimeFormat(currentIntl(), options).format(at);
  } catch {
    return new Intl.DateTimeFormat(currentIntl(), { ...options, timeZone: "UTC" }).format(at);
  }
}
const CLOCK: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit" };
const clock = (iso: string, timeZone: string) => fmt(new Date(iso), { ...CLOCK, timeZone });
const DAY: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" };
const SHORT_DAY: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" };
const dayText = (day: string, o = DAY) => fmt(new Date(`${day}T00:00:00Z`), o);

function rangeOf(trip: Pick<SharedTrip, "startsOn" | "endsOn">): string | null {
  if (!trip.startsOn) return null;
  const a = new Date(`${trip.startsOn}T00:00:00Z`);
  const b = new Date(`${trip.endsOn ?? trip.startsOn}T00:00:00Z`);
  const f = new Intl.DateTimeFormat(currentIntl(), { day: "numeric", month: "short", timeZone: "UTC" }) as Intl.DateTimeFormat & { formatRange?: (x: Date, y: Date) => string };
  return a.getTime() === b.getTime() || !f.formatRange ? f.format(a) : f.formatRange(a, b);
}

function span(minutes: number | null): string | null {
  if (!minutes || minutes < 1) return null;
  const h = Math.floor(minutes / 60);
  return h > 0 ? t("publicPages.flight.hoursMinutes", { h, m: minutes % 60 }) : t("publicPages.flight.minutes", { m: minutes });
}

const money = (amount: number, currency: string) => fmtFiat(amount, currency, { whole: true });
/** Fahrenheit for a browser set to the United States first, Celsius for everybody else. */
const degrees = (c: number) => `${/^en-US\b/i.test(headers().get("accept-language") ?? "") ? Math.round((c * 9) / 5 + 32) : c}°`;

// ── the page ────────────────────────────────────────────────────────────────

export default async function SharedTripPage({ params }: { params: { token: string } }) {
  await applyRequestLocale();
  const found = await load(params.token);
  if (found.kind === "missing") notFound();

  if (found.kind === "unreachable") {
    return (
      <Frame>
        <Note title={t("publicPages.trip.unreachableTitle")} body={t("publicPages.trip.unreachableBody")}>
          <Refresh seconds={60} />
        </Note>
      </Frame>
    );
  }
  if (found.kind === "hold_only") {
    return (
      <Frame>
        <Note title={t("publicPages.trip.holdOnlyTitle")} body={t("publicPages.trip.holdOnlyBody")}>
          <div className="mt-5 flex w-full max-w-[340px] flex-col items-center gap-4">
            <OpenInHold token={params.token} className={CTA} otherwise={<p className="text-[15px] font-bold">{t("publicPages.trip.holdOnlyPhone")}</p>}>
              {t("publicPages.trip.openInHold")}
            </OpenInHold>
            <DownloadLink className={QUIET}>{t("publicPages.trip.getHold")}</DownloadLink>
          </div>
        </Note>
      </Frame>
    );
  }
  return (
    <Frame>
      <Trip trip={found.trip} token={params.token} />
    </Frame>
  );
}

const CTA = "flex h-[52px] w-full items-center justify-center rounded-[26px] bg-[#FFB703] px-6 text-[16px] font-extrabold text-[#0A0500] transition-opacity active:opacity-80";
const QUIET = "text-[14px] font-bold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white";
const CARD = "rounded-[22px] border border-white/[0.12] bg-[rgba(13,24,32,0.66)] backdrop-blur-xl";
const SUB = "text-[#C8D0D9]";

function Trip({ trip, token }: { trip: SharedTrip; token: string }) {
  const days = daysOf(trip);
  const rides = trip.items.filter((i) => GETTING_THERE.has(i.kind));
  const stays = trip.items.filter((i) => i.kind === "stay");
  const places = trip.items.filter((i) => PLACES.has(i.kind));
  const { options } = trip;
  const open = stillOpen(trip);

  const sections: Array<{ id: string; title: string; body: ReactNode }> = [];
  if (rides.length || options?.flights) {
    sections.push({
      id: "getting-there",
      title: t("publicPages.trip.gettingThere"),
      body: (
        <>
          {rides.map((i, n) => (
            <Booked key={n} item={i} />
          ))}
          {options?.flights ? (
            <>
              {orderFlights(options.flights.options).map((o, n) => (
                <Flight key={n} option={o} currency={options.currency} people={options.people} madeBy={trip.madeBy} />
              ))}
              <AsOf at={options.flights.asOf} />
            </>
          ) : null}
        </>
      ),
    });
  }
  if (stays.length || options?.stays) {
    sections.push({
      id: "stay",
      title: t("publicPages.trip.stay"),
      body: (
        <>
          {stays.map((i, n) => (
            <Booked key={n} item={i} />
          ))}
          {options?.stays ? (
            <>
              {orderStays(options.stays.options).map((o, n) => (
                <Stay key={n} option={o} currency={options.currency} people={options.people} madeBy={trip.madeBy} />
              ))}
              <AsOf at={options.stays.asOf} />
            </>
          ) : null}
        </>
      ),
    });
  }
  if (days.length) {
    sections.push({
      id: "days",
      title: t("publicPages.trip.days"),
      body: days.map((d) => (
        <div key={d.day} className={`${CARD} px-4 py-3.5`}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[16px] font-extrabold first-letter:uppercase">{dayText(d.day)}</h3>
            {d.weather ? (
              <span className={`flex shrink-0 items-center gap-1.5 text-[13.5px] font-bold tabular-nums ${SUB}`}>
                <SkyIcon sky={skyOf(d.weather.code)} size={18} />
                {degrees(d.weather.max)}
              </span>
            ) : null}
          </div>
          <ul className="mt-2">
            {d.items.map((i, n) => (
              <li key={n} className="flex gap-3 border-t border-white/[0.08] py-2.5 first:border-t-0 last:pb-0.5">
                <span className={`w-[70px] shrink-0 pt-px text-[13.5px] font-bold tabular-nums ${SUB}`}>{i.allDay ? t("publicPages.trip.allDay") : clock(i.startsAt, i.startsTz)}</span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-bold leading-[20px]" dir="auto">
                    {i.title}
                  </span>
                  {lineOf(i) ? (
                    <span className={`block text-[13.5px] leading-[19px] ${SUB}`} dir="auto">
                      {lineOf(i)}
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )),
    });
  }
  if (places.length) {
    sections.push({ id: "places", title: t("publicPages.trip.places"), body: places.map((i, n) => <Place key={n} item={i} />) });
  }
  sections.push({ id: "before", title: t("publicPages.trip.before"), body: <Before trip={trip} /> });

  const range = rangeOf(trip);
  const facts = [range, trip.people > 1 ? t("publicPages.trip.people", { count: trip.people }) : null].filter(Boolean).join(" · ");

  return (
    <>
      <Refresh seconds={300} />
      <main className="flex flex-1 flex-col">
        <section className={`relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-[26px] ${trip.cover ? "" : "border border-white/[0.12]"} bg-[rgba(13,24,32,0.5)] px-5 pb-5 pt-28`}>
          {trip.cover ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash asks for its photos to be loaded from its own address. */}
              <img src={photoAt(trip.cover.url, 1280, 860)} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,25,41,0.05)_20%,rgba(10,25,41,0.92)_100%)]" />
            </>
          ) : null}
          <div className="relative">
            {trip.madeBy ? <p className="text-[14px] font-bold text-[#E3EAF0]">{t("publicPages.trip.by", { name: trip.madeBy })}</p> : null}
            <h1 className="mt-0.5 text-[34px] font-extrabold leading-[38px] tracking-[-0.8px]" dir="auto">
              {titleOf(trip)}
            </h1>
            {facts ? <p className="mt-1.5 text-[16px] font-bold text-[#E3EAF0]">{facts}</p> : null}
            {open.length ? (
              <p className="mt-3 inline-flex rounded-[16px] border border-white/[0.26] bg-white/[0.14] px-3 py-1.5 text-[13.5px] font-bold backdrop-blur-md">
                {t("publicPages.trip.toChoose", { what: listText(open.map((o) => t(o === "flight" ? "publicPages.trip.whatFlight" : "publicPages.trip.whatStay"))) })}
              </p>
            ) : null}
          </div>
        </section>
        {trip.cover?.credit ? (
          <p className="mt-1.5 px-1 text-end text-[11.5px] text-[#9FB7C2]">
            <a href={trip.cover.credit.url} rel="noreferrer noopener" target="_blank" className="hover:underline">
              {trip.cover.credit.name}
            </a>
            {" / Unsplash"}
          </p>
        ) : null}

        {sections.length > 2 ? (
          <nav aria-label={t("publicPages.trip.sections")} className="sticky top-0 z-10 -mx-4 mt-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ul className="flex w-max gap-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex h-9 items-center rounded-[18px] border border-white/[0.18] bg-[rgba(13,32,48,0.82)] px-4 text-[14px] font-bold backdrop-blur-xl active:opacity-70">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        {trip.items.length || options ? null : <p className={`${CARD} mt-4 px-4 py-4 text-[15px] leading-[21px] ${SUB}`}>{t("publicPages.trip.empty")}</p>}

        {sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-6 scroll-mt-14">
            <h2 className="mb-2.5 px-1 text-[21px] font-extrabold tracking-[-0.3px]">{s.title}</h2>
            <div className="flex flex-col gap-2.5">{s.body}</div>
          </section>
        ))}

        <footer className="mt-10 flex flex-col items-center gap-3.5 text-center">
          {trip.joinUrl ? (
            <a href={trip.joinUrl} rel="noreferrer" className={CTA}>
              {t("publicPages.trip.join")}
            </a>
          ) : (
            <DownloadLink className={CTA}>{t("publicPages.trip.getHold")}</DownloadLink>
          )}
          <OpenInHold token={token} className={QUIET}>
            {t("publicPages.trip.openInHold")}
          </OpenInHold>
          <p className="text-[12.5px] leading-[18px] text-[#9FB7C2]">
            {t("publicPages.flight.madeWith")}
            <br />
            {t("publicPages.trip.ends", { date: fmt(new Date(trip.expiresAt), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) })}
          </p>
        </footer>
      </main>
    </>
  );
}

// ── parts ───────────────────────────────────────────────────────────────────

/** Under a title: the route, the company and its number, or the venue. */
function lineOf(i: TripItem): string | null {
  const f = i.facts;
  const route = i.from && i.to ? `${i.from} → ${i.to}` : f.fromIata && f.toIata ? `${f.fromIata} → ${f.toIata}` : null;
  const company = [f.airline ?? f.operator ?? f.company, f.flightNumber ?? f.trainNumber].filter(Boolean).join(" ");
  // "Lisbon to Rome" has said the route already.
  const said = !!route && (route === i.title || (!!i.from && !!i.to && i.title.includes(i.from) && i.title.includes(i.to)));
  const parts = [said ? null : route, company || null, f.venue && f.venue !== i.title ? f.venue : null];
  return parts.filter(Boolean).join(" · ") || null;
}

function Chip({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <span className={`inline-flex h-[26px] items-center rounded-[13px] px-2.5 text-[12.5px] font-extrabold ${strong ? "bg-white text-[#0a1929]" : "border border-white/[0.26] bg-white/[0.14]"}`}>{children}</span>
  );
}

/** Something already booked: when, where from and to, nothing about what it cost. */
function Booked({ item: i }: { item: TripItem }) {
  const stay = i.kind === "stay";
  const clocks = !i.allDay && !stay;
  const endTz = i.endsTz ?? i.startsTz;
  const at = (iso: string, tz: string) => `${fmt(new Date(iso), { ...SHORT_DAY, timeZone: tz })}${clocks ? `, ${clock(iso, tz)}` : ""}`;
  // The same day twice says its date once: "Fri, Jan 15, 8:00 PM → 11:55 PM".
  const end = !i.endsAt ? null : clocks && dayOf(i.endsAt, endTz) === dayOf(i.startsAt, i.startsTz) ? clock(i.endsAt, endTz) : at(i.endsAt, endTz);
  const when = [at(i.startsAt, i.startsTz), end].filter(Boolean).join(" → ");
  return (
    <article className={`${CARD} flex gap-3.5 overflow-hidden p-4`}>
      {i.photo ? <Photo url={i.photo} /> : null}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[16.5px] font-extrabold leading-[21px]" dir="auto">
            {i.title}
          </h3>
          <Chip>{t("publicPages.trip.booked")}</Chip>
        </div>
        <p className="mt-1 text-[14.5px] font-bold tabular-nums">{when}</p>
        {lineOf(i) ? <p className={`mt-0.5 text-[13.5px] ${SUB}`} dir="auto">{lineOf(i)}</p> : null}
      </div>
    </article>
  );
}

function Photo({ url }: { url: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a supplier's photo, any host.
    <img src={url} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-[84px] w-[84px] shrink-0 rounded-[16px] bg-white/[0.06] object-cover" />
  );
}

function Price({ amount, currency, people }: { amount: number; currency: string; people: number }) {
  return (
    <p className="shrink-0 text-end">
      <span className="block text-[19px] font-extrabold leading-[23px] tabular-nums">{money(amount, currency)}</span>
      {people > 1 ? <span className={`block text-[13px] font-bold tabular-nums ${SUB}`}>{t("publicPages.trip.each", { amount: money(amount / people, currency) })}</span> : null}
    </p>
  );
}

const pickText = (madeBy: string | null) => (madeBy ? t("publicPages.trip.picked", { name: madeBy }) : t("publicPages.trip.pickedNoName"));

function Flight({ option: o, currency, people, madeBy }: { option: FlightOption; currency: string; people: number; madeBy: string | null }) {
  const labels = [
    o.labels.includes("best") ? t("publicPages.trip.best") : null,
    o.labels.includes("cheapest") ? t("publicPages.trip.cheapest") : null,
    o.labels.includes("no_early_start") ? t("publicPages.trip.noEarlyStart") : null,
  ].filter((l): l is string => !!l);
  return (
    <article className={`${CARD} p-4`}>
      {o.picked || labels.length ? (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {o.picked ? <Chip strong>{pickText(madeBy)}</Chip> : null}
          {labels.map((l) => (
            <Chip key={l}>{l}</Chip>
          ))}
        </div>
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[16.5px] font-extrabold leading-[21px]">{o.airline ?? o.out.flights[0] ?? `${o.out.origin} → ${o.out.destination}`}</h3>
          <Leg leg={o.out} />
          {o.back ? <Leg leg={o.back} /> : null}
        </div>
        <Price amount={o.amount} currency={currency} people={people} />
      </div>
    </article>
  );
}

function Leg({ leg }: { leg: FlightLeg }) {
  const at = (local: string, o: Intl.DateTimeFormatOptions) => fmt(wallClock(local), { ...o, timeZone: "UTC" });
  const later = daysLater(leg);
  const facts = [at(leg.departsLocal, SHORT_DAY), leg.stops ? t("publicPages.trip.stops", { count: leg.stops }) : t("publicPages.trip.direct"), span(leg.durationMinutes)].filter(Boolean).join(" · ");
  return (
    <div className="mt-2">
      {/* A route reads left to right in Arabic too; each clock keeps its own direction. */}
      <p dir="ltr" className="text-[15px] font-bold tabular-nums rtl:text-right">
        <bdi>{at(leg.departsLocal, CLOCK)}</bdi> {leg.origin} → <bdi>{at(leg.arrivesLocal, CLOCK)}</bdi>
        {later > 0 ? <sup className="ms-0.5 text-[10.5px]">+{later}</sup> : null} {leg.destination}
      </p>
      <p className={`text-[13.5px] ${SUB}`}>{facts}</p>
    </div>
  );
}

function Stay({ option: o, currency, people, madeBy }: { option: StayOption; currency: string; people: number; madeBy: string | null }) {
  const facts = [
    o.guestRating ? new Intl.NumberFormat(currentIntl(), { maximumFractionDigits: 1 }).format(o.guestRating) : null,
    o.stars ? "★".repeat(Math.min(5, Math.round(o.stars))) : null,
    o.area,
  ].filter(Boolean);
  return (
    <article className={`${CARD} p-4`}>
      {o.picked ? (
        <div className="mb-3">
          <Chip strong>{pickText(madeBy)}</Chip>
        </div>
      ) : null}
      <div className="flex gap-3.5">
        {o.photo ? <Photo url={o.photo} /> : null}
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[16.5px] font-extrabold leading-[21px]" dir="auto">
            {o.name}
          </h3>
          {facts.length ? <p className={`mt-1 line-clamp-2 text-[13.5px] leading-[18px] ${SUB}`}>{facts.join(" · ")}</p> : null}
          <p className={`mt-0.5 text-[13.5px] ${SUB}`}>
            {t("publicPages.trip.nights", { count: o.nights })}
            {o.freeCancellation ? ` · ${t("publicPages.trip.freeCancellation")}` : ""}
          </p>
          <p className="mt-1.5 text-[18px] font-extrabold tabular-nums">
            {money(o.amount, currency)}
            {people > 1 ? <span className={`ms-2 text-[13px] font-bold ${SUB}`}>{t("publicPages.trip.each", { amount: money(o.amount / people, currency) })}</span> : null}
          </p>
        </div>
      </div>
    </article>
  );
}

/** When the prices were read, in UTC's words and the reader's language: they move. */
function AsOf({ at }: { at: string | null }) {
  if (!at) return null;
  return <p className="px-1 text-[12.5px] text-[#9FB7C2]">{t("publicPages.trip.asOf", { date: fmt(new Date(at), { day: "numeric", month: "long", timeZone: "UTC" }) })}</p>;
}

function Place({ item: i }: { item: TripItem }) {
  const map = mapUrl(i);
  return (
    <article className={`${CARD} flex gap-3.5 p-4`}>
      {i.photo ? <Photo url={i.photo} /> : null}
      <div className="min-w-0 flex-1">
        <h3 className="text-[16.5px] font-extrabold leading-[21px]" dir="auto">
          {i.title}
        </h3>
        <p className="mt-1 text-[14px] font-bold tabular-nums">
          {fmt(new Date(i.startsAt), { ...SHORT_DAY, timeZone: i.startsTz })}
          {i.allDay ? "" : `, ${clock(i.startsAt, i.startsTz)}`}
        </p>
        {i.address ? (
          <p className={`mt-0.5 text-[13.5px] leading-[19px] ${SUB}`} dir="auto">
            {i.address}
          </p>
        ) : null}
        {map ? (
          <a href={map} target="_blank" rel="noreferrer noopener" className={`mt-2 inline-block ${QUIET}`}>
            {t("publicPages.trip.openMap")}
          </a>
        ) : null}
      </div>
    </article>
  );
}

function Before({ trip }: { trip: SharedTrip }) {
  const w = trip.weather;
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
          <p className="mt-3 px-4 text-[12px] text-[#9FB7C2]">
            {w.days.some((d) => d.usual) ? `${t("publicPages.trip.usualWeather")} · ` : ""}
            {w.credit}
          </p>
        </div>
      ) : null}
      {trip.plugs?.length ? <Fact title={t("publicPages.trip.plugs")} body={t("publicPages.trip.plugsBody", { types: listText(trip.plugs, "disjunction") })} /> : null}
      <Fact title={t("publicPages.trip.papers")} body={t("publicPages.trip.papersBody")} />
    </>
  );
}

function Fact({ title, body }: { title: string; body: string }) {
  return (
    <div className={`${CARD} px-4 py-3.5`}>
      <h3 className="text-[16px] font-extrabold">{title}</h3>
      <p className={`mt-0.5 text-[14.5px] leading-[20px] ${SUB}`}>{body}</p>
    </div>
  );
}

const CLOUD = "M7 18.5h9.5a4 4 0 0 0 .6-7.95 5.6 5.6 0 0 0-10.8-1.2A4.6 4.6 0 0 0 7 18.5z";
const HIGH = "M7 14.5h9.5a3.6 3.6 0 0 0 .5-7.15 5.2 5.2 0 0 0-10-1.1A4.2 4.2 0 0 0 7 14.5z";

function SkyIcon({ sky, size }: { sky: Sky; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-white">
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
