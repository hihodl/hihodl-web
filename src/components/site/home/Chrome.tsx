"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Wordmark } from "@/components/site/Wordmark";
import { DownloadLink } from "@/components/site/DownloadLink";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/appLinks";

/**
 * The page's own top bar and footer. Persona keeps both nearly empty: the
 * name, one action, and nothing that sends the visitor away before the
 * product has been seen.
 *
 * `themed`: the page wears HOLD, Light or Dark (t/[token]/palette.ts), so the
 * bar is glass in that look's colours from the first frame. `start` sits next
 * to the name and `end` next to the action.
 */
export function HomeNav({ themed = false, start, end }: { themed?: boolean; start?: ReactNode; end?: ReactNode }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    if (themed) return;
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [themed]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${
        themed
          ? "border-b border-[color:var(--line)] bg-[var(--bar)] text-[color:var(--ink)] backdrop-blur-[24px] backdrop-saturate-[1.8]"
          : solid
          ? "border-b border-white/40 bg-white/55 text-[#0E0E19] shadow-[0_1px_0_rgba(15,15,26,0.04)] backdrop-blur-[24px] backdrop-saturate-[1.8]"
          : "bg-transparent text-white md:bg-white/55 md:text-[#0E0E19] md:backdrop-blur-[24px] md:backdrop-saturate-[1.8]"
      } ${themed ? "" : "transition-colors duration-320"}`}
    >
      <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-4 md:px-5">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="HOLD home">
            <Wordmark className="h-6 w-auto" />
          </Link>
          {start}
        </div>
        <div className="flex items-center gap-3">
          {end}
          <DownloadLink
            className={`inline-flex h-10 items-center whitespace-nowrap rounded-full bg-[#FFB703] px-5 text-[15px] font-semibold text-[#0F0F1A] transition-transform duration-180 hover:scale-[1.03] ${
              end ? "[@media(max-width:374px)]:hidden" : ""
            }`}
          >
            Get HOLD
          </DownloadLink>
        </div>
      </div>
    </header>
  );
}

const SOCIALS = [
  { href: "https://x.com/hiihold", label: "X" },
  { href: "https://instagram.com/hiihold", label: "Instagram" },
  { href: "https://www.tiktok.com/@hiihold", label: "TikTok" },
  { href: "https://t.me/hiihold", label: "Telegram" },
  { href: "https://www.linkedin.com/company/hiihold", label: "LinkedIn" },
];

/** `themed`: in the page's own look (HOLD, Light or Dark) instead of white. */
export function HomeFooter({ themed = false }: { themed?: boolean }) {
  const ink = themed ? "text-[color:var(--ink)]" : "text-[#0F0F1A]";
  const sub = themed ? "text-[color:var(--sub)]" : "text-[#5F6975]";
  const store = themed ? "bg-[var(--solid)] text-[color:var(--on-solid)]" : "bg-[#0F0F1A] text-white";
  const link = `text-[15px] ${ink} ${themed ? "hover:underline" : "hover:text-[#00A6DB]"}`;
  return (
    <footer className={`border-t px-4 pb-12 pt-14 md:px-8 ${themed ? "border-[color:var(--line)]" : "border-black/[0.06] bg-white"}`}>
      <div className="mx-auto max-w-[1240px] md:flex md:items-start md:justify-between">
        <div className="max-w-[360px]">
          <Wordmark className={`h-7 w-auto ${ink}`} />
          <p className={`mt-4 text-[16px] leading-[1.5] ${themed ? sub : "text-[#3F4A55]"}`}>
            Get paid in six currencies, send in seconds, and let Hi do the rest.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={APP_STORE_URL} className={`rounded-full px-4 py-2 text-[14px] font-medium ${store}`}>
              App Store
            </a>
            <a href={PLAY_STORE_URL} className={`rounded-full px-4 py-2 text-[14px] font-medium ${store}`}>
              Google Play
            </a>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-10 md:mt-0">
          <div>
            <p className={`text-[12px] font-medium uppercase tracking-[0.14em] ${sub}`}>Follow</p>
            <ul className="mt-4 space-y-2.5">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={`text-[12px] font-medium uppercase tracking-[0.14em] ${sub}`}>Legal</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/privacy" className={link}>
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={link}>
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className={`mx-auto mt-12 max-w-[1240px] text-[13px] ${sub}`}>© 2026 HOLD. All rights reserved.</p>
    </footer>
  );
}
