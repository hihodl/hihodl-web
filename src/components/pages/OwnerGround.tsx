"use client";

import { useEffect, useState } from "react";

import { setOwnerGround, useOwnerGround } from "@/lib/pages/owner-ground-store";

import { read } from "@/lib/app/hold-api";
import { accessToken } from "@/lib/creator/session";
import {
  GROUND_COLOURS,
  GROUND_GRADIENTS,
  groundCss,
  groundFoot,
  type PageGround,
} from "@/lib/pages/grounds";

/**
 * The Background picker on a shared page, for its maker only (Alex,
 * 22-Dec-2026: readers pick HOLD / Light / Dark for themselves, only the
 * maker changes the page's ground).
 *
 * Nothing shows unless this browser is signed in to HOLD and the backend says
 * the page is the caller's (`mine` on GET /pages/by-link). The choice is drawn
 * at once and saved with PATCH /pages/:id { ground }; the backend checks the
 * owner again, so this component is a convenience, never the gate.
 *
 * Grounds are the app's own: HiChat's gradients and the wallet's colours,
 * never a photo.
 */
type Labels = {
  title: string;
  hint: string;
  failed: string;
  gradients: string;
  colours: string;
  done: string;
};

const valueOf = (g: PageGround) =>
  `${g.kind === "gradient" ? "ground" : "colour"}:${g.id}`;
const same = (a: PageGround | null, b: PageGround) =>
  (a ?? { kind: "gradient", id: "lake" }).kind === b.kind &&
  (a ?? { kind: "gradient", id: "lake" }).id === b.id;
const GRADIENTS: readonly PageGround[] = Object.keys(GROUND_GRADIENTS).map(
  (id) => ({ kind: "gradient", id }) as const,
);
const COLOURS: readonly PageGround[] = Object.keys(GROUND_COLOURS).map(
  (id) => ({ kind: "colour", id }) as const,
);
const nameOf = (g: PageGround | null) => {
  const id = g?.id ?? "lake";
  return id.charAt(0).toUpperCase() + id.slice(1);
};
/** One round swatch, as in the app's Background sheet: a white ring and a check on the chosen one. */
function Swatch({
  g,
  on,
  onPick,
}: {
  g: PageGround;
  on: boolean;
  onPick: (g: PageGround) => void;
}) {
  return (
    <li className="shrink-0 snap-start">
      <button
        type="button"
        role="radio"
        aria-checked={on}
        aria-label={nameOf(g)}
        title={nameOf(g)}
        onClick={() => onPick(g)}
        className="relative block h-[52px] w-[52px] rounded-full outline-none transition-transform duration-150 ease-out focus-visible:ring-2 focus-visible:ring-white/70 active:scale-[0.94]"
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]"
          style={{ background: groundCss(g) }}
        />
        <span
          aria-hidden
          className={`absolute -inset-[4px] rounded-full border-2 transition-opacity duration-150 ${on ? "border-white opacity-100" : "border-transparent opacity-0"}`}
        />
        {on ? (
          <span
            aria-hidden
            className="absolute inset-0 grid place-items-center"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_1px_2px_rgba(0,0,0,.45)]"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
        ) : null}
      </button>
    </li>
  );
}

/**
 * `preview`: the gallery shows the picker without a session and saves nothing (`startOpen`: with the sheet up).
 * No button of its own: the H of the look switch opens it (owner-ground-store).
 * On a phone each row swipes; from `sm` up every swatch shows, wrapped.
 */
export function OwnerGround({
  handle,
  name,
  ground,
  labels,
  preview = false,
  startOpen = false,
}: {
  handle: string;
  name: string;
  ground: PageGround | null;
  labels: Labels;
  preview?: boolean;
  startOpen?: boolean;
}) {
  const [pageId, setPageId] = useState<string | null>(
    preview ? "preview" : null,
  );
  const { open } = useOwnerGround();
  const setOpen = (o: boolean) => setOwnerGround({ open: o });
  const [current, setCurrent] = useState<PageGround | null>(ground);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (preview) return;
    let gone = false;
    (async () => {
      if (!(await accessToken())) return;
      try {
        const out = await read<{ page: { id: string }; mine?: boolean }>(
          `pages/by-link/${encodeURIComponent(handle)}/${encodeURIComponent(name)}`,
        );
        if (!gone && out.mine) setPageId(out.page.id);
      } catch {
        /* not signed in, not theirs, or offline: the picker stays away */
      }
    })();
    return () => {
      gone = true;
    };
  }, [handle, name, preview]);

  // The H in the look switch carries the arrow once the page is known to be the reader's.
  useEffect(() => {
    setOwnerGround({
      editable: !!pageId,
      open: !!pageId && preview && startOpen,
    });
    if (!pageId) return;
    const esc = (e: KeyboardEvent) =>
      e.key === "Escape" && setOwnerGround({ open: false });
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      setOwnerGround({ editable: false, open: false });
    };
  }, [pageId, preview, startOpen]);

  if (!pageId) return null;

  const pick = async (g: PageGround) => {
    const before = current;
    setCurrent(g);
    setFailed(false);
    if (preview) return;
    try {
      await read(`pages/${pageId}`, {
        method: "PATCH",
        json: { ground: valueOf(g) },
      });
    } catch {
      setCurrent(before);
      setFailed(true);
    }
  };

  const row = (title: string, choices: readonly PageGround[]) => (
    <div className="mt-5">
      <p className="px-5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-white/55">
        {title}
      </p>
      <ul
        role="radiogroup"
        aria-label={title}
        className="mt-3 flex snap-x scroll-px-5 gap-3.5 overflow-x-auto px-5 pb-2 pt-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {choices.map((g) => (
          <Swatch key={valueOf(g)} g={g} on={same(current, g)} onPick={pick} />
        ))}
      </ul>
    </div>
  );

  return (
    <>
      {current !== ground ? (
        <style
          dangerouslySetInnerHTML={{
            __html: `.trip{--ground:${groundFoot(current)};--mesh:${groundCss(current)}}`,
          }}
        />
      ) : null}
      {open ? (
        <button
          type="button"
          aria-label={labels.done}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 cursor-default bg-black/25"
        />
      ) : null}
      <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(12px,env(safe-area-inset-bottom))]">
        {open ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={labels.title}
            className="w-full max-w-[460px] sm:max-w-[600px] animate-[pg-sheet_.32s_cubic-bezier(.16,1,.3,1)] overflow-hidden rounded-[32px] border border-white/[0.14] bg-[rgba(16,26,36,.62)] pb-4 text-white shadow-[0_20px_60px_rgba(0,0,0,.45)] backdrop-blur-[40px] backdrop-saturate-150 motion-reduce:animate-none"
          >
            <style>
              {
                "@keyframes pg-sheet{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}"
              }
            </style>
            <div
              aria-hidden
              className="mx-auto mt-2.5 h-[5px] w-9 rounded-full bg-white/25"
            />
            <div className="mt-3 px-5 text-center">
              <p className="text-[17px] font-extrabold">{labels.title}</p>
              <p className="mt-0.5 text-[13px] font-semibold text-white/70">
                {nameOf(current)}
              </p>
            </div>
            {row(labels.gradients, GRADIENTS)}
            {row(labels.colours, COLOURS)}
            <p
              role={failed ? "alert" : undefined}
              className={`mt-3 px-5 text-center text-[12.5px] font-semibold ${failed ? "text-[#FFB4A8]" : "text-white/55"}`}
            >
              {failed ? labels.failed : labels.hint}
            </p>
            <div className="mt-4 px-5">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-[52px] w-full items-center justify-center rounded-[26px] bg-white text-[16px] font-extrabold text-[#0F0F1A] transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                {labels.done}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
