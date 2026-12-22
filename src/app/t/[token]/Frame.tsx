import Link from "next/link";
import type { ReactNode } from "react";

import { Wordmark } from "@/components/site/Wordmark";
import { currentLocale, t } from "@/lib/app/i18n";
import { groundCss, groundFoot, type PageGround } from "@/lib/pages/grounds";

import { ThemeSwitch } from "./ThemeSwitch";
import { REMEMBER_LOOK, type Look } from "./theme";

/**
 * Every colour of a shared page, trip or Pages (Alex, 22-Dec-2026), in three
 * looks the reader picks for themselves:
 *   HOLD   the default: the page's ground (HiChat's Lake unless its maker
 *          picked another), white ink, glass cards
 *   light  Apple's #F5F5F7 ground, #1D1D1F ink, white cards
 *   dark   Apple's #1D1D1F ground, #F5F5F7 ink, #2C2C2E cards
 * The one thing to do is a white button with dark ink in all three (parts.tsx CTA), as in HiChat.
 */
const PALETTE = `
.trip{--veil:10,25,41;--ink:#fff;--sub:#D5DCE3;--dim:#A9B8C4;--card:rgba(13,24,32,.5);--line:rgba(255,255,255,.14);--hair:rgba(255,255,255,.10);--chip:rgba(255,255,255,.14);--chip-line:rgba(255,255,255,.26);--solid:#fff;--on-solid:#0a1929;--bar:rgba(13,24,32,.55);color-scheme:dark}
.trip[data-theme=light]{--veil:29,29,31;--ink:#1D1D1F;--sub:#6E6E73;--dim:#86868B;--card:#FFFFFF;--line:rgba(0,0,0,.08);--hair:rgba(0,0,0,.06);--chip:rgba(0,0,0,.05);--chip-line:rgba(0,0,0,.12);--solid:#1D1D1F;--on-solid:#F5F5F7;--bar:rgba(245,245,247,.82);--ground:#F5F5F7;--mesh:#F5F5F7;color-scheme:light}
.trip[data-theme=dark]{--veil:0,0,0;--ink:#F5F5F7;--sub:#A1A1A6;--dim:#86868B;--card:#2C2C2E;--line:rgba(255,255,255,.10);--hair:rgba(255,255,255,.07);--chip:rgba(255,255,255,.10);--chip-line:rgba(255,255,255,.20);--solid:#F5F5F7;--on-solid:#1D1D1F;--bar:rgba(29,29,31,.82);--ground:#1D1D1F;--mesh:#1D1D1F;color-scheme:dark}
`;
/** The HOLD look's ground: the page's own, Lake unless its maker picked another. */
const holdGround = (g: PageGround | null | undefined) => `.trip{--ground:${groundFoot(g)};--mesh:${groundCss(g)}}`;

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
