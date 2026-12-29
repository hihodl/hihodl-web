import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";

import { Refresh } from "@/app/f/[token]/Refresh";
import { Frame, Note } from "@/app/t/[token]/Frame";
import { OpenInHold } from "@/app/t/[token]/OpenInHold";
import { readLook } from "@/app/t/[token]/theme";
import { CTA, QUIET } from "@/app/t/[token]/parts";
import { OwnerGround } from "@/components/pages/OwnerGround";
import { isChat, PageDoc } from "@/components/pages/PageDoc";
import { CARD_H, CARD_W } from "@/components/pages/ChatCard";
import { PageFoot } from "@/components/pages/PageFoot";
import { DownloadLink } from "@/components/site/DownloadLink";
import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";
import { withAffiliateLinks } from "@/lib/pages/affiliate";
import { getSharedPage } from "@/lib/pages/server";

/**
 * hihodl.xyz/@<handle>/<name>: a page somebody made with their assistant and
 * shared (Pages v1, .brain/features/pages-v1-contract.md), e.g.
 * /@ana/informe-noviembre-x7k2pq for money (a nickname and a random tail).
 * next.config.js rewrites /@:handle/:name here: a folder starting with "@"
 * would be a parallel route.
 *
 * The backend draws the page from live data on every read as sections of
 * fixed blocks and decides what may be seen: no merchant, person, account or
 * balance. A link kept for people on HOLD shows only "Open in HOLD".
 *
 * Never cached (`force-dynamic`, `no-store` from next.config.js), never
 * indexed (noindex here and `X-Robots-Tag`), never sent on as a Referer. The
 * shared card (Open Graph) carries the page's title only: no number. A shared
 * conversation also has its picture (api/og/p): what its maker saw and sent.
 */

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ handle: string; name: string }> };

const NOINDEX: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  referrer: "no-referrer",
  alternates: { canonical: null },
};

const load = cache(async (handle: string, name: string) =>
  getSharedPage(
    decodeURIComponent(handle),
    decodeURIComponent(name),
    await headers(),
  ),
);

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  await applyRequestLocale();
  const found = await load(params.handle, params.name);
  if (found.kind === "hold_only") {
    const title = t("publicPages.page.holdOnlyTitle");
    const description = t("publicPages.page.metaDescription");
    return {
      ...NOINDEX,
      title,
      description,
      openGraph: { title, description, siteName: "HOLD" },
    };
  }
  if (found.kind !== "found") return { ...NOINDEX, title: "HOLD" };
  const title = found.page.title;
  // Its colour is in the address only so an app that keeps pictures asks again when it changes.
  const { look, ground } = found.page.theme ?? {};
  const image = isChat(found.page)
    ? { url: `https://hihodl.xyz/api/og/p/${encodeURIComponent(decodeURIComponent(params.handle))}/${encodeURIComponent(decodeURIComponent(params.name))}?c=${look ?? ground?.id ?? "lake"}`, width: CARD_W, height: CARD_H, alt: title }
    : null;
  const description = t(isChat(found.page) ? "publicPages.page.chatDescription" : "publicPages.page.metaDescription");
  return {
    ...NOINDEX,
    title,
    description,
    openGraph: { title, description, siteName: "HOLD", ...(image ? { images: [image] } : {}) },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, ...(image ? { images: [image.url] } : {}) },
  };
}

export default async function SharedPage(props: Params) {
  const params = await props.params;
  await applyRequestLocale();
  const found = await load(params.handle, params.name);
  if (found.kind === "missing") notFound();
  const inApp = `@${decodeURIComponent(params.handle)}/${decodeURIComponent(params.name)}`;

  if (found.kind === "unreachable") {
    return (
      <Frame>
        <Note
          title={t("publicPages.page.unreachableTitle")}
          body={t("publicPages.trip.unreachableBody")}
        >
          <Refresh seconds={60} />
        </Note>
      </Frame>
    );
  }
  if (found.kind === "hold_only") {
    return (
      <Frame>
        <Note
          title={t("publicPages.page.holdOnlyTitle")}
          body={t("publicPages.page.holdOnlyBody")}
        >
          <div className="mt-5 flex w-full max-w-[340px] flex-col items-center gap-4">
            <OpenInHold
              token={params.name}
              path={inApp}
              className={CTA}
              otherwise={
                <p className="text-[15px] font-bold">
                  {t("publicPages.trip.holdOnlyPhone")}
                </p>
              }
            >
              {t("publicPages.trip.openInHold")}
            </OpenInHold>
            <DownloadLink className={QUIET}>
              {t("publicPages.trip.getHold")}
            </DownloadLink>
          </div>
        </Note>
      </Frame>
    );
  }
  const shared = withAffiliateLinks(found.page);
  // Its options are still arriving: said under the title, and read again every few seconds until they are in.
  const finding = typeof shared.finding === "string" && shared.finding ? shared.finding : null;
  const page = finding ? { ...shared, subtitle: finding } : shared;
  return (
    <Frame ground={page.theme?.ground ?? null} look={readLook(page.theme?.look)}>
      {finding ? <Refresh key="finding" seconds={3} atLeast={3} /> : <Refresh key="idle" seconds={300} />}
      <main className="flex flex-1 flex-col pb-6 pt-2">
        <PageDoc
          page={page}
          path={`/${inApp}`}
          meta={page.kind === "money" ? <PageFoot.AsOf at={page.asOf} /> : null}
          foot={<PageFoot inApp={inApp} canUse={found.canUse} chat={isChat(page)} />}
        />
      </main>
      <OwnerGround
        handle={decodeURIComponent(params.handle)}
        name={decodeURIComponent(params.name)}
        ground={page.theme?.ground ?? null}
        labels={{
          title: t("publicPages.page.background"),
          hint: t("publicPages.page.backgroundHint"),
          failed: t("publicPages.page.backgroundFailed"),
          gradients: t("publicPages.page.backgroundGradients"),
          colours: t("publicPages.page.backgroundColours"),
          done: t("publicPages.page.backgroundDone"),
        }}
      />
    </Frame>
  );
}
