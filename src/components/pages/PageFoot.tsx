import { fmt } from "@/app/t/[token]/words";
import { OpenInHold } from "@/app/t/[token]/OpenInHold";
import { CARD, CTA, DIM, QUIET, SUB } from "@/app/t/[token]/parts";
import { DownloadLink } from "@/components/site/DownloadLink";
import { t } from "@/lib/app/i18n";

/** "Live numbers, read 22 December 2026.", in the reader's language. Server only. */
function AsOf({ at }: { at: string }) {
  const d = new Date(at);
  if (Number.isNaN(d.getTime())) return null;
  return <p>{t("publicPages.page.asOf", { date: fmt(d, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) })}</p>;
}

/**
 * After the last section: make your own, get HOLD, open it in the app. Like a shared trip's foot.
 * `canUse`: its maker lets readers start their own from this page; that is done in the app, where the reader is known.
 */
export function PageFoot({ inApp, canUse = false, chat = false }: { inApp?: string; canUse?: boolean; /** The page is a shared conversation. */ chat?: boolean }) {
  const use = canUse && !!inApp;
  return (
    <footer className="mt-20">
      <div className={`${CARD} flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center md:justify-between`}>
        <div className="max-w-[520px]">
          <h2 className="text-[23px] font-extrabold leading-[28px] tracking-[-0.4px]">{t(use ? "publicPages.page.useTitle" : chat ? "publicPages.page.chatTitle" : "publicPages.page.makeTitle")}</h2>
          <p className={`mt-1.5 text-[15px] leading-[21px] ${SUB}`}>{t(use ? "publicPages.page.useBody" : chat ? "publicPages.page.chatBody" : "publicPages.page.makeBody")}</p>
        </div>
        <div className="flex w-full shrink-0 flex-col items-center gap-3 md:w-[240px]">
          {use ? (
            <OpenInHold
              token={inApp!}
              path={inApp}
              className={CTA}
              otherwise={<p className="text-center text-[15px] font-bold">{t("publicPages.trip.holdOnlyPhone")}</p>}
            >
              {t("publicPages.page.useCta")}
            </OpenInHold>
          ) : null}
          <DownloadLink className={use ? QUIET : CTA}>{t("publicPages.trip.getHold")}</DownloadLink>
          {inApp && !use ? (
            <OpenInHold token={inApp} path={inApp} className={QUIET}>
              {t("publicPages.trip.openInHold")}
            </OpenInHold>
          ) : null}
        </div>
      </div>
      <p className={`mt-5 text-center text-[12.5px] leading-[18px] ${DIM}`}>{t("publicPages.flight.madeWith")}</p>
    </footer>
  );
}
PageFoot.AsOf = AsOf;
