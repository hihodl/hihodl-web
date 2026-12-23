import type { Metadata } from "next";
import { notFound } from "next/navigation";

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
  type PageGround,
} from "@/lib/pages/grounds";

/**
 * /pages/gallery: every block of a shared page in every variant and every mood,
 * with sample money, in the HOLD / Light / Dark looks (the switch top right),
 * to judge the look before a real page exists. Every ground a maker can pick
 * is shown; `?ground=<id>` puts the whole gallery on one (e.g. ?ground=pine,
 * ?ground=colour:rose). `?look=light|dark` opens it in that look; `?only=<id>` shows one sample; `?open=1` unfolds every list item; `?owner=open` opens (and `?owner=0` hides) the maker's Background picker (saves nothing)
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

export default async function PagesGallery(
  props: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
  }
) {
  const searchParams = await props.searchParams;
  // A review page with sample numbers: never on the live site, where it could
  // pass for somebody's real money. Local and preview deploys only.
  if (process.env.VERCEL_ENV === "production") notFound();
  await applyRequestLocale();
  const forced = readParam(searchParams?.ground);
  // The gallery plays the maker: the H carries the arrow that opens Background (`?owner=0` reads it as anybody else).
  const owner = searchParams?.owner !== "0";
  const look =
    searchParams?.look === "light" || searchParams?.look === "dark"
      ? searchParams.look
      : undefined;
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
        </div>
        {GALLERY_PAGES.filter((g) => !searchParams?.only || g.id === searchParams.only).map((g) => (
          <div key={g.id} className="mt-16 sm:mt-24">
            <p className="mx-auto mb-4 w-full max-w-[880px] border-b border-dashed border-[var(--chip-line)] pb-2 font-mono text-[12px] text-[color:var(--dim)]">
              {g.note}
            </p>
            <PageDoc
              anchor={g.id}
              path="/@sample/page"
              page={
                forced
                  ? { ...g.page, theme: { ...g.page.theme, ground: forced } }
                  : g.page
              }
              meta={g.page.kind === "money" ? <PageFoot.AsOf at={g.page.asOf} /> : null}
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
      {searchParams?.open === "1" ? (
        // Review only: unfolds every list item so a screenshot shows the options.
        <script dangerouslySetInnerHTML={{ __html: "document.querySelectorAll('.pg details').forEach(function(d){d.open=true})" }} />
      ) : null}
    </Frame>
  );
}
