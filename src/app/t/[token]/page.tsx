import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";

import { Refresh } from "@/app/f/[token]/Refresh";
import { DownloadLink } from "@/components/site/DownloadLink";
import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";
import { getSharedTrip } from "@/lib/trip-page/server";
import { photoAt, routeOf } from "@/lib/trip-page/view";

import { Frame, Note } from "./Frame";
import { OpenInHold } from "./OpenInHold";
import { Trip, titleOf } from "./Trip";
import { CTA, QUIET } from "./parts";
import { rangeOf } from "./words";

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

const load = cache(async (token: string) => getSharedTrip(token, await headers()));

export async function generateMetadata(props: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const params = await props.params;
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
  const route = routeOf(trip);
  const description = [route ? `${route.from} → ${route.to}` : null, rangeOf(trip), trip.madeBy ? t("publicPages.trip.by", { name: trip.madeBy }) : null].filter(Boolean).join(" · ") || t("publicPages.trip.metaDescription");
  const images = trip.cover ? [{ url: photoAt(trip.cover.url, 1200, 630), width: 1200, height: 630, alt: title }] : undefined;
  return {
    ...base,
    title,
    description,
    openGraph: { title, description, siteName: "HOLD", ...(images ? { images } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images: images.map((i) => i.url) } : {}) },
  };
}

// ── the page ────────────────────────────────────────────────────────────────

export default async function SharedTripPage(props: { params: Promise<{ token: string }> }) {
  const params = await props.params;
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
    <Frame bar>
      <Trip trip={found.trip} token={params.token} />
    </Frame>
  );
}
