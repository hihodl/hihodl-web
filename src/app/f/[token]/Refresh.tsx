"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Reads the shared flight again every `seconds` (the server renders the
 * page), and at once when the tab comes back after being hidden. Draws
 * nothing: no spinner, no animation. Never sooner than `atLeast`: only a page
 * that is filling itself asks for less than half a minute.
 */
export function Refresh({ seconds, atLeast = 30 }: { seconds: number; atLeast?: number }) {
  const router = useRouter();
  useEffect(() => {
    const ms = Math.max(atLeast, seconds) * 1000;
    let last = Date.now();
    const go = () => {
      last = Date.now();
      router.refresh();
    };
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") go();
    }, ms);
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() - last > ms) go();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [router, seconds, atLeast]);
  return null;
}
