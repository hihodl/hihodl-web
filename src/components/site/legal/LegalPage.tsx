import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

import { holdGround, PALETTE } from "@/app/t/[token]/palette";
import { REMEMBER_LOOK } from "@/app/t/[token]/theme";
import { ThemeSwitch } from "@/app/t/[token]/ThemeSwitch";
import { HomeFooter, HomeNav } from "@/components/site/home/Chrome";
import { interTight } from "@/components/site/home/font";
import { Contents, ContentsRow, ContentsToggle, type ContentsItem } from "./Contents";
import { REMEMBER_CONTENTS } from "./contents-state";
import styles from "./legal.module.css";

/**
 * Every legal page: Inter Tight, the home's bar and footer, and the three
 * looks of the shared pages. HOLD (HiChat's Lake) is the default; the reader
 * can pick Light or Dark, kept on their browser. The list of contents follows
 * the reading and opens and closes from the bar; closed, the text takes the
 * middle of the page.
 *
 * The page passes plain h1, h2, h3, p, ul and li, one <section> per h2, because
 * the app builds its own copy from that file (hihodl-wallet
 * scripts/legal-from-web.mjs). Styling lives in legal.module.css, and the list
 * of contents is read from the h2s, so nothing is written twice.
 */

const RELATED = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/legal/accounts", label: "Accounts" },
  { href: "/legal/flights", label: "Flights" },
  { href: "/legal/stays", label: "Stays" },
  { href: "/legal/experiences", label: "Experiences" },
  { href: "/legal/esim", label: "eSIM" },
  { href: "/legal/hipoints", label: "HiPoints" },
  { href: "/legal/traveler", label: "Traveler" },
  { href: "/legal/providers", label: "Providers" },
  { href: "/e-sign", label: "E-Sign Consent" },
];

/** The tokenized stock pages link each other first; the rest do not list them. */
const STOCKS = [
  { href: "/legal/tokenized-stocks", label: "Stocks Disclosure" },
  { href: "/legal/stocks-risk", label: "Risk Disclosure" },
  { href: "/legal/restricted-jurisdictions", label: "Restricted Jurisdictions" },
];

type WithChildren = ReactElement<{ id?: string; children?: ReactNode }>;

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return isValidElement(node) ? textOf((node as WithChildren).props.children) : "";
}

/** "9. Data Security" -> "data-security": the link survives a renumbering. */
function slugOf(title: string): string {
  return title
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function LegalPage({ current, children }: { current: string; children: ReactNode }) {
  const items: ContentsItem[] = [];
  let header: ReactNode = null;
  const related = STOCKS.some((l) => l.href === current) ? [...STOCKS, ...RELATED] : RELATED;

  const sections = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    const el = child as WithChildren;
    if (el.type === "header") {
      header = el;
      return null;
    }
    const h2 = Children.toArray(el.props.children).find((c) => isValidElement(c) && c.type === "h2");
    if (el.type !== "section" || !h2) return el;
    const title = textOf(h2);
    const id = el.props.id ?? slugOf(title);
    items.push({ id, title });
    return cloneElement(el, { id });
  });

  return (
    <div suppressHydrationWarning className={`trip relative min-h-dvh bg-[var(--ground)] text-[color:var(--ink)] ${interTight.className} ${styles.page}`}>
      <style dangerouslySetInnerHTML={{ __html: `${holdGround(null)}${PALETTE}` }} />
      <script dangerouslySetInnerHTML={{ __html: `${REMEMBER_LOOK}${REMEMBER_CONTENTS}` }} />
      <div aria-hidden className="pointer-events-none fixed inset-0 [background:var(--mesh)]" />
      <HomeNav themed end={<ThemeSwitch light="Light" dark="Dark" />} />
      <div className="relative">
        <main className={styles.layout}>
          <div className={styles.side}>
            <ContentsToggle />
            <Contents items={items} />
          </div>
          <div className={styles.column}>
            <div className={styles.header}>{header}</div>
            <ContentsRow items={items} />
            <article className={styles.doc}>{sections}</article>
            <nav aria-label="Other legal documents" className="mt-16 border-t border-[color:var(--line)] pt-8">
              <ul className="flex flex-wrap gap-2">
                {related.filter((l) => l.href !== current).map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="inline-flex h-10 items-center rounded-full bg-[var(--chip)] px-4 text-[15px] text-[color:var(--ink)] transition-opacity duration-180 hover:opacity-80"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </main>
        <HomeFooter themed />
      </div>
    </div>
  );
}
