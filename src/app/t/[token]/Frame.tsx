import Link from "next/link";
import type { ReactNode } from "react";

import { Wordmark } from "@/components/site/Wordmark";
import { currentLocale, t } from "@/lib/app/i18n";
import type { PageGround } from "@/lib/pages/grounds";

import { holdGround, PALETTE } from "./palette";
import { ThemeSwitch } from "./ThemeSwitch";
import { REMEMBER_LOOK, type Look } from "./theme";

/**
 * The ground and the wordmark every state of a shared page sits on: HiChat's
 * ground by default, or the one the page's maker picked (`ground`). Never a
 * photo's tone (Alex, 22-Dec-2026). `bar`: the page has its own bar, and the
 * HOLD / Light / Dark switch is on it.
 */
export function Frame({ children, ground = null, bar = false, look }: { children: ReactNode; ground?: PageGround | null; bar?: boolean; look?: Look }) {
  return (
    <div dir={currentLocale() === "ar-AE" ? "rtl" : "ltr"} suppressHydrationWarning data-theme={look && look !== "hold" ? look : undefined} className="trip relative min-h-[100dvh] bg-[var(--ground)] text-[color:var(--ink)]">
      <style dangerouslySetInnerHTML={{ __html: `${holdGround(ground)}${PALETTE}` }} />
      <script dangerouslySetInnerHTML={{ __html: REMEMBER_LOOK }} />
      <div aria-hidden className="pointer-events-none fixed inset-0 [background:var(--mesh)]" />
      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1120px] flex-col px-4 pb-[max(24px,env(safe-area-inset-bottom))] sm:px-6 lg:px-8">
        <header className="flex h-16 items-center justify-between">
          <Link href="/" aria-label="HOLD">
            <Wordmark className="h-[18px] w-auto" />
          </Link>
          {bar ? null : <ThemeSwitch light={t("publicPages.trip.light")} dark={t("publicPages.trip.dark")} background={t("publicPages.page.background")} />}
        </header>
        {children}
      </div>
    </div>
  );
}

/** A state with no trip to draw: what happened, and what to do. */
export function Note({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 pb-16 text-center">
      <h1 className="text-[22px] font-extrabold leading-[28px] tracking-[-0.3px]">{title}</h1>
      <p className="max-w-[340px] text-[15px] leading-[21px] text-[color:var(--sub)]">{body}</p>
      {children}
    </main>
  );
}
