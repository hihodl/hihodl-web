import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";

import { Refresh } from "@/app/f/[token]/Refresh";
import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";
import { getTripStay } from "@/lib/trip-page/server";
import { mapUrl } from "@/lib/trip-page/view";

import { Frame, Note } from "../../Frame";
import { OpenInHold } from "../../OpenInHold";
import { CARD, Chip, DIM, QUIET, SUB } from "../../parts";
import { decimal, kilometres, money } from "../../words";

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
  const [hero, ...more] = d.photos;
  const stars = o.stars ? "★".repeat(Math.min(5, Math.round(o.stars))) : null;
  const H2 = "mb-2.5 px-1 text-[20px] font-extrabold tracking-[-0.3px]";
  return (
    <Frame>
      <main className="flex flex-1 flex-col pb-6">
        <a href={`/t/${params.token}#stay`} className={`mb-3 self-start ${QUIET}`}>
          ← {t("publicPages.trip.backToTrip")}
        </a>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex flex-col gap-2">
            {hero ? (
              // eslint-disable-next-line @next/next/no-img-element -- a supplier's photo, any host.
              <img src={hero} alt="" referrerPolicy="no-referrer" className="h-[260px] w-full rounded-[26px] bg-[var(--chip)] object-cover sm:h-[380px]" />
            ) : null}
            {more.length ? (
              <div className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
                {more.map((p, n) => (
                  // eslint-disable-next-line @next/next/no-img-element -- a supplier's photo, any host.
                  <img key={n} src={p} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-[120px] w-[170px] shrink-0 snap-start rounded-[16px] bg-[var(--chip)] object-cover" />
                ))}
              </div>
            ) : null}
          </div>
          <section className={`${CARD} flex flex-col p-5`}>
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
          </section>
        </div>

        {d.about ? (
          <section className="mt-7">
            <h2 className={H2}>{t("publicPages.trip.stayAbout")}</h2>
            <p className={`${CARD} px-4 py-4 text-[15px] leading-[22px]`} dir="auto">
              {d.about}
            </p>
          </section>
        ) : null}

        {d.rooms.length ? (
          <section className="mt-7">
            <h2 className={H2}>{t("publicPages.trip.stayRooms")}</h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {d.rooms.map((r, n) => (
                <article key={n} className={`${CARD} overflow-hidden`}>
                  {r.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- a supplier's photo, any host.
                    <img src={r.photo} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-[140px] w-full bg-[var(--chip)] object-cover" />
                  ) : null}
                  <div className="p-4">
                    <h3 className="text-[16px] font-extrabold leading-[21px]" dir="auto">
                      {r.name}
                    </h3>
                    <p className={`mt-1 text-[13.5px] leading-[19px] ${SUB}`} dir="auto">
                      {[r.sizeM2 ? `${r.sizeM2} m²` : null, r.beds, r.sleeps ? t("publicPages.trip.sleeps", { count: r.sleeps }) : null].filter(Boolean).join(" · ")}
                    </p>
                    {r.highlights.length ? <p className={`mt-1 text-[13px] ${DIM}`}>{r.highlights.join(" · ")}</p> : null}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {d.guestsSay.pros.length || d.guestsSay.cons.length || d.guestsSay.scores.length ? (
          <section className="mt-7">
            <h2 className={H2}>{t("publicPages.trip.stayGuests")}</h2>
            <div className={`${CARD} grid gap-4 p-4 sm:grid-cols-2`}>
              {d.guestsSay.scores.length ? (
                <div className="flex flex-wrap gap-1.5 sm:col-span-2">
                  {d.guestsSay.scores.map((s) => (
                    <Chip key={s.name}>
                      {s.name} {decimal(s.rating)}
                    </Chip>
                  ))}
                </div>
              ) : null}
              {[d.guestsSay.pros, d.guestsSay.cons].map((list, k) =>
                list.length ? (
                  <ul key={k} className="flex flex-col gap-1.5 text-[14.5px] leading-[20px]">
                    {list.map((p, n) => (
                      <li key={n} className="flex gap-2" dir="auto">
                        <span aria-hidden className={SUB}>
                          {k ? "–" : "+"}
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : null,
              )}
            </div>
            <p className={`mt-1.5 px-1 text-[12px] ${DIM}`}>{t("publicPages.trip.stayGuestsNote")}</p>
          </section>
        ) : null}

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {d.facilities.length ? (
            <section>
              <h2 className={H2}>{t("publicPages.trip.stayHas")}</h2>
              <p className={`${CARD} px-4 py-4 text-[14.5px] leading-[22px]`}>{d.facilities.join(" · ")}</p>
            </section>
          ) : null}
          {d.nearby.length ? (
            <section>
              <h2 className={H2}>{t("publicPages.trip.stayNear")}</h2>
              <ul className={`${CARD} px-4 py-2`}>
                {d.nearby.map((p, n) => (
                  <li key={n} className="flex justify-between gap-3 border-t border-[var(--hair)] py-2.5 text-[14.5px] first:border-t-0">
                    <span dir="auto">{p.name}</span>
                    <span className={`shrink-0 tabular-nums ${SUB}`}>{kilometres(p.km)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </main>
    </Frame>
  );
}
