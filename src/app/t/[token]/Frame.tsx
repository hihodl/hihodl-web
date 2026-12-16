import Link from "next/link";
import type { ReactNode } from "react";

import { Wordmark } from "@/components/site/Wordmark";
import { currentLocale, t } from "@/lib/app/i18n";

import { ThemeSwitch } from "./ThemeSwitch";
import { THEME_KEY } from "./theme";

/**
 * Every colour of a shared trip, dark (HOLD's own ground, the default) and
 * light. Amber keeps its value in both: it is only ever the one thing to do.
 */
const PALETTE = `
.trip{--ink:#fff;--sub:#C8D0D9;--dim:#9FB7C2;--card:rgba(13,24,32,.66);--line:rgba(255,255,255,.12);--hair:rgba(255,255,255,.08);--chip:rgba(255,255,255,.14);--chip-line:rgba(255,255,255,.26);--solid:#fff;--on-solid:#0a1929;--pill:rgba(13,32,48,.82);--ground:#0a1929;--mesh:linear-gradient(236deg,rgba(255,183,3,0) 8%,rgba(255,183,3,.10) 22%,rgba(255,183,3,.03) 40%,rgba(255,183,3,0) 60%),linear-gradient(180deg,#1a5276 0%,#0f3555 37.5%,#0a1929 75%,#0a1929 100%);color-scheme:dark}
.trip[data-theme=light]{--ink:#0A1929;--sub:#3F5568;--dim:#526A7C;--card:rgba(255,255,255,.82);--line:rgba(10,41,64,.12);--hair:rgba(10,41,64,.09);--chip:rgba(10,41,64,.06);--chip-line:rgba(10,41,64,.16);--solid:#0A1929;--on-solid:#fff;--pill:rgba(255,255,255,.9);--ground:#E9F1F5;--mesh:linear-gradient(180deg,#CFE3EC 0%,#E3EEF3 37.5%,#F1F6F8 100%);color-scheme:light}
`;
/** Before anything is drawn, so a page kept light never flashes dark. */
const REMEMBER = `try{if(localStorage.getItem(${JSON.stringify(THEME_KEY)})==="light")document.currentScript.parentElement.dataset.theme="light"}catch(e){}`;

/** The ground and the wordmark every state of a shared trip sits on. */
export function Frame({ children }: { children: ReactNode }) {
  return (
    <div dir={currentLocale() === "ar-AE" ? "rtl" : "ltr"} suppressHydrationWarning className="trip relative min-h-[100dvh] bg-[var(--ground)] text-[color:var(--ink)]">
      <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
      <script dangerouslySetInnerHTML={{ __html: REMEMBER }} />
      <div aria-hidden className="pointer-events-none fixed inset-0 [background:var(--mesh)]" />
      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1120px] flex-col px-4 pb-[max(24px,env(safe-area-inset-bottom))] sm:px-6 lg:px-8">
        <header className="flex h-16 items-center justify-between">
          <Link href="/" aria-label="HOLD">
            <Wordmark className="h-[18px] w-auto" />
          </Link>
          <ThemeSwitch light={t("publicPages.trip.light")} dark={t("publicPages.trip.dark")} />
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
