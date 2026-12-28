import type { ReactNode } from "react";

import { Refresh } from "@/app/f/[token]/Refresh";
import { DownloadLink } from "@/components/site/DownloadLink";
import { listText, t } from "@/lib/app/i18n";
import {
  DOING,
  GETTING_THERE,
  bringOf,
  dayRouteUrl,
  daysOf,
  flightConclusion,
  ideasOf,
  isSearching,
  nextStepOf,
  onlyFlights,
  orderFlights,
  orderStays,
  photoAt,
  routeOf,
  skyOf,
  stayConclusion,
  stillOpen,
  suggestedFlight,
  suggestedStay,
  wallClock,
  type Conclusion,
  type NextStep,
  type SharedTrip,
} from "@/lib/trip-page/view";

import { OpenInHold } from "./OpenInHold";
import { SectionNav } from "./SectionNav";
import { ThemeSwitch } from "./ThemeSwitch";
import { AsOf, Before, Booked, CARD, CTA, CompareStays, DIM, DayItem, DayStep, Flight, Idea, Notice, OtherFlights, PLAIN, Place, QUIET, SUB, Searching, SkyIcon, Stay, ToBring, dietText } from "./parts";
import { VoteBoard } from "./Votes";
import { CLOCK, SHORT_DAY, clock, clockText, dayText, degrees, fmt, money, rangeOf, span } from "./words";

export const titleOf = (trip: SharedTrip) => trip.name || trip.place || t("publicPages.trip.untitled");

/**
 * The whole trip on one page, by sections: the photo and what to do next, the
 * flights, where they stay, each day, where to eat, things to do, what to
 * bring, before you go. Only those with something to show, and the bar on top
 * goes to each. While HOLD is still looking, the section says so and the page
 * reads itself again. One column on a phone, the full width on a computer.
 */
export function Trip({ trip, token }: { trip: SharedTrip; token: string }) {
  const sections = sectionsOf(trip, token);
  const { options } = trip;
  const open = stillOpen(trip);
  const route = routeOf(trip);
  const next = nextStepOf(trip, new Date().toISOString().slice(0, 10));
  const nights = trip.startsOn && trip.endsOn ? Math.round((Date.parse(trip.endsOn) - Date.parse(trip.startsOn)) / 86_400_000) : 0;
  const facts = [rangeOf(trip), nights > 0 ? t("publicPages.trip.nights", { count: nights }) : null, trip.people > 1 ? t("publicPages.trip.people", { count: trip.people }) : null].filter(Boolean).join(" · ");
  const searching = isSearching(trip, "flight") || isSearching(trip, "stay");
  const aside = !!next || !!trip.joinUrl;
  const sum = sumOf(trip);

  const counts = Array.from({ length: 41 }, (_, n) => t("publicPages.trip.votes", { count: n }));
  return (
    <VoteBoard
      token={token}
      initial={trip.votes ?? { open: false, of: {}, mine: [] }}
      words={{ vote: t("publicPages.trip.vote"), voted: t("publicPages.trip.voted"), askName: t("publicPages.trip.voteName"), nameHint: t("publicPages.trip.voteNameHint"), send: t("publicPages.trip.vote"), failed: t("publicPages.trip.voteFailed"), counts }}
    >
      <Refresh seconds={searching ? 6 : 300} atLeast={searching ? 5 : undefined} />
      <main className="flex flex-1 flex-col">
        <SectionNav label={t("publicPages.trip.sections")} sections={[{ id: "overview", title: t("publicPages.trip.overview") }, ...sections.map(({ id, nav, title }) => ({ id, title: nav ?? title }))]}>
          <ThemeSwitch light={t("publicPages.trip.light")} dark={t("publicPages.trip.dark")} />
        </SectionNav>
        <div id="overview" className={`mt-3 grid scroll-mt-40 gap-3 ${aside ? "lg:grid-cols-[minmax(0,1fr)_340px]" : ""}`}>
          <section className={`relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[26px] p-5 pt-28 sm:min-h-[360px] sm:p-7 ${trip.cover ? "text-white" : `border border-[var(--line)] bg-[var(--card)]`}`}>
            {trip.cover ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash asks for its photos to be loaded from its own address. */}
                <img src={photoAt(trip.cover.url, 1600, 900)} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(var(--veil),0.05)_20%,rgba(var(--veil),0.92)_100%)]" />
              </>
            ) : null}
            <div className="relative">
              {route ? (
                <p dir="auto" className={`mb-3 inline-flex min-h-[32px] items-center rounded-[16px] border px-3 text-[14px] font-bold backdrop-blur-md ${trip.cover ? "border-white/[0.26] bg-white/[0.16]" : "border-[var(--chip-line)] bg-[var(--chip)]"}`}>
                  {route.from} → {route.to}
                </p>
              ) : null}
              {trip.madeBy ? <p className={`text-[14px] font-bold ${trip.cover ? "text-[#E3EAF0]" : SUB}`}>{t("publicPages.trip.by", { name: trip.madeBy })}</p> : null}
              <h1 className="mt-0.5 text-[36px] font-extrabold leading-[40px] tracking-[-0.9px] sm:text-[46px] sm:leading-[50px] sm:tracking-[-1.4px]" dir="auto">
                {titleOf(trip)}
              </h1>
              {facts ? <p className={`mt-1.5 text-[16px] font-bold ${trip.cover ? "text-[#E3EAF0]" : SUB}`}>{facts}</p> : null}
              {sum ? (
                <p dir="auto" className="mt-2.5 max-w-[34ch] text-[17px] font-bold leading-[24px] tabular-nums sm:text-[19px] sm:leading-[27px]">
                  {sum}
                </p>
              ) : null}
              {open.length ? (
                <p className={`mt-1 text-[15px] font-bold ${trip.cover ? "text-[#E3EAF0]" : SUB}`}>
                  {t("publicPages.trip.toChoose", { what: listText(open.map((o) => t(o === "flight" ? "publicPages.trip.whatFlight" : "publicPages.trip.whatStay"))) })}
                </p>
              ) : null}
            </div>
          </section>
          {aside ? (
            <div className="flex flex-col gap-3">
              {next ? <Next step={next} currency={options?.currency ?? "EUR"} token={token} /> : null}
              {trip.joinUrl ? (
                <a href={trip.joinUrl} rel="noreferrer" className={PLAIN}>
                  {t("publicPages.trip.join")}
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
        {trip.cover?.credit ? (
          <p className={`mt-1.5 px-1 text-[11.5px] ${DIM}`}>
            <a href={trip.cover.credit.url} rel="noreferrer noopener" target="_blank" className="hover:underline">
              {trip.cover.credit.name}
            </a>
            {" / Unsplash"}
          </p>
        ) : null}

        {options?.summary ? <Figures trip={trip} /> : null}
        <Kept trip={trip} />

        {trip.items.length || options || searching ? null : <p className={`${CARD} mt-4 px-4 py-4 text-[15px] leading-[21px] ${SUB}`}>{t("publicPages.trip.empty")}</p>}

        {sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-8 scroll-mt-[calc(76px+env(safe-area-inset-top))] lg:mt-10">
            <h2 className="mb-3 px-1 text-[23px] font-extrabold tracking-[-0.4px] sm:text-[26px]">{s.title}</h2>
            <div className="flex flex-col gap-2.5">{s.body}</div>
          </section>
        ))}

        <footer className="mt-12">
          <div className={`${CARD} flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center md:justify-between`}>
            <div className="max-w-[560px]">
              <h2 className="text-[23px] font-extrabold leading-[28px] tracking-[-0.4px]">{t("publicPages.trip.planTitle")}</h2>
              <p className={`mt-1.5 text-[15px] leading-[21px] ${SUB}`}>{t("publicPages.trip.planBody")}</p>
            </div>
            <div className="flex w-full shrink-0 flex-col items-center gap-3 md:w-[260px]">
              <DownloadLink className={CTA}>{t("publicPages.trip.getHold")}</DownloadLink>
              <OpenInHold token={token} className={QUIET}>
                {t("publicPages.trip.openInHold")}
              </OpenInHold>
            </div>
          </div>
          <p className={`mt-5 text-center text-[12.5px] leading-[18px] ${DIM}`}>
            {t("publicPages.flight.madeWith")}
            <br />
            {t("publicPages.trip.ends", { date: fmt(new Date(trip.expiresAt), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) })}
          </p>
        </footer>
      </main>
    </VoteBoard>
  );
}

/** `nav`: its name on the bar, when the bar says it shorter. */
type Section = { id: string; title: string; nav?: string; body: ReactNode };

function sectionsOf(trip: SharedTrip, token: string): Section[] {
  const { options, madeBy } = trip;
  const days = daysOf(trip);
  const rides = trip.items.filter((i) => GETTING_THERE.has(i.kind));
  const stays = trip.items.filter((i) => i.kind === "stay");
  const eat = trip.items.filter((i) => i.kind === "restaurant");
  const doing = trip.items.filter((i) => DOING.has(i.kind));
  const bring = bringOf(trip);
  const also = Array.isArray(trip.bringAlso) ? trip.bringAlso : [];
  const hotel = (o: { ref?: string }) => (o.ref ? `/t/${token}/stay/${o.ref}` : null);
  const findingFlights = isSearching(trip, "flight") && !options?.flights;
  const findingStays = isSearching(trip, "stay") && !options?.stays;
  const prices = options ? { currency: options.currency, people: options.people } : { currency: "EUR", people: 1 };
  const out: Section[] = [];
  const late = trip.lateArrival ? <Notice icon="moon">{t("publicPages.trip.late", { time: clockText(trip.lateArrival) })}</Notice> : null;
  const hasStay = stays.length > 0 || !!options?.stays || findingStays;

  if (rides.length || options?.flights || findingFlights) {
    const [first, ...rest] = orderFlights(options?.flights?.options ?? []);
    out.push({
      id: "getting-there",
      title: concluded(flightConclusion(trip), prices.currency) ?? t(onlyFlights(trip) ? "publicPages.trip.flights" : "publicPages.trip.gettingThere"),
      nav: t(onlyFlights(trip) ? "publicPages.trip.flights" : "publicPages.trip.gettingThere"),
      body: (
        <>
          {rides.map((i, n) => (
            <Booked key={n} item={i} />
          ))}
          {first ? (
            <>
              <Flight option={first} madeBy={madeBy} {...prices} />
              <OtherFlights options={rest} madeBy={madeBy} {...prices} />
              {trip.watching ? <Notice icon="bell">{t("publicPages.trip.watching")}</Notice> : null}
              <AsOf at={options?.flights?.asOf ?? null} />
            </>
          ) : null}
          {findingFlights ? <Searching>{t("publicPages.trip.findFlights")}</Searching> : null}
          {hasStay ? null : late}
        </>
      ),
    });
  }
  if (hasStay) {
    const [first, ...rest] = orderStays(options?.stays?.options ?? []);
    out.push({
      id: "stay",
      title: concluded(stayConclusion(trip), prices.currency) ?? t("publicPages.trip.stay"),
      nav: t("publicPages.trip.lodging"),
      body: (
        <>
          {late}
          {stays.map((i, n) => (
            <Booked key={n} item={i} />
          ))}
          {first ? (
            <>
              <Stay option={first} madeBy={madeBy} lead href={hotel(first)} {...prices} />
              {rest.length ? (
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((o, n) => (
                    <Stay key={n} option={o} madeBy={madeBy} href={hotel(o)} {...prices} />
                  ))}
                </div>
              ) : null}
              <CompareStays options={[first, ...rest]} currency={prices.currency} />
              <AsOf at={options?.stays?.asOf ?? null} />
            </>
          ) : null}
          {findingStays ? <Searching>{t("publicPages.trip.findStays")}</Searching> : null}
        </>
      ),
    });
  }
  if (days.length) {
    out.push({
      id: "days",
      title: t("publicPages.trip.days"),
      body: (
        <div className={`grid items-start gap-2.5 ${days.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {days.map((d) => (
            <div key={d.day} className={`${CARD} px-4 py-3.5`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[16.5px] font-extrabold first-letter:uppercase">{dayText(d.day)}</h3>
                {d.weather ? (
                  <span className={`flex shrink-0 items-center gap-1.5 text-[13.5px] font-bold tabular-nums ${SUB}`}>
                    <SkyIcon sky={skyOf(d.weather.code)} size={18} />
                    {degrees(d.weather.max)}
                  </span>
                ) : null}
              </div>
              {d.entries.length ? (
                <>
                  <ul className="mt-1.5">{d.entries.map((e, n) => (e.kind === "item" ? <DayItem key={n} item={e.item} /> : <DayStep key={n} step={e.step} />))}</ul>
                  {dayRouteUrl(d.entries) ? (
                    <a href={dayRouteUrl(d.entries)!} target="_blank" rel="noreferrer noopener" className={`mt-2.5 inline-block ${QUIET}`}>
                      {t("publicPages.trip.dayRoute")}
                    </a>
                  ) : null}
                </>
              ) : (
                <p className={`mt-1 text-[14.5px] ${SUB}`}>{t("publicPages.trip.freeDay")}</p>
              )}
            </div>
          ))}
          {trip.waysCredit ? <p className={`px-1 text-[12px] lg:col-span-full ${DIM}`}>{t("publicPages.trip.waysCredit", { name: trip.waysCredit })}</p> : null}
        </div>
      ),
    });
  }
  for (const [id, title, list, ideas] of [
    ["eat", t("publicPages.trip.eat"), eat, ideasOf(trip, "eat")],
    ["doing", t("publicPages.trip.doing"), doing, ideasOf(trip, "do")],
  ] as const) {
    if (!list.length && !ideas.length) continue;
    out.push({
      id,
      title,
      body: (
        <>
          {list.length ? (
            <div className={`grid items-start gap-2.5 ${list.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
              {list.map((i, n) => (
                <Place key={n} item={i} />
              ))}
            </div>
          ) : null}
          {ideas.length ? (
            <>
              <p className={`px-1 ${list.length ? "mt-3" : ""} text-[14.5px] font-bold ${SUB}`}>{t("publicPages.trip.toPick")}</p>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {ideas.map((i) => (
                  <Idea key={i.ref} idea={i} />
                ))}
              </div>
            </>
          ) : null}
        </>
      ),
    });
  }
  if (bring.length || also.length) out.push({ id: "bring", title: t("publicPages.trip.bring"), body: <ToBring what={bring} also={also} /> });
  out.push({ id: "before", title: t("publicPages.trip.before"), body: <Before trip={trip} /> });
  return out;
}

/** The one thing to do now. Choosing and paying happen in HOLD; from here they read it. */
function Next({ step, currency, token }: { step: NextStep; currency: string; token: string }) {
  let title: string;
  let lines: Array<string | null> = [];
  let go: ReactNode = null;
  if (step.kind === "flight") {
    title = t("publicPages.trip.nextFlight");
    const o = step.option;
    if (o) lines = [o.airline ?? o.out.flights[0] ?? null, fmt(wallClock(o.out.departsLocal), { ...SHORT_DAY, ...CLOCK, timeZone: "UTC" }), money(o.amount, currency)];
    go = <a href="#getting-there" className={CTA}>{t("publicPages.trip.seeFlights")}</a>;
  } else if (step.kind === "stay") {
    title = t("publicPages.trip.nextStay");
    const o = step.option;
    if (o) lines = [o.name, t("publicPages.trip.aNight", { amount: money(o.perNight ?? o.amount / Math.max(1, o.nights), currency) })];
    go = <a href="#stay" className={CTA}>{t("publicPages.trip.seeStays")}</a>;
  } else if (step.kind === "table") {
    title = t("publicPages.trip.nextTable");
    const i = step.item;
    lines = [i.title, fmt(new Date(i.startsAt), { ...SHORT_DAY, timeZone: i.startsTz }), i.allDay ? null : clock(i.startsAt, i.startsTz)];
    go = (
      <a href={i.bookUrl ?? "#eat"} target="_blank" rel="noreferrer noopener" className={CTA}>
        {t("publicPages.trip.bookTable")}
      </a>
    );
  } else {
    title = t("publicPages.trip.atAirport");
    lines = [dayText(step.step.day, SHORT_DAY), clockText(step.step.time), step.step.from];
  }
  return (
    <section className={`${CARD} flex flex-1 flex-col p-5`}>
      <p className={`text-[14px] font-bold ${SUB}`}>{t("publicPages.trip.nextStep")}</p>
      <h2 className="mt-0.5 text-[22px] font-extrabold leading-[27px] tracking-[-0.4px]">{title}</h2>
      {lines.some(Boolean) ? (
        <p className={`mt-1.5 text-[14.5px] leading-[20px] tabular-nums ${SUB}`}>
          {lines.filter(Boolean).map((l, n) => (
            <span key={n}>
              {n ? " · " : ""}
              <bdi>{l}</bdi>
            </span>
          ))}
        </p>
      ) : null}
      {go ? <div className="mt-auto pt-4">{go}</div> : null}
      {step.kind === "flight" || step.kind === "stay" ? (
        <OpenInHold token={token} className={`mt-3 self-center ${QUIET}`}>
          {t("publicPages.trip.openInHold")}
        </OpenInHold>
      ) : null}
    </section>
  );
}

/** What the suggested flight and place come to, in three figures. Only while both are still to choose: the server sends it only then. */
function Figures({ trip }: { trip: SharedTrip }) {
  const { summary: s, currency, people } = trip.options!;
  if (!s) return null;
  const figure = (amount: number, name: string, strong = false) => (
    <div className="flex min-w-0 flex-1 flex-col-reverse justify-end px-3 first:ps-1 last:pe-1 sm:px-6 [&+&]:border-s [&+&]:border-[var(--hair)]">
      <dt dir="auto" className={`mt-0.5 text-[12.5px] leading-[17px] sm:text-[14.5px] sm:leading-[20px] ${strong ? "font-bold" : ""} ${SUB}`}>
        {name}
      </dt>
      <dd className="text-[22px] font-extrabold leading-[28px] tracking-[-0.6px] tabular-nums sm:text-[34px] sm:leading-[40px] sm:tracking-[-1px]">{money(amount, currency)}</dd>
    </div>
  );
  return (
    <section className="mt-5 sm:mt-7">
      <dl className="flex">
        {figure(s.flight, suggestedFlight(trip)?.airline ?? t("publicPages.trip.flight"))}
        {figure(s.stay, `${suggestedStay(trip)?.name ?? t("publicPages.trip.lodging")}, ${t("publicPages.trip.nights", { count: s.nights })}`)}
        {figure(s.total, [t("publicPages.trip.total"), people > 1 ? t("publicPages.trip.each", { amount: money(s.each, currency) }) : null].filter(Boolean).join(" · "), true)}
      </dl>
      <p className={`mt-3 px-1 text-[12.5px] leading-[17px] ${DIM}`}>{t("publicPages.trip.summaryNote")}</p>
    </section>
  );
}

/** The plan in one line, on the photo. */
function sumOf(trip: SharedTrip): string | null {
  const s = trip.options?.summary;
  const stay = suggestedStay(trip)?.name;
  if (!s || !stay) return null;
  const { currency, people } = trip.options!;
  const v = { flight: suggestedFlight(trip)?.airline ?? t("publicPages.trip.flight"), stay, total: money(s.total, currency), each: money(s.each, currency) };
  return people > 1 ? t("publicPages.trip.sumEach", v) : t("publicPages.trip.sum", v);
}

/** A section's title: what it concludes, or its name when there is nothing to say. */
const concluded = (c: Conclusion | null, currency: string): string | null => (c ? t(`publicPages.trip.${c.key}`, { amount: money(c.amount, currency), time: span(c.minutes ?? null) ?? "" }) : null);

/** What was asked for and shaped the plan. A diet is the restaurant's, never whose it is. */
function Kept({ trip }: { trip: SharedTrip }) {
  const { after, before } = trip.options?.hours ?? { after: null, before: null };
  const hours =
    after && before
      ? t("publicPages.trip.leavesBetween", { from: clockText(after), to: clockText(before) })
      : after
        ? t("publicPages.trip.leavesAfter", { time: clockText(after) })
        : before
          ? t("publicPages.trip.leavesBefore", { time: clockText(before) })
          : null;
  const diets = trip.items.flatMap((i) => {
    const diet = i.kind === "restaurant" ? dietText(i) : null;
    return diet ? [`${diet}: ${i.title}`] : [];
  });
  if (!hours && !diets.length) return null;
  return (
    <section className={`${CARD} mt-3 flex flex-col gap-2.5 p-5`}>
      <h2 className="text-[16.5px] font-extrabold">{t("publicPages.trip.kept")}</h2>
      {hours ? <Notice icon="clock">{hours}</Notice> : null}
      {diets.map((d) => (
        <p key={d} dir="auto" className={`px-1 text-[14.5px] leading-[20px] ${SUB}`}>
          {d}
        </p>
      ))}
    </section>
  );
}
