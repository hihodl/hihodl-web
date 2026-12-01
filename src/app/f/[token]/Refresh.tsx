"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Reads the shared flight again every `seconds` (the server renders the
 * page), and at once when the tab comes back after being hidden. Draws
 * nothing: no spinner, no animation.
 */
export function Refresh({ seconds }: { seconds: number }) {
  const router = useRouter();
  useEffect(() => {
    const ms = Math.max(30, seconds) * 1000;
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
  }, [router, seconds]);
  return null;
}
