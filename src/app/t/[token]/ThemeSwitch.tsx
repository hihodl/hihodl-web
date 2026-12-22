"use client";

import { useEffect, useRef, useState } from "react";

import { setOwnerGround, useOwnerGround } from "@/lib/pages/owner-ground-store";

import { readLook, THEME_KEY, type Look } from "./theme";

const LOOKS: readonly Look[] = ["hold", "light", "dark"];

/**
 * How this reader sees a shared page (Alex, 22-Dec-2026): HOLD (the page's own
 * ground, HiChat's Lake unless its maker picked another), Light or Dark.
 * Kept on this browser only; it never changes the page for anybody else.
 *
 * The page's maker, and only the maker (owner-ground-store), sees a down
 * arrow on the H while HOLD is on: pressing it opens the page's Background
 * sheet (components/pages/OwnerGround), the one thing a maker changes for
 * everybody.
 */
export function ThemeSwitch({
  light,
  dark,
  background = "Background",
}: {
  light: string;
  dark: string;
  background?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState<Look>("hold");
  const owner = useOwnerGround();
  const root = () => ref.current?.closest<HTMLElement>(".trip");
  useEffect(() => {
    setLook(readLook(root()?.dataset.theme));
  }, []);
  const pick = (next: Look) => {
    if (next === "hold" && look === "hold" && owner.editable) {
      setOwnerGround({ open: !owner.open });
      return;
    }
    if (owner.open) setOwnerGround({ open: false });
    const el = root();
    if (el) {
      if (next === "hold") delete el.dataset.theme;
      else el.dataset.theme = next;
    }
    setLook(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private browsing: it lasts until the page is closed.
    }
  };
  const label: Record<Look, string> = { hold: "HOLD", light, dark };
  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label={`HOLD · ${light} · ${dark}`}
      className="flex items-center gap-0.5 rounded-full bg-[var(--chip)] p-1"
    >
      {LOOKS.map((l) => {
        const opens = l === "hold" && look === "hold" && owner.editable;
        return (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={look === l}
            aria-label={opens ? `${label[l]} · ${background}` : label[l]}
            title={opens ? background : label[l]}
            onClick={() => pick(l)}
            className={`flex h-9 items-center justify-center gap-1 rounded-full transition-[background-color,color,transform,width,padding] duration-150 active:scale-[0.94] ${opens ? "pl-3 pr-2.5" : "w-9"} ${
              look === l
                ? "bg-[var(--solid)] text-[color:var(--on-solid)]"
                : "text-[color:var(--sub)] hover:text-[color:var(--ink)]"
            }`}
          >
            {l === "hold" ? (
              <>
                <span
                  aria-hidden
                  className="text-[11px] font-black tracking-[-0.2px]"
                >
                  H
                </span>
                {opens ? (
                  <svg
                    width={12}
                    height={12}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className={`transition-transform duration-200 ${owner.open ? "rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                ) : null}
              </>
            ) : (
              <svg
                width={17}
                height={17}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.9}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {l === "light" ? (
                  <path d="M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                ) : (
                  <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z" />
                )}
              </svg>
            )}
          </button>
        );
      })}
    </div>
  );
}
