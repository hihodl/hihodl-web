import type { ListOptionView, PageView } from "./types";

/**
 * HOLD's Amazon Associates tag on the Amazon links of a public list page
 * (Alex, 22-Dec-2026). Server only: the tags are read from
 * AMAZON_ASSOCIATE_TAGS, one per store, e.g. "com=hold-20,es=hold-21". A store
 * with no tag keeps its plain link, and with none set nothing changes.
 *
 * What Amazon's policies ask, read 22-Dec-2026:
 *  - only this public web page: an app they have not approved earns nothing,
 *    so the app and HiChat's own orders keep the plain link;
 *  - a price or a photo beside a tagged link may only come from their API
 *    (10 sales in 30 days first), so ours are taken off;
 *  - the reader is told (`disclosure`, and "paid link" by the link itself);
 *  - the link is theirs, in full, never shortened or redirected, and one tag
 *    per store: nothing in it names a person or a page.
 */
const STORES = ["com", "co.uk", "ca", "de", "fr", "es", "it", "nl", "com.be", "pl", "se", "com.br", "com.mx", "com.au", "in", "co.jp", "sg", "ae", "sa", "eg", "com.tr", "co.za", "ie"];

export function tagsFrom(raw: string | undefined): Map<string, string> {
  const out = new Map<string, string>();
  for (const pair of (raw ?? "").split(",")) {
    const [store, tag] = pair.split("=").map((s) => s.trim());
    if (STORES.includes(store) && /^[a-z0-9][a-z0-9-]{1,60}-\d{2}$/i.test(tag ?? "")) out.set(store, tag);
  }
  return out;
}

/** The product's own Amazon page with our tag, or null when it is not one or that store has no tag. */
export function taggedUrl(url: string | null, tags: Map<string, string>): string | null {
  if (!url || !tags.size) return null;
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  const store = /^(?:www\.|smile\.|m\.)?amazon\.([a-z.]+)$/.exec(u.hostname)?.[1];
  const tag = store ? tags.get(store) : undefined;
  const asin = /\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(?:[/?]|$)/i.exec(u.pathname)?.[1];
  // Built again from the product alone, so nobody else's tag is carried along.
  return u.protocol === "https:" && tag && asin ? `https://www.amazon.${store}/dp/${asin.toUpperCase()}?tag=${encodeURIComponent(tag)}` : null;
}

/** Amazon's own required sentence, word for word, in the languages it was checked in. */
const SENTENCE: Record<string, string> = {
  en: "As an Amazon Associate I earn from qualifying purchases.",
  es: "En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.",
};
const PAID: Record<string, string> = { en: "paid link", es: "enlace de pago", pt: "link pago", fr: "lien rémunéré", de: "bezahlter Link", it: "link a pagamento" };

/** Something to do sold by Tiqets or Civitatis, opened with our partner number: the reader is told it pays us. */
function partnerLink(o: ListOptionView): boolean {
  if (!o.url) return false;
  try {
    const u = new URL(o.url);
    if (u.protocol !== "https:") return false;
    if (/^(www\.)?civitatis\.com$/.test(u.hostname)) return !!u.searchParams.get("aid");
    return !!o.experienceId && /(^|\.)tiqets\.com$/.test(u.hostname) && !!u.searchParams.get("partner");
  } catch {
    return false;
  }
}

export function withAffiliateLinks(page: PageView, tags: Map<string, string> = tagsFrom(process.env.AMAZON_ASSOCIATE_TAGS)): PageView {
  if (page.kind !== "list") return page;
  const lang = (page.locale ?? "").toLowerCase().split(/[-_]/)[0];
  const paidLabel = PAID[lang] ?? PAID.en;
  const option = (o: ListOptionView): ListOptionView => {
    const url = taggedUrl(o.url, tags);
    if (url) return { ...o, url, price: null, imageUrl: null, paidLabel };
    return partnerLink(o) ? { ...o, paidLabel } : o;
  };
  return {
    ...page,
    sections: page.sections.map((s) => ({
      ...s,
      blocks: s.blocks.map((b) => {
        if (b?.type !== "list" || !Array.isArray(b.items)) return b;
        const items = b.items.map((i) => (Array.isArray(i?.options) ? { ...i, options: i.options.map(option) } : i));
        // Amazon's sentence only where there is an Amazon link of ours.
        const paid = items.some((i) => i?.options?.some((o) => taggedUrl(o.url, tags)));
        return { ...b, items, ...(paid ? { disclosure: SENTENCE[lang] ?? SENTENCE.en } : {}) };
      }),
    })),
  };
}
