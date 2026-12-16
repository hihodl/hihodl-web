"use client";

import { useEffect, useRef, useState } from "react";

import { THEME_KEY } from "./theme";

type Theme = "light" | "dark";

/** Light for reading in the sun. Kept on this browser only. */
export function ThemeSwitch({ light, dark }: { light: string; dark: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState<Theme>("dark");
  const root = () => ref.current?.closest<HTMLElement>(".trip");
  useEffect(() => {
    if (root()?.dataset.theme === "light") setTheme("light");
  }, []);
  const flip = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    const el = root();
    if (el) el.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private browsing: it lasts until the page is closed.
    }
  };
  return (
    <button
      ref={ref}
      type="button"
      onClick={flip}
      aria-label={theme === "light" ? dark : light}
      className="-me-2 flex h-11 w-11 items-center justify-center rounded-full text-[color:var(--sub)] transition-transform duration-150 hover:text-[color:var(--ink)] active:scale-[0.94]"
    >
      <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {theme === "light" ? (
          <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z" />
        ) : (
          <path d="M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        )}
      </svg>
    </button>
  );
}
