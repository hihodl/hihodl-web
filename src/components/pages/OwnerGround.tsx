"use client";

import { useEffect, useState } from "react";

import { read } from "@/lib/app/hold-api";
import { accessToken } from "@/lib/creator/session";
import { GROUND_COLOURS, GROUND_GRADIENTS, groundCss, groundFoot, type PageGround } from "@/lib/pages/grounds";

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
type Labels = { title: string; hint: string; failed: string };

const valueOf = (g: PageGround) => `${g.kind === "gradient" ? "ground" : "colour"}:${g.id}`;
const same = (a: PageGround | null, b: PageGround) => (a ?? { kind: "gradient", id: "lake" }).kind === b.kind && (a ?? { kind: "gradient", id: "lake" }).id === b.id;
const CHOICES: readonly PageGround[] = [
  ...Object.keys(GROUND_GRADIENTS).map((id) => ({ kind: "gradient", id }) as const),
  ...Object.keys(GROUND_COLOURS).map((id) => ({ kind: "colour", id }) as const),
];

/** `preview`: the gallery shows the picker without a session and saves nothing. */
export function OwnerGround({ handle, name, ground, labels, preview = false }: { handle: string; name: string; ground: PageGround | null; labels: Labels; preview?: boolean }) {
  const [pageId, setPageId] = useState<string | null>(preview ? "preview" : null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<PageGround | null>(ground);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (preview) return;
    let gone = false;
    (async () => {
      if (!(await accessToken())) return;
      try {
        const out = await read<{ page: { id: string }; mine?: boolean }>(`pages/by-link/${encodeURIComponent(handle)}/${encodeURIComponent(name)}`);
        if (!gone && out.mine) setPageId(out.page.id);
      } catch {
        /* not signed in, not theirs, or offline: the picker stays away */
      }
    })();
    return () => {
      gone = true;
    };
  }, [handle, name, preview]);

  if (!pageId) return null;

  const pick = async (g: PageGround) => {
    const before = current;
    setCurrent(g);
    setFailed(false);
    if (preview) return;
    try {
      await read(`pages/${pageId}`, { method: "PATCH", json: { ground: valueOf(g) } });
    } catch {
      setCurrent(before);
      setFailed(true);
    }
  };

  return (
    <>
      {current !== ground ? <style dangerouslySetInnerHTML={{ __html: `.trip{--ground:${groundFoot(current)};--mesh:${groundCss(current)}}` }} /> : null}
      <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(16px,env(safe-area-inset-bottom))]">
        {open ? (
          <div role="dialog" aria-label={labels.title} className="w-full max-w-[440px] rounded-[28px] border border-white/15 bg-[rgba(13,24,32,.72)] p-4 text-white shadow-[0_12px_40px_rgba(0,0,0,.35)] backdrop-blur-2xl">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-extrabold">{labels.title}</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[15px] font-bold">
                ×
              </button>
            </div>
            <p className="mt-1 text-[12.5px] font-semibold text-white/60">{failed ? labels.failed : labels.hint}</p>
            <ul className="mt-3 grid grid-cols-6 gap-2.5">
              {CHOICES.map((g) => {
                const on = same(current, g);
                return (
                  <li key={valueOf(g)}>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-label={g.id}
                      onClick={() => pick(g)}
                      className={`block aspect-square w-full rounded-full transition-transform duration-150 ease-out active:scale-[0.94] ${on ? "ring-2 ring-white ring-offset-2 ring-offset-[rgba(13,24,32,.9)]" : "ring-1 ring-white/20"}`}
                      style={{ background: groundCss(g) }}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-white pl-2 pr-4 text-[14px] font-extrabold text-[#0F0F1A] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_18px_rgba(0,0,0,0.12)] transition-transform duration-150 ease-out active:scale-[0.97]"
          >
            <span aria-hidden className="h-7 w-7 rounded-full ring-1 ring-black/10" style={{ background: groundCss(current) }} />
            {labels.title}
          </button>
        )}
      </div>
    </>
  );
}
