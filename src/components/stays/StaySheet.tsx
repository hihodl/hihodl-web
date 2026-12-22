import type { ReactNode } from "react";

import { CARD, Chip, DIM, SUB } from "@/app/t/[token]/parts";
import { decimal, kilometres } from "@/app/t/[token]/words";
import { t } from "@/lib/app/i18n";
import type { HotelSheet } from "@/lib/trip-page/server";

const H2 = "mb-2.5 px-1 text-[20px] font-extrabold tracking-[-0.3px]";

/**
 * One hotel whole, only to look at: photos, rooms, what guests say, what it
 * has and what is near. The same for a trip (/t/<token>/stay/<ref>) and for a
 * page (/@<handle>/<name>/stay/<id>). `children`: the card beside the photos,
 * its name and its price, which each of them knows in its own way. Server only.
 */
export function StaySheet({ sheet, children }: { sheet: HotelSheet; children: ReactNode }) {
  const [hero, ...more] = sheet.photos;
  return (
    <>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_340px]">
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
        <section className={`${CARD} flex flex-col p-5 lg:self-start`}>
          {children}
        </section>
      </div>

      {sheet.about ? (
        <section className="mt-7">
          <h2 className={H2}>{t("publicPages.trip.stayAbout")}</h2>
          <p className={`${CARD} px-4 py-4 text-[15px] leading-[22px]`} dir="auto">
            {sheet.about}
          </p>
        </section>
      ) : null}

      {sheet.rooms.length ? (
        <section className="mt-7">
          <h2 className={H2}>{t("publicPages.trip.stayRooms")}</h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {sheet.rooms.map((r, n) => (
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

      {sheet.guestsSay.pros.length || sheet.guestsSay.cons.length || sheet.guestsSay.scores.length ? (
        <section className="mt-7">
          <h2 className={H2}>{t("publicPages.trip.stayGuests")}</h2>
          <div className={`${CARD} grid gap-4 p-4 sm:grid-cols-2`}>
            {sheet.guestsSay.scores.length ? (
              <div className="flex flex-wrap gap-1.5 sm:col-span-2">
                {sheet.guestsSay.scores.map((s) => (
                  <Chip key={s.name}>
                    {s.name} {decimal(s.rating)}
                  </Chip>
                ))}
              </div>
            ) : null}
            {[sheet.guestsSay.pros, sheet.guestsSay.cons].map((list, k) =>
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
        {sheet.facilities.length ? (
          <section>
            <h2 className={H2}>{t("publicPages.trip.stayHas")}</h2>
            <p className={`${CARD} px-4 py-4 text-[14.5px] leading-[22px]`}>{sheet.facilities.join(" · ")}</p>
          </section>
        ) : null}
        {sheet.nearby.length ? (
          <section>
            <h2 className={H2}>{t("publicPages.trip.stayNear")}</h2>
            <ul className={`${CARD} px-4 py-2`}>
              {sheet.nearby.map((p, n) => (
                <li key={n} className="flex justify-between gap-3 border-t border-[var(--hair)] py-2.5 text-[14.5px] first:border-t-0">
                  <span dir="auto">{p.name}</span>
                  <span className={`shrink-0 tabular-nums ${SUB}`}>{kilometres(p.km)}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
