import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

import { HomeFooter, HomeNav } from "@/components/site/home/Chrome";
import { interTight } from "@/components/site/home/font";
import { Contents, type ContentsItem } from "./Contents";
import styles from "./legal.module.css";

/**
 * Privacy and Terms in the new site's look (home/ui.tsx): a white page, near
 * black type in Inter Tight, the home's glass bar and footer, and a list of
 * contents that follows the reading.
 *
 * The page passes plain h1, h2, h3, p, ul and li, one <section> per h2, because
 * the app builds its own copy from that file (hihodl-wallet
 * scripts/legal-from-web.mjs). Styling lives in legal.module.css, and the list
 * of contents is read from the h2s, so nothing is written twice.
 */

const RELATED = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/legal/flights", label: "Flights" },
  { href: "/legal/stays", label: "Stays" },
  { href: "/legal/experiences", label: "Experiences" },
  { href: "/legal/esim", label: "eSIM" },
  { href: "/legal/hipoints", label: "HiPoints" },
  { href: "/legal/providers", label: "Providers" },
  { href: "/e-sign", label: "E-Sign Consent" },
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
    <div className={`${interTight.className} min-h-dvh bg-white`}>
      <HomeNav light />
      <main className="mx-auto max-w-[1120px] px-4 pb-20 pt-28 md:px-8 md:pb-28 md:pt-40">
        <div className={styles.header}>{header}</div>
        <div className="mt-10 lg:mt-20 lg:grid lg:grid-cols-[260px_minmax(0,680px)] lg:justify-between lg:gap-16">
          <Contents items={items} />
          <div>
            <article className={styles.doc}>{sections}</article>
            <nav aria-label="Other legal documents" className="mt-16 border-t border-black/[0.08] pt-8">
              <ul className="flex flex-wrap gap-2">
                {RELATED.filter((l) => l.href !== current).map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="inline-flex h-10 items-center rounded-full bg-[#F4F5F7] px-4 text-[15px] text-[#0F0F1A] transition-colors duration-180 hover:bg-[#E9EBEF]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
