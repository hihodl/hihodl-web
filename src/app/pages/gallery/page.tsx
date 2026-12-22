import type { Metadata } from "next";

import { Frame } from "@/app/t/[token]/Frame";
import { OwnerGround } from "@/components/pages/OwnerGround";
import { PageDoc } from "@/components/pages/PageDoc";
import { PageFoot } from "@/components/pages/PageFoot";
import { t } from "@/lib/app/i18n";
import { applyRequestLocale } from "@/lib/app/i18n/server";
import { GALLERY_PAGES } from "@/lib/pages/sample";
import {
  GROUND_COLOURS,
  GROUND_GRADIENTS,
  groundCss,
  type PageGround,
} from "@/lib/pages/grounds";

/**
 * /pages/gallery: every block of a shared page in every variant and every mood,
 * with sample money, in the HOLD / Light / Dark looks (the switch top right),
 * to judge the look before a real page exists. Every ground a maker can pick
 * is shown; `?ground=<id>` puts the whole gallery on one (e.g. ?ground=pine,
 * ?ground=colour:rose). `?look=light|dark` opens it in that look; `?owner=1` (or `open`, with the sheet up) shows the maker's Background picker (saves nothing)
 * (option A, tonal, is the default). Linked from nowhere, never indexed. A static
 * segment beside /pages/[handle]/[name], which needs two segments.
 */

export const metadata: Metadata = {
  title: "Pages gallery",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  referrer: "no-referrer",
  alternates: { canonical: null },
};

export const dynamic = "force-dynamic";

const readParam = (v: string | string[] | undefined): PageGround | null => {
  const s = Array.isArray(v) ? v[0] : v;
  if (!s) return null;
  const [kind, id] = s.includes(":") ? s.split(":") : ["ground", s];
  if (kind === "ground" && GROUND_GRADIENTS[id])
    return { kind: "gradient", id };
  if (kind === "colour" && GROUND_COLOURS[id]) return { kind: "colour", id };
  return null;
};

export default async function PagesGallery({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  await applyRequestLocale();
  const forced = readParam(searchParams?.ground);
  const owner = searchParams?.owner === "1" || searchParams?.owner === "open";
  const look =
    searchParams?.look === "light" || searchParams?.look === "dark"
      ? searchParams.look
      : undefined;
  const grounds: Array<{ value: string; g: PageGround }> = [
    ...Object.keys(GROUND_GRADIENTS).map((id) => ({
      value: id,
      g: { kind: "gradient", id } as PageGround,
    })),
    ...Object.keys(GROUND_COLOURS).map((id) => ({
      value: `colour:${id}`,
      g: { kind: "colour", id } as PageGround,
    })),
  ];
  return (
    <Frame ground={forced} look={look}>
      <main className="flex flex-1 flex-col pb-10 pt-2">
        <div className="mx-auto w-full max-w-[880px]">
          <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--sub)]">
            Pages v1 · review
          </p>
          <h1 className="mt-2 text-[30px] font-extrabold leading-[34px] tracking-[-0.6px]">
            Every block, every variant, every mood.
          </h1>
          <nav className="mt-4 flex flex-wrap gap-2">
            {GALLERY_PAGES.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="inline-flex h-[30px] items-center rounded-[15px] border border-[var(--chip-line)] bg-[var(--chip)] px-3 text-[13px] font-extrabold"
              >
                {g.id}
              </a>
            ))}
          </nav>
          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label="Grounds a maker can pick"
          >
            {grounds.map(({ value, g }) => (
              <li key={value}>
                <a
                  href={`?ground=${value}`}
                  title={value}
                  className="flex flex-col items-center gap-1 text-[11px] font-bold text-[color:var(--sub)]"
                >
                  <span
                    className="h-12 w-9 rounded-[10px] border border-[var(--chip-line)]"
                    style={{ background: groundCss(g) }}
                  />
                  {g.id}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {GALLERY_PAGES.map((g) => (
          <div key={g.id} className="mt-16 sm:mt-24">
            <p className="mx-auto mb-4 w-full max-w-[880px] border-b border-dashed border-[var(--chip-line)] pb-2 font-mono text-[12px] text-[color:var(--dim)]">
              {g.note}
            </p>
            <PageDoc
              anchor={g.id}
              page={
                forced
                  ? { ...g.page, theme: { ...g.page.theme, ground: forced } }
                  : g.page
              }
              meta={<PageFoot.AsOf at={g.page.asOf} />}
              foot={g.id === "empty" ? <PageFoot /> : null}
            />
          </div>
        ))}
      </main>
      {owner ? (
        <OwnerGround
          preview
          startOpen={searchParams?.owner === "open"}
          handle="gallery"
          name="gallery"
          ground={forced}
          labels={{
            title: t("publicPages.page.background"),
            hint: t("publicPages.page.backgroundHint"),
            failed: t("publicPages.page.backgroundFailed"),
            gradients: t("publicPages.page.backgroundGradients"),
            colours: t("publicPages.page.backgroundColours"),
            done: t("publicPages.page.backgroundDone"),
          }}
        />
      ) : null}
    </Frame>
  );
}
