import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";

import { Refresh } from "@/app/f/[token]/Refresh";
import { Frame, Note } from "@/app/t/[token]/Frame";
import { OpenInHold } from "@/app/t/[token]/OpenInHold";
import { QUIET, SUB } from "@/app/t/[token]/parts";
import { StaySheet } from "@/components/stays/StaySheet";
import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";
import { getPageStay } from "@/lib/pages/server";

/**
 * hihodl.xyz/@<handle>/<name>/stay/<hotelId>?in=<check-in>: one hotel of a
 * shared page, whole (22-Dec-2026): photos, rooms, what guests say, what is
 * near, and the price the page shows for its nights. Only to look; it opens
 * only while the page does and shows that hotel. Never cached, never indexed,
 * like the page (next.config.js).
 */
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ handle: string; name: string; hotelId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const load = cache(async (handle: string, name: string, hotelId: string, checkin: string | null) => getPageStay(handle, name, hotelId, checkin, await headers()));

async function read(props: Props) {
  const [p, q] = await Promise.all([props.params, props.searchParams]);
  const handle = decodeURIComponent(p.handle);
  const name = decodeURIComponent(p.name);
  return { handle, name, found: await load(handle, name, decodeURIComponent(p.hotelId), typeof q.in === "string" ? q.in : null) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  await applyRequestLocale();
  const { found } = await read(props);
  return {
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
    referrer: "no-referrer",
    alternates: { canonical: null },
    title: found.kind === "found" ? found.sheet.stay.name : "HOLD",
  };
}

export default async function PageStayPage(props: Props) {
  await applyRequestLocale();
  const { handle, name, found } = await read(props);
  const back = `/@${handle}/${name}`;
  if (found.kind === "missing") notFound();
  // The page itself says it is for people on HOLD, and how to open it.
  if (found.kind === "hold_only") redirect(back);
  if (found.kind === "unreachable") {
    return (
      <Frame>
        <Note title={t("publicPages.page.unreachableTitle")} body={t("publicPages.trip.unreachableBody")}>
          <Refresh seconds={60} />
        </Note>
      </Frame>
    );
  }
  const d = found.sheet;
  const s = d.stay;
  const map = s.mapUrl && /^https:\/\//i.test(s.mapUrl) ? s.mapUrl : null;
  const stars = s.stars ? "★".repeat(Math.min(5, s.stars)) : null;
  return (
    <Frame ground={d.page.ground}>
      <main className="flex flex-1 flex-col pb-6">
        <a href={back} className={`mb-3 max-w-full self-start truncate ${QUIET}`} dir="auto">
          ← {d.page.title}
        </a>
        <StaySheet sheet={d}>
          <h1 className="text-[26px] font-extrabold leading-[31px] tracking-[-0.5px]" dir="auto">
            {s.name}
          </h1>
          {s.rating || stars ? <p className="mt-1 text-[14.5px] font-bold tabular-nums">{[s.rating ? `${s.rating}/10` : null, stars].filter(Boolean).join(" · ")}</p> : null}
          {d.address || s.area ? (
            <p className={`mt-1 text-[14px] leading-[20px] ${SUB}`} dir="auto">
              {d.address ?? s.area}
            </p>
          ) : null}
          {s.note ? (
            <p className="mt-3 text-[15px] font-semibold leading-[21px]" dir="auto">
              {s.note}
            </p>
          ) : null}
          {s.price ? <p className="mt-4 text-[26px] font-extrabold leading-[30px] tabular-nums">{s.price}</p> : null}
          {d.nightsText ? (
            <p className={`text-[14px] tabular-nums ${s.price ? "" : "mt-4"} ${SUB}`} dir="auto">
              {d.nightsText}
            </p>
          ) : null}
          {s.priceNote ? (
            <p className={`text-[14px] ${SUB}`} dir="auto">
              {s.priceNote}
            </p>
          ) : null}
          {d.checkIn || d.checkOut ? <p className={`mt-3 text-[14px] ${SUB}`}>{t("publicPages.trip.checkInOut", { in: d.checkIn ?? "—", out: d.checkOut ?? "—" })}</p> : null}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <OpenInHold token={name} path={`@${handle}/${name}`} className={QUIET}>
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
