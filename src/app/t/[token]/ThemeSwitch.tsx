"use client";

import { useEffect, useRef, useState } from "react";

import { readLook, THEME_KEY, type Look } from "./theme";

const LOOKS: readonly Look[] = ["hold", "light", "dark"];

/**
 * How this reader sees a shared page (Alex, 22-Dec-2026): HOLD (the page's own
 * ground, HiChat's Lake unless its maker picked another), Light or Dark.
 * Kept on this browser only; it never changes the page for anybody else.
 */
export function ThemeSwitch({ light, dark }: { light: string; dark: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState<Look>("hold");
  const root = () => ref.current?.closest<HTMLElement>(".trip");
  useEffect(() => {
    setLook(readLook(root()?.dataset.theme));
  }, []);
  const pick = (next: Look) => {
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
    <div ref={ref} role="radiogroup" aria-label={`HOLD · ${light} · ${dark}`} className="flex items-center gap-0.5 rounded-full bg-[var(--chip)] p-1">
      {LOOKS.map((l) => (
        <button
          key={l}
          type="button"
          role="radio"
          aria-checked={look === l}
          aria-label={label[l]}
          title={label[l]}
          onClick={() => pick(l)}
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-[background-color,color,transform] duration-150 active:scale-[0.94] ${
            look === l ? "bg-[var(--solid)] text-[color:var(--on-solid)]" : "text-[color:var(--sub)] hover:text-[color:var(--ink)]"
          }`}
        >
          {l === "hold" ? (
            <span aria-hidden className="text-[11px] font-black tracking-[-0.2px]">
              H
            </span>
          ) : (
            <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {l === "light" ? (
                <path d="M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              ) : (
                <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z" />
              )}
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}
