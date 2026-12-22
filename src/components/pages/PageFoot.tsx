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

/** After the last section: make your own, get HOLD, open it in the app. Like a shared trip's foot. */
export function PageFoot({ inApp }: { inApp?: string }) {
  return (
    <footer className="mt-20">
      <div className={`${CARD} flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center md:justify-between`}>
        <div className="max-w-[520px]">
          <h2 className="text-[23px] font-extrabold leading-[28px] tracking-[-0.4px]">{t("publicPages.page.makeTitle")}</h2>
          <p className={`mt-1.5 text-[15px] leading-[21px] ${SUB}`}>{t("publicPages.page.makeBody")}</p>
        </div>
        <div className="flex w-full shrink-0 flex-col items-center gap-3 md:w-[240px]">
          <DownloadLink className={CTA}>{t("publicPages.trip.getHold")}</DownloadLink>
          {inApp ? (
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
