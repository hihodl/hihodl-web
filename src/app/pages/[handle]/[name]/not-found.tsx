import Link from "next/link";

import { Frame, Note } from "@/app/t/[token]/Frame";
import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";

/** A page link that does not work: unknown, stopped, ended or deleted. It never says which. */
export default async function SharedPageNotFound() {
  await applyRequestLocale();
  return (
    <Frame>
      <Note title={t("publicPages.page.missingTitle")} body={t("publicPages.page.missingBody")}>
        <Link href="/" className="mt-6 text-[14px] font-bold underline decoration-[var(--chip-line)] underline-offset-4">
          {t("publicPages.goToHold")}
        </Link>
      </Note>
    </Frame>
  );
}
