"use client";

import type { ReactNode } from "react";

import { inAppHref, usePhone } from "@/components/app/link/in-app";

/**
 * Opens this trip (or `path`, e.g. a page's `p/<token>`) in the app, from the phone the page is on. On a computer
 * there is no app to open, so it draws `otherwise` (or nothing).
 */
export function OpenInHold({ token, path, className, children, otherwise = null }: { token: string; path?: string; className?: string; children: ReactNode; otherwise?: ReactNode }) {
  const phone = usePhone();
  const href = inAppHref(path ?? `t/${token}`, phone);
  if (phone === undefined) return null;
  if (!href) return <>{otherwise}</>;
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
