"use client";

/**
 * The page the login email lands on when someone is getting back into the
 * account with its verified number (lib/account/stop-recovery). Opening it
 * only asks; "This wasn't me" stops it.
 *
 * The token is handled like the undo email page's (components/account/UndoEmail):
 * read once from `?t=`, kept in memory and this tab's sessionStorage, dropped
 * from the address bar straight away, removed once used.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";

import { btnPrimary, card, eyebrow } from "@/components/ad-space/ui";
import { SUPPORT_EMAIL } from "@/lib/ad-space/config";
import { stopRecovery, tokenFrom, viewFromStopError, type StopNote, type StopView } from "@/lib/account/stop-recovery";
import { STOP_COPY, type StopKey } from "@/lib/account/stop-recovery-copy";
import { UNDO_COPY, pickUndoLocale, type UndoLocale } from "@/lib/account/undo-email-copy";

const TAB_KEY = "hold.stopRecovery.token";

function rememberedToken(): string | null {
  try {
    return window.sessionStorage.getItem(TAB_KEY);
  } catch {
    return null;
  }
}

function rememberToken(t: string | null): void {
  try {
    if (t) window.sessionStorage.setItem(TAB_KEY, t);
    else window.sessionStorage.removeItem(TAB_KEY);
  } catch {
    /* a reload then says the link is not valid; the email's link still works */
  }
}

type Words = {
  t: (k: StopKey) => string;
  shared: (k: "contact" | "noteAgain" | "noteLater" | "invalid") => string;
};

function words(l: UndoLocale): Words {
  return { t: (k) => STOP_COPY[l][k], shared: (k) => UNDO_COPY[l][k] };
}

export function StopRecovery() {
  const token = useRef<string | null | undefined>(undefined);
  const [view, setView] = useState<StopView | null>(null);
  const [locale, setLocale] = useState<UndoLocale | null>(null);

  useEffect(() => {
    if (token.current !== undefined) return;
    const fromUrl = tokenFrom(window.location.search);
    setLocale(pickUndoLocale(window.location.search, navigator.languages ?? [navigator.language]));
    token.current = fromUrl ?? rememberedToken();
    if (fromUrl) rememberToken(fromUrl);
    try {
      window.history.replaceState(window.history.state, "", window.location.pathname);
    } catch {
      /* the address keeps the query; nothing else changes */
    }
    setView(token.current ? { kind: "ask", busy: false, note: null } : { kind: "invalid" });
  }, []);

  const stop = async () => {
    const t = token.current;
    if (!t || view?.kind !== "ask" || view.busy) return;
    const from = view;
    setView({ ...from, busy: true, note: null });
    try {
      await stopRecovery(t);
      token.current = null;
      rememberToken(null);
      setView({ kind: "done" });
    } catch (e) {
      const next = viewFromStopError(e, from);
      if (next.kind !== "ask") rememberToken(null);
      setView(next);
    }
  };

  if (!locale || !view) return <section className={`${card} flex flex-col gap-4 p-5 md:p-6`} aria-busy="true" />;
  const rtl = locale === "ar-AE";
  return (
    <section
      className={`${card} flex flex-col gap-4 p-5 md:p-6`}
      aria-live="polite"
      lang={rtl ? "ar" : locale}
      dir={rtl ? "rtl" : "ltr"}
    >
      <Body view={view} onStop={stop} w={words(locale)} />
    </section>
  );
}

function Title({ children }: { children: ReactNode }) {
  return <h1 className="font-display text-h3 font-light text-text">{children}</h1>;
}

function Line({ children }: { children: ReactNode }) {
  return <p className="break-words text-body text-text-muted [overflow-wrap:anywhere]">{children}</p>;
}

/** Attention is the amber tint, never red. */
function Note({ note, w }: { note: StopNote; w: Words }) {
  return (
    <p role="status" className="rounded-input border border-amber/40 bg-amber/10 px-4 py-3 text-small text-sp-amber">
      {w.shared(note === "later" ? "noteLater" : "noteAgain")}
    </p>
  );
}

function Support({ w }: { w: Words }) {
  return (
    <Line>
      {w.shared("contact")}{" "}
      <a href={`mailto:${SUPPORT_EMAIL}`} className="text-text underline underline-offset-4 hover:text-amber">
        {SUPPORT_EMAIL}
      </a>
    </Line>
  );
}

function Body({ view, onStop, w }: { view: StopView; onStop: () => void; w: Words }) {
  switch (view.kind) {
    case "ask":
      return (
        <>
          <p className={`${eyebrow} text-text-faint`}>{w.t("eyebrow")}</p>
          <Title>{w.t("askTitle")}</Title>
          <Line>{w.t("askLine")}</Line>
          {view.note ? <Note note={view.note} w={w} /> : null}
          <div>
            <button type="button" className={btnPrimary} onClick={onStop} disabled={view.busy} aria-busy={view.busy}>
              {view.busy ? w.t("stopping") : w.t("stop")}
            </button>
          </div>
        </>
      );
    case "done":
      return (
        <>
          <Title>{w.t("doneTitle")}</Title>
          <Line>{w.t("doneLine")}</Line>
          <Support w={w} />
        </>
      );
    case "gone":
      return (
        <>
          <Title>{w.t("gone")}</Title>
          <Support w={w} />
        </>
      );
    case "invalid":
      return <Title>{w.shared("invalid")}</Title>;
  }
}
