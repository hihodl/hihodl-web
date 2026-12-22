import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";

import { Refresh } from "@/app/f/[token]/Refresh";
import { StaySheet } from "@/components/stays/StaySheet";
import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";
import { getTripStay } from "@/lib/trip-page/server";
import { mapUrl } from "@/lib/trip-page/view";

import { Frame, Note } from "../../Frame";
import { OpenInHold } from "../../OpenInHold";
import { DIM, QUIET, SUB } from "../../parts";
import { decimal, money } from "../../words";

/**
 * /t/<token>/stay/<ref> (17-Dec-2026): one place to stay still to choose on a
 * shared trip, whole, only to look at: photos, rooms, what guests say, what
 * is near, and the price the trip shows. It is booked in HOLD. A place once
 * a stay is booked has no page: where they sleep is never given away.
 * Never indexed, never cached, like the trip.
 */
export const dynamic = "force-dynamic";

const load = cache(async (token: string, ref: string) => getTripStay(token, ref, await headers()));

export async function generateMetadata(props: { params: Promise<{ token: string; ref: string }> }): Promise<Metadata> {
  const params = await props.params;
  await applyRequestLocale();
  const found = await load(params.token, params.ref);
  return {
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
    referrer: "no-referrer",
    alternates: { canonical: null },
    title: found && found !== "unreachable" ? found.stay.name : "HOLD",
  };
}

export default async function TripStayPage(props: { params: Promise<{ token: string; ref: string }> }) {
  const params = await props.params;
  await applyRequestLocale();
  const d = await load(params.token, params.ref);
  if (!d) notFound();
  if (d === "unreachable") {
    return (
      <Frame>
        <Note title={t("publicPages.trip.unreachableTitle")} body={t("publicPages.trip.unreachableBody")}>
          <Refresh seconds={60} />
        </Note>
      </Frame>
    );
  }
  const o = d.stay;
  const map = mapUrl({ title: o.name, address: d.address });
  const stars = o.stars ? "★".repeat(Math.min(5, Math.round(o.stars))) : null;
  return (
    <Frame>
      <main className="flex flex-1 flex-col pb-6">
        <a href={`/t/${params.token}#stay`} className={`mb-3 self-start ${QUIET}`}>
          ← {t("publicPages.trip.backToTrip")}
        </a>
        <StaySheet sheet={d}>
            <h1 className="text-[26px] font-extrabold leading-[31px] tracking-[-0.5px]" dir="auto">
              {o.name}
            </h1>
            {o.guestRating || stars ? (
              <p className="mt-1 text-[14.5px] font-bold tabular-nums">
                {[o.guestRating ? `${decimal(o.guestRating)}/10${o.reviewCount ? ` (${o.reviewCount})` : ""}` : null, stars].filter(Boolean).join(" · ")}
              </p>
            ) : null}
            {d.address ? (
              <p className={`mt-1 text-[14px] leading-[20px] ${SUB}`} dir="auto">
                {d.address}
              </p>
            ) : null}
            {o.room ? (
              <p className={`mt-1 text-[14px] ${SUB}`} dir="auto">
                {o.room}
              </p>
            ) : null}
            {o.freeCancellation ? <p className={`mt-1 text-[14px] ${SUB}`}>{t("publicPages.trip.freeCancellation")}</p> : null}
            <p className="mt-4 text-[26px] font-extrabold leading-[30px] tabular-nums">{money(o.amount, d.currency)}</p>
            <p className={`text-[14px] tabular-nums ${SUB}`}>
              {t("publicPages.trip.nights", { count: o.nights })} · {t("publicPages.trip.aNight", { amount: money(o.perNight ?? o.amount / Math.max(1, o.nights), d.currency) })}
              {d.people > 1 ? ` · ${t("publicPages.trip.each", { amount: money(o.amount / d.people, d.currency) })}` : ""}
            </p>
            {d.checkIn || d.checkOut ? <p className={`mt-3 text-[14px] ${SUB}`}>{t("publicPages.trip.checkInOut", { in: d.checkIn ?? "—", out: d.checkOut ?? "—" })}</p> : null}
            <p className={`mt-4 text-[13px] leading-[18px] ${DIM}`}>{t("publicPages.trip.stayOnlyLook")}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <OpenInHold token={params.token} className={QUIET}>
                {t("publicPages.trip.openInHold")}
              </OpenInHold>
              {map ? (
                <a href={map} target="_blank" rel="noreferrer noopener" className={QUIET}>
                  {t("publicPages.trip.openMap")}
                </a>
              ) : null}
            </div>
        </StaySheet>
      </main>
    </Frame>
  );
}
