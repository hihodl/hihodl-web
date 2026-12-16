import Link from "next/link";

import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";

import { Frame, Note } from "./Frame";

/** A trip link that does not work: unknown, stopped, or long after the trip. It never says which. */
export default async function SharedTripNotFound() {
  await applyRequestLocale();
  return (
    <Frame>
      <Note title={t("publicPages.trip.missingTitle")} body={t("publicPages.trip.missingBody")}>
        <Link href="/" className="mt-6 text-[14px] font-bold text-white underline decoration-white/30 underline-offset-4">
          {t("publicPages.goToHold")}
        </Link>
      </Note>
    </Frame>
  );
}
