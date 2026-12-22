import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";

import { DownloadLink } from "@/components/site/DownloadLink";
import { Wordmark } from "@/components/site/Wordmark";
import { currentIntl, t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";
import { arcPath, routeDrawing } from "@/lib/flight-share/route";
import { getSharedFlight, type SharedFlight, type SharedTimes } from "@/lib/flight-share/server";

import { Refresh } from "./Refresh";

/**
 * /f/<token> — "Share my flight" (30-Nov-2026): somebody's live flight, for
 * whoever picks them up, with no account. "Alex's flight to Girona", when it
 * leaves or lands, both clocks in their own airport's time, a delay (the new
 * time amber, the old one struck through), the arrival terminal and belt, the
 * route with the plane, read again every minute.
 *
 * The flight is named by where it goes; its number is small print. The
 * backend sends only the first name, cities, times, status, terminals, belt
 * and the plane (flight-day/flight-share.ts); this page has nothing else to
 * leak. The token is the only key: never cached (`force-dynamic`, and
 * `Cache-Control: no-store` from next.config.js), never indexed (noindex here,
 * `X-Robots-Tag`, and `/f/` disallowed in robots.txt), never sent on as a
 * Referer, never in the title or any analytics call.
 *
 * Never red: a delay, a cancellation and a diversion are amber. Nothing moves
 * on its own (Reduce Motion or not): the page simply reads again.
 */

export const dynamic = "force-dynamic";

const AMBER = "#F59E0B";

const MESH =
  "linear-gradient(236deg,rgba(255,183,3,0) 8%,rgba(255,183,3,0.10) 22%,rgba(255,183,3,0.03) 40%,rgba(255,183,3,0) 60%),linear-gradient(180deg,#1a5276 0%,#0f3555 37.5%,#0a1929 75%,#0a1929 100%)";

const load = cache(async (token: string) => getSharedFlight(token, await headers()));

function titleOf(f: SharedFlight): string {
  const city = f.to.city ?? f.to.iata;
  return f.firstName ? t("publicPages.flight.title", { name: f.firstName, city }) : t("publicPages.flight.titleNoName", { city });
}

export async function generateMetadata(props: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const params = await props.params;
  await applyRequestLocale();
  const found = await load(params.token);
  const base: Metadata = {
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
    referrer: "no-referrer",
    alternates: { canonical: null },
  };
  if (found.kind !== "found") return { ...base, title: "HOLD" };
  const title = titleOf(found.flight);
  const description = t("publicPages.flight.metaDescription");
  return { ...base, title, description, openGraph: { title, description, siteName: "HOLD" } };
}

/** "1 h 20 min", "35 min", "under a minute". */
function span(ms: number): string {
  const total = Math.floor(Math.max(0, ms) / 60_000);
  if (total < 1) return t("publicPages.flight.underAMinute");
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h > 0 ? t("publicPages.flight.hoursMinutes", { h, m }) : t("publicPages.flight.minutes", { m });
}

function clock(iso: string, timeZone: string | null): string {
  try {
    return new Intl.DateTimeFormat(currentIntl(), { hour: "2-digit", minute: "2-digit", timeZone: timeZone ?? undefined }).format(new Date(iso));
  } catch {
    return new Intl.DateTimeFormat(currentIntl(), { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(new Date(iso));
  }
}

function day(iso: string, timeZone: string | null): string {
  try {
    return new Intl.DateTimeFormat(currentIntl(), { weekday: "short", day: "numeric", month: "short", timeZone: timeZone ?? undefined }).format(new Date(iso));
  } catch {
    return "";
  }
}

const whenOf = (s: SharedTimes) => s.estimated ?? s.scheduled;

/** The line above the title: what is happening, in amber when it is not what was planned. */
function statusOf(f: SharedFlight): { text: string; amber: boolean } | null {
  if (f.phase === "cancelled") return { text: t("publicPages.flight.cancelled"), amber: true };
  if (f.phase === "diverted") return { text: t("publicPages.flight.diverted"), amber: true };
  if (f.phase === "landed") return { text: t("publicPages.flight.landed"), amber: false };
  const late = f.phase === "in_air" ? f.arrival.minutesLate : f.departure.minutesLate;
  if (late && late >= 5) return { text: t("publicPages.flight.delayed", { m: late }), amber: true };
  if (f.phase === "in_air") return { text: t("publicPages.flight.inAir"), amber: false };
  return f.status ? { text: t("publicPages.flight.onTime"), amber: false } : { text: t("publicPages.flight.scheduled"), amber: false };
}

export default async function SharedFlightPage(props: { params: Promise<{ token: string }> }) {
  const params = await props.params;
  await applyRequestLocale();
  const found = await load(params.token);
  if (found.kind === "missing") notFound();

  return (
    <div className="relative min-h-[100dvh] bg-[#0a1929] text-white">
      <div aria-hidden className="pointer-events-none fixed inset-0" style={{ background: MESH }} />
      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[480px] flex-col px-4 pb-[max(24px,env(safe-area-inset-bottom))]">
        <header className="flex h-14 items-center">
          <Link href="/" aria-label="HOLD" className="text-white">
            <Wordmark className="h-[18px] w-auto" />
          </Link>
        </header>

        {found.kind === "unreachable" ? (
          <main className="flex flex-1 flex-col items-center justify-center gap-3 pb-16 text-center">
            <h1 className="text-[22px] font-extrabold leading-[28px] tracking-[-0.3px]">{t("publicPages.flight.unreachableTitle")}</h1>
            <p className="max-w-[340px] text-[15px] leading-[21px] text-[#CFE3EC]">{t("publicPages.flight.unreachableBody")}</p>
            <Refresh seconds={60} />
          </main>
        ) : (
          <Flight flight={found.flight} />
        )}

        <footer className="mt-10 flex flex-col items-center gap-1.5 text-center">
          <p className="text-[12.5px] text-[#9FB7C2]">{t("publicPages.flight.madeWith")}</p>
          <DownloadLink className="text-[13px] font-bold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            {t("publicPages.flight.getApp")}
          </DownloadLink>
        </footer>
      </div>
    </div>
  );
}

function Flight({ flight: f }: { flight: SharedFlight }) {
  const now = Date.now();
  const status = statusOf(f);
  const departsAt = new Date(whenOf(f.departure)).getTime();
  const landsAt = new Date(whenOf(f.arrival)).getTime();

  let big: string | null = null;
  let small: string | null = null;
  if (f.phase === "upcoming") {
    big = t("publicPages.flight.departsIn", { time: span(departsAt - now) });
    small = t("publicPages.flight.landsIn", { time: span(landsAt - now) });
  } else if (f.phase === "in_air") {
    big = t("publicPages.flight.landsIn", { time: span(landsAt - now) });
  } else if (f.phase === "landed") {
    big = t("publicPages.flight.landedAt", { time: clock(whenOf(f.arrival), f.to.timeZone) });
  }

  return (
    <main className="flex flex-1 flex-col" aria-label={titleOf(f)}>
      <Refresh seconds={f.refreshSeconds} />
      <section className="mt-6">
        {status ? (
          <p className="text-[14px] font-bold" style={{ color: status.amber ? AMBER : "#7DD3A8" }}>
            {status.text}
          </p>
        ) : null}
        <h1 className="mt-1.5 text-[26px] font-extrabold leading-[32px] tracking-[-0.4px]" dir="auto">
          {titleOf(f)}
        </h1>
        {big ? <p className="mt-4 text-[34px] font-extrabold leading-[40px] tracking-[-0.8px] tabular-nums">{big}</p> : null}
        {small ? <p className="mt-1 text-[16px] font-bold text-[#C8D0D9] tabular-nums">{small}</p> : null}
      </section>

      <Route flight={f} />

      <section className="mt-4 grid grid-cols-2 gap-2">
        <Clock label={t("publicPages.flight.departure")} city={f.from.city ?? f.from.iata} iata={f.from.iata} times={f.departure} timeZone={f.from.timeZone} terminal={f.from.terminal} />
        <Clock
          label={t("publicPages.flight.arrival")}
          city={f.to.city ?? f.to.iata}
          iata={f.to.iata}
          times={f.arrival}
          timeZone={f.to.timeZone}
          terminal={f.to.terminal}
          belt={f.to.baggageBelt}
        />
      </section>

      <p className="mt-5 text-center text-[12px] leading-[17px] text-[#9FB7C2]">
        {f.flightNumber ? t("publicPages.flight.smallPrint", { number: f.flightNumber }) : t("publicPages.flight.smallPrintNoNumber")}
        <br />
        {t("publicPages.flight.ends")}
      </p>
    </main>
  );
}

function Clock(props: { label: string; city: string; iata: string; times: SharedTimes; timeZone: string | null; terminal: string | null; belt?: string | null }) {
  const { times, timeZone } = props;
  const late = !!times.estimated && (times.minutesLate ?? 0) >= 5;
  return (
    <div className="rounded-[20px] border border-white/[0.12] bg-[rgba(13,24,32,0.66)] px-4 py-3.5 backdrop-blur-xl">
      <p className="text-[12.5px] font-bold uppercase tracking-[0.6px] text-[#AFBBC6]">{props.label}</p>
      <p className="mt-1 truncate text-[16px] font-extrabold" dir="auto">
        {props.city} <span className="text-[13px] font-bold text-[#AFBBC6]">{props.iata}</span>
      </p>
      <p className="mt-2 text-[28px] font-extrabold leading-[32px] tabular-nums" style={late ? { color: AMBER } : undefined}>
        {clock(late ? times.estimated! : times.scheduled, timeZone)}
      </p>
      {late ? <p className="text-[15px] font-bold text-[#AFBBC6] line-through tabular-nums">{clock(times.scheduled, timeZone)}</p> : null}
      <p className="mt-1 text-[12.5px] text-[#9FB7C2]">
        {day(late ? times.estimated! : times.scheduled, timeZone)} · {t("publicPages.flight.localTime")}
      </p>
      {props.terminal ? <p className="mt-2 text-[14px] font-bold">{t("publicPages.flight.terminal", { terminal: props.terminal })}</p> : null}
      {props.belt ? <p className="mt-0.5 text-[14px] font-bold">{t("publicPages.flight.belt", { belt: props.belt })}</p> : null}
    </div>
  );
}

const W = 320;
const H = 150;

/** The route and the plane on it. No points for an airport: no drawing, never a guessed one. */
function Route({ flight: f }: { flight: SharedFlight }) {
  const d = routeDrawing({
    from: f.from,
    to: f.to,
    position: f.position,
    phase: f.phase === "cancelled" || f.phase === "diverted" ? "none" : f.phase,
    width: W,
    height: H,
    pad: 26,
  });
  if (!d) return null;
  const done = d.t ?? 0;
  return (
    <figure className="mt-6 rounded-[22px] border border-white/[0.12] bg-[rgba(13,24,32,0.5)] px-2 pb-3 pt-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${f.from.city ?? f.from.iata} → ${f.to.city ?? f.to.iata}`}>
        <path d={arcPath(d)} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={2} strokeDasharray="2 6" strokeLinecap="round" />
        {done > 0 ? <path d={arcPath(d, 0, done)} fill="none" stroke="#FFFFFF" strokeWidth={2.5} strokeLinecap="round" /> : null}
        <circle cx={d.from.x} cy={d.from.y} r={4.5} fill="#0a1929" stroke="#FFFFFF" strokeWidth={2} />
        <circle cx={d.to.x} cy={d.to.y} r={4.5} fill="#FFFFFF" />
        <text x={d.from.x} y={d.from.y + 20} textAnchor="middle" fill="#C8D0D9" fontSize="12" fontWeight="700">
          {f.from.iata}
        </text>
        <text x={d.to.x} y={d.to.y + 20} textAnchor="middle" fill="#C8D0D9" fontSize="12" fontWeight="700">
          {f.to.iata}
        </text>
        {d.plane ? (
          <g transform={`translate(${d.plane.x.toFixed(1)} ${d.plane.y.toFixed(1)}) rotate(${(d.plane.angle + 90).toFixed(1)})`}>
            <circle r={13} fill="#0a1929" stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
            {/* A plane pointing up, rotated along the route. */}
            <path
              d="M0 -8.5c.9 0 1.4.8 1.4 1.8V-2l6.1 3.6v1.7L1.4 1.4v3.4l2 1.5v1.4L0 6.9l-3.4.8V6.3l2-1.5V1.4l-6.1 1.9V1.6L-1.4-2v-4.7c0-1 .5-1.8 1.4-1.8z"
              fill="#FFFFFF"
            />
          </g>
        ) : null}
      </svg>
      {f.position && (f.phase === "in_air" || f.phase === "upcoming") ? (
        <figcaption className="mt-1 text-center text-[12px] text-[#9FB7C2]">
          {f.position.source === "live" ? t("publicPages.flight.planeLive") : t("publicPages.flight.planeEstimated")}
        </figcaption>
      ) : null}
    </figure>
  );
}
