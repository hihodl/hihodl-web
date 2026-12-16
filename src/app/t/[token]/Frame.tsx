import Link from "next/link";
import type { ReactNode } from "react";

import { Wordmark } from "@/components/site/Wordmark";
import { currentLocale } from "@/lib/app/i18n";

const MESH =
  "linear-gradient(236deg,rgba(255,183,3,0) 8%,rgba(255,183,3,0.10) 22%,rgba(255,183,3,0.03) 40%,rgba(255,183,3,0) 60%),linear-gradient(180deg,#1a5276 0%,#0f3555 37.5%,#0a1929 75%,#0a1929 100%)";

/** The ground and the wordmark every state of a shared trip sits on. */
export function Frame({ children }: { children: ReactNode }) {
  return (
    <div dir={currentLocale() === "ar-AE" ? "rtl" : "ltr"} className="relative min-h-[100dvh] bg-[#0a1929] text-white">
      <div aria-hidden className="pointer-events-none fixed inset-0" style={{ background: MESH }} />
      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[640px] flex-col px-4 pb-[max(24px,env(safe-area-inset-bottom))]">
        <header className="flex h-14 items-center">
          <Link href="/" aria-label="HOLD" className="text-white">
            <Wordmark className="h-[18px] w-auto" />
          </Link>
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
      <p className="max-w-[340px] text-[15px] leading-[21px] text-[#CFE3EC]">{body}</p>
      {children}
    </main>
  );
}
