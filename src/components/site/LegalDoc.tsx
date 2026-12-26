/**
 * One product's terms: the title and review date, the box that says who is on
 * the other side of the purchase, then numbered sections, on the same page as
 * Privacy and Terms (legal/LegalPage). The product terms (flights, stays,
 * experiences, HiPoints) share it so they read as one set.
 *
 * Each page is linked from its own checkout in the app ("By paying you accept
 * the Flight Terms"), so it is read mid-purchase: the box answers "who am I
 * buying from" before any clause.
 */

import type { ReactNode } from "react";

import { LegalPage } from "@/components/site/legal/LegalPage";

export type LegalSection = { title: string; body: ReactNode };

/** A paragraph. */
export function P({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

/** A bulleted list. */
export function Ul({ items }: { items: ReactNode[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** An inline link. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href}>{children}</a>;
}

export default function LegalDoc({
  current,
  title,
  reviewed,
  callout,
  sections,
}: {
  /** This page's own path, left out of the links at the foot. */
  current: string;
  title: string;
  /** "October 15, 2026": when the text last changed. */
  reviewed: string;
  /** Who the buyer is dealing with, before any clause. */
  callout: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <LegalPage current={current}>
      <header>
        <h1>{title}</h1>
        <p>Last reviewed: {reviewed}</p>
      </header>
      <aside>{callout}</aside>
      {sections.map((s, i) => (
        <section key={s.title}>
          <h2>
            {i + 1}. {s.title}
          </h2>
          {s.body}
        </section>
      ))}
    </LegalPage>
  );
}
