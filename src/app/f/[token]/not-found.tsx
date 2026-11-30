import Link from "next/link";

import { Wordmark } from "@/components/site/Wordmark";
import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";

/** A flight link that does not work: unknown, stopped, or past six hours after landing. It never says which. */
export default async function SharedFlightNotFound() {
  await applyRequestLocale();
  return (
    <div className="relative min-h-[100dvh] bg-[#0a1929] text-white">
      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[480px] flex-col px-4 pb-[max(24px,env(safe-area-inset-bottom))]">
        <header className="flex h-14 items-center">
          <Link href="/" aria-label="HOLD" className="text-white">
            <Wordmark className="h-[18px] w-auto" />
          </Link>
        </header>
        <main className="flex flex-1 flex-col items-center justify-center gap-3 pb-16 text-center">
          <h1 className="text-[22px] font-extrabold leading-[28px] tracking-[-0.3px]">{t("publicPages.flight.missingTitle")}</h1>
          <p className="max-w-[340px] text-[15px] leading-[21px] text-[#CFE3EC]">{t("publicPages.flight.missingBody")}</p>
          <Link href="/" className="mt-6 text-[14px] font-bold text-white underline decoration-white/30 underline-offset-4">
            {t("publicPages.goToHold")}
          </Link>
        </main>
      </div>
    </div>
  );
}
