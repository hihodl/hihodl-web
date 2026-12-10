"use client";

/**
 * "Get the HOLD app": what somebody without a wallet made in the app sees.
 *
 * The web does not make wallets and does not pay by itself any more (Alex,
 * 2026-09-24). The wallet is made in the HOLD app, on an iPhone or an Android
 * phone, and the web opens that wallet; the phone approves every payment. So
 * wherever the web used to say "make your wallet here", it says this instead,
 * with both stores.
 *
 *   GetTheAppScreen   the whole page, in the shell's gate (Shell.tsx): the
 *                     look of InTheAppScreen, "I've made it, check again",
 *                     Sign out, and "Go to Spaces" for a HOLD Partner only.
 *                     On a phone, only that phone's store (2026-11-18: an
 *                     Android sign up saw both badges, a way to Spaces, and
 *                     left without the app)
 *   GetTheAppCard     the same words in a card, for a sheet or a screen that
 *                     needed a wallet (a spot's checkout, a stay's, Payout)
 */

import Link from "next/link";
import { useState } from "react";

import { t } from "@/lib/app/i18n";
import { useT } from "@/lib/app/i18n/react";
import { signOut } from "@/lib/creator/session";
import { thisDevice } from "@/lib/link/ua";

import { glass } from "../ui";
import { StoreButtons } from "./products";

/** The words, read when drawn so they follow the language. */
export function getTheApp(): { title: string; body: string } {
  return { title: t("shell.getApp.title"), body: t("shell.getApp.body") };
}

export function GetTheAppCard({ title, body }: { title?: string; body?: string }) {
  useT();
  const words = getTheApp();
  title ??= words.title;
  body ??= words.body;
  return (
    <div className="flex flex-col gap-3 rounded-[16px] border border-white/10 bg-white/[0.05] p-3.5">
      <div>
        <p className="text-[15px] font-strong text-white">{title}</p>
        <p className="mt-1 text-[13px] leading-[19px] text-white/70">{body}</p>
      </div>
      <StoreButtons />
    </div>
  );
}

export function GetTheAppScreen({
  checking = false,
  failed = false,
  onCheck,
  spacesHref,
}: {
  /** "Check again" is reading the status. */
  checking?: boolean;
  /** The status could not be read: the screen asks to retry, and lets nobody in. */
  failed?: boolean;
  onCheck: () => void;
  /** Spaces, for a HOLD Partner only (useDoor's `spaces`); null for everybody else. */
  spacesHref?: string | null;
}) {
  const t = useT();
  const words = getTheApp();
  // The shell draws this only in the browser, after the session is read.
  const [phone] = useState(() => thisDevice().phone);
  const small = "rounded-[8px] px-2 py-1 text-small text-[#9FB7C2] hover:bg-white/10 hover:text-text";
  return (
    <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-10">
      <section className={`${glass} flex w-full max-w-[560px] flex-col gap-5 p-6 sm:p-8`}>
        {failed ? (
          <>
            <div>
              <h1 className="text-[22px] font-medium leading-tight text-text">{t("shell.getApp.failedTitle")}</h1>
              <p className="mt-2 text-body leading-relaxed text-[#CFE3EC]">{t("shell.getApp.failedBody")}</p>
            </div>
            <button
              type="button"
              onClick={onCheck}
              disabled={checking}
              className="inline-flex h-11 items-center justify-center rounded-[12px] bg-amber px-5 text-small font-bold text-text-on-amber transition-colors hover:bg-amber-glow disabled:opacity-60"
            >
              {checking ? t("shell.getApp.checking") : t("shell.getApp.retry")}
            </button>
          </>
        ) : (
          <>
            <div>
              <h1 className="text-[22px] font-medium leading-tight text-text">{words.title}</h1>
              <p className="mt-2 text-body leading-relaxed text-[#CFE3EC]">{words.body}</p>
            </div>
            {/* On a phone the only way on is the app. Signing in here again
                and pressing a big "check again" read as a login loop (Abi
                Tatang, 10-Dec-2026: four sign-ins in five minutes, the app
                never installed). So it says the website does not sign you in
                to the app, the store is the one big button, and checking
                again is a small link. */}
            <div className="rounded-[14px] border border-white/10 bg-white/[0.04] px-4 py-3">
              <p className="text-small font-medium text-text">{t(phone ? "shell.getApp.phoneNotTheApp" : "shell.getApp.noWebWallet")}</p>
              <p className="mt-0.5 text-tiny text-[#9FB7C2]">{t(phone ? "shell.getApp.phoneSignInThere" : "shell.getApp.makeOnce")}</p>
            </div>
            <StoreButtons only={phone} />
            {phone ? null : (
              <button
                type="button"
                onClick={onCheck}
                disabled={checking}
                className="inline-flex h-11 items-center justify-center rounded-[12px] bg-amber px-5 text-small font-bold text-text-on-amber transition-colors hover:bg-amber-glow disabled:opacity-60"
              >
                {checking ? t("shell.getApp.checking") : t("shell.getApp.checkAgain")}
              </button>
            )}
          </>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {spacesHref ? (
            <Link href={spacesHref} className={small}>
              {t("shell.getApp.goToSpaces")}
            </Link>
          ) : phone && !failed ? (
            <button type="button" onClick={onCheck} disabled={checking} className={small}>
              {checking ? t("shell.getApp.checking") : t("shell.getApp.checkAgain")}
            </button>
          ) : (
            <span />
          )}
          <button type="button" onClick={() => void signOut()} className={small}>
            {t("common.signOut")}
          </button>
        </div>
      </section>
    </div>
  );
}
