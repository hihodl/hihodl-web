import type { PageGround } from "./grounds";
import { MONEY_CATEGORY_COLORS as C, type Block, type PageMood, type PageSection, type PageView } from "./types";

/**
 * Sample pages for /pages/gallery only: every block in every variant, in each
 * mood, with numbers shaped like the backend's (en-US money, Intl's spaces).
 * Never shown on a real link.
 */

const where = [
  { label: "Eating out", value: "$812.40", share: 0.2854, color: C.eating_out },
  { label: "Travel", value: "$640.00", share: 0.2249, color: C.travel },
  { label: "Shopping", value: "$498.75", share: 0.1752, color: C.shopping },
  { label: "Transport", value: "$312.20", share: 0.1097, color: C.transport },
  { label: "Bills", value: "$286.00", share: 0.1005, color: C.bills },
  { label: "Groceries", value: "$180.45", share: 0.0634, color: C.groceries },
  { label: "Other", value: "$116.50", share: 0.0409, color: C.other },
];
const top5 = where.slice(0, 5);

const changed = [
  { label: "Travel", now: "$640.00", before: "$1,120.00", nowShare: 0.5714, beforeShare: 1, change: "−43%", trend: "down" as const },
  { label: "Eating out", now: "$812.40", before: "$690.10", nowShare: 0.7254, beforeShare: 0.6162, change: "+18%", trend: "up" as const },
  { label: "Shopping", now: "$498.75", before: "$402.00", nowShare: 0.4453, beforeShare: 0.3589, change: "+24%", trend: "up" as const },
  { label: "Transport", now: "$312.20", before: "$355.80", nowShare: 0.2788, beforeShare: 0.3177, change: "−12%", trend: "down" as const },
  { label: "Bills", now: "$286.00", before: "$286.00", nowShare: 0.2554, beforeShare: 0.2554, change: "0%", trend: "flat" as const },
];

const sections = (): PageSection[] => [
  {
    id: "numbers",
    label: "SPENDING · NOVEMBER",
    heading: "The numbers.",
    blocks: [
      { type: "hero", label: "Spent", value: "$2,846.30", sub: "October: $3,103.90", trend: "down" },
      {
        type: "stats",
        variant: "row",
        items: [
          { label: "Money in", value: "$4,200.00" },
          { label: "Net", value: "+$1,353.70" },
          { label: "vs October", value: "−8.3%", trend: "down" },
        ],
      },
    ],
  },
  {
    id: "tiles",
    label: "STATS · TILES",
    heading: "The same numbers, as tiles.",
    blocks: [
      {
        type: "stats",
        variant: "tiles",
        items: [
          { label: "Spent", value: "$2,846.30", trend: "down" },
          { label: "Money in", value: "$4,200.00" },
          { label: "Net", value: "+$1,353.70" },
          { label: "vs October", value: "−8.3%", sub: "October: $3,103.90", trend: "down" },
        ],
      },
      {
        type: "stats",
        variant: "tiles",
        items: [
          { label: "Spent", value: "$2,846.30", trend: "down" },
          { label: "Money in", value: "$4,200.00" },
          { label: "Net", value: "+$1,353.70" },
        ],
      },
    ],
  },
  { id: "where", label: "BY CATEGORY · DONUT", heading: "Where it went.", blocks: [{ type: "parts", variant: "donut", items: top5 }] },
  { id: "bars", label: "BY CATEGORY · BARS", heading: "Eating out led the month.", blocks: [{ type: "parts", variant: "bars", items: where }] },
  { id: "stack", label: "BY CATEGORY · STACK", heading: "All of it, in one line.", blocks: [{ type: "parts", variant: "stack", items: where }] },
  { id: "changed", label: "AGAINST OCTOBER · PAIRED BARS", heading: "What changed.", blocks: [{ type: "compare", variant: "paired_bars", items: changed }] },
  { id: "list", label: "AGAINST OCTOBER · LIST", heading: "Travel fell, eating out rose.", blocks: [{ type: "compare", variant: "list", items: changed }] },
  {
    id: "text",
    label: "TEXT",
    heading: "A line of its own.",
    blocks: [
      { type: "text", body: "Less on travel than in October, a little more on eating out. Money in covered the month with room to spare." },
      // Forward compatible: a block this web does not know is skipped.
      { type: "map", variant: "pins" } as unknown as Block,
      { type: "parts", variant: "treemap", items: top5 } as unknown as Block,
    ],
  },
];

const page = (id: string, mood: PageMood, ground: PageGround, accent: string, title: string): PageView => ({
  id,
  kind: "money",
  title,
  subtitle: "1 Nov – 30 Nov 2026",
  asOf: "2026-12-01T09:12:00.000Z",
  locale: "en",
  theme: { mood, accent, ground },
  sections: sections(),
});

const ex = (path: string) => `https://example.com/${path}`;
const opt = (id: string, name: string, store: string, price: string, chosen = false) => ({ id, name, url: ex(id), store, price, imageUrl: null, chosen, kind: "product" as const });
const CHEESECAKE = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Souffl%C3%A9-style_cheesecake_001.jpg/250px-Souffl%C3%A9-style_cheesecake_001.jpg";
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
/** A place found for an item: what a real one carries once the server has read its site and OSM. */
const place = (id: string, name: string, extra: { category: string; area: string; price?: string; description?: string; hours?: string; openNow?: boolean; imageUrl?: string; chosen?: boolean }) => ({
  id,
  name,
  url: ex(id),
  store: null,
  price: extra.price ?? null,
  imageUrl: extra.imageUrl ?? null,
  chosen: extra.chosen ?? false,
  kind: "place" as const,
  category: extra.category,
  area: extra.area,
  description: extra.description ?? null,
  hours: extra.hours ?? null,
  openNow: extra.openNow ?? null,
  mapUrl: map(`${name} ${extra.area}`),
  mapLabel: "Mapa",
});

/** Anything bought day to day: an online supermarket, a wholesaler, a product's own page. */
const shop = (id: string, name: string, extra: { kind: "place" | "product" | "link"; category: string; area?: string; store?: string; price?: string; description?: string; hours?: string; openNow?: boolean }) => ({
  id,
  name,
  url: ex(id),
  store: extra.store ?? null,
  price: extra.price ?? null,
  imageUrl: null,
  chosen: false,
  kind: extra.kind,
  category: extra.category,
  area: extra.area ?? null,
  description: extra.description ?? null,
  hours: extra.hours ?? null,
  openNow: extra.openNow ?? null,
  mapUrl: extra.area ? map(`${name} ${extra.area}`) : null,
  mapLabel: "Mapa",
});

/** A list page (Alex's example): a wedding's preparations, each thing with the options found for it. */
const WEDDING: PageView = {
  id: "list",
  kind: "list",
  title: "Boda de Ana y Leo",
  subtitle: "Lo que falta para el 12 de junio",
  asOf: "2026-12-22T10:00:00.000Z",
  locale: "es-ES",
  theme: { mood: "calm", accent: "#FFFFFF", ground: { kind: "gradient", id: "lake" } },
  sections: [
    {
      id: "banquete",
      label: "1 DE 3 ELEGIDOS",
      heading: "Banquete",
      blocks: [
        {
          type: "list",
          variant: "collapsible",
          sectionId: "banquete",
          title: "Banquete",
          progress: "1 de 3 elegidos",
          openLabel: "Abrir",
          items: [
            {
              id: "pastel",
              title: "Pastel",
              note: "Tres pisos, sin gluten para 6 personas",
              budget: "450 €",
              status: "needed",
              statusLabel: "Falta",
              options: [
                place("o1", "Pastelaria do Bairro", { category: "Pastelería", area: "Alfama, Lisboa", price: "desde 420 €", description: "Tartas por encargo con fruta de temporada. Sin gluten bajo pedido.", hours: "Abierto · cierra a las 20:00", openNow: true }),
                place("o2", "Doce Lume", { category: "Pastelería", area: "Príncipe Real, Lisboa", price: "desde 480 €", description: "Wedding cakes de varios pisos y mesa dulce.", hours: "Cerrado · abre mañana a las 9:00", openNow: false }),
                place("o3", "Forno Azul", { category: "Obrador", area: "Campo de Ourique, Lisboa", price: "desde 390 €", description: "Tarta de queso al horno, la gigante para 60.", hours: "Abierto · cierra a las 19:30", openNow: true, imageUrl: CHEESECAKE }),
              ],
            },
            {
              id: "catering",
              title: "Catering",
              note: null,
              budget: "6.000 €",
              status: "chosen",
              statusLabel: "Elegido",
              options: [
                place("o4", "Mesa Atlântica", { category: "Catering", area: "Cascais", price: "85 € / persona", description: "Menú Atlántico: pescado del día y vino verde.", chosen: true }),
                place("o5", "Quinta Verde", { category: "Catering", area: "Sintra", price: "92 € / persona", description: "Menú mediterráneo en finca, con montaje incluido." }),
              ],
            },
            {
              id: "dormir",
              title: "Dormir y hacer algo",
              note: "Para los que vienen de fuera",
              budget: null,
              status: "needed",
              statusLabel: "Falta",
              options: [
                { ...place("h1", "Hotel de ejemplo Baixa", { category: "Hotel", area: "Rua Augusta, Lisboa", price: "desde 98 €", description: "A 5 minutos andando del banquete.", imageUrl: "https://static.cupid.travel/hotels/119467751.jpg" }), url: null, hotelId: "sample1" },
                { ...place("h2", "Pensión de ejemplo Alfama", { category: "Hotel", area: "Alfama, Lisboa", price: "desde 71 €", description: "La tranquila, a 15 minutos.", imageUrl: "https://static.cupid.travel/hotels/20431964.jpg" }), url: null, hotelId: "sample2" },
                { ...place("a1", "Paseo de ejemplo en barco", { category: "Actividad", area: "Lisboa", price: "desde 25 €", description: "Dos horas por el Tajo al atardecer." }), experienceId: "sample3", paidLabel: "enlace de pago" },
              ],
            },
            { id: "vino", title: "Vino para 80", note: "Tinto y verde", budget: "900 €", status: "needed", statusLabel: "Falta", options: [
              shop("v1", "Garrafa Garrafeira", { category: "Vinoteca", area: "Chiado, Lisboa", kind: "place", price: "desde 9 € / botella", description: "Te montan la selección de tinto y verde para el menú.", hours: "Abierto · cierra a las 20:00", openNow: true }),
              shop("v2", "Vinhos por Caixa", { category: "Mayorista de vinos", store: "vinhosporcaixa.example", kind: "link", price: "desde 5,40 € / botella", description: "Cajas de 6 y 12, precio de mayorista a partir de 60 botellas." }),
              shop("v3", "Vinho Verde, caja de 6", { category: "Supermercado online", store: "superonline.example", kind: "product", price: "23,90 €", description: "Entrega a domicilio al día siguiente." }),
            ] },
          ],
        },
      ],
    },
    {
      id: "casa",
      label: "1 DE 2 HECHOS",
      heading: "Para la casa",
      blocks: [
        {
          type: "list",
          variant: "collapsible",
          sectionId: "casa",
          title: "Para la casa",
          progress: "1 de 2 hechos",
          openLabel: "Abrir",
          items: [
            { id: "alfombra", title: "Alfombra del salón", note: null, budget: "300 €", status: "done", statusLabel: "Hecho", options: [opt("o6", "Alfombra 2000", "Casa Home", "279 €", true)] },
            {
              id: "lampara",
              title: "Lámpara de pie",
              note: "Latón, luz cálida",
              budget: null,
              status: "needed",
              statusLabel: "Falta",
              options: [opt("o7", "Lámpara Arco Brass", "Casa Lume", "149 €"), opt("o8", "Floor Lamp Tripod", "Nordic Studio", "129 €")],
            },
          ],
        },
      ],
    },
  ],
};

/** An invitation: a list page made only of the maker's own sections. */
const PARTY: PageView = {
  id: "own",
  kind: "list",
  title: "Los 40 de Marta",
  subtitle: "Trae ganas de bailar",
  asOf: "2026-12-22T10:00:00.000Z",
  locale: "es-ES",
  theme: { mood: "bold", accent: "#5B8CFF", ground: { kind: "gradient", id: "dusk" } },
  sections: [
    { id: "own-1", label: "", heading: "Ya queda menos", blocks: [{ type: "countdown", label: "La fiesta", date: "2027-01-16", days: 25, words: "dentro de 25 días", dateText: "sábado, 16 de enero de 2027" }] },
    { id: "own-2", label: "", heading: "El plan", blocks: [{ type: "timeline", items: [{ when: "19:00", title: "Bienvenida", note: "Vino y algo de picar" }, { when: "21:00", title: "Cena", note: null }, { when: "23:30", title: "Baile", note: "Hasta que el cuerpo aguante" }] }] },
    { id: "own-3", label: "", heading: "Dónde", blocks: [{ type: "place", name: "Casa do Alentejo", area: "Baixa, Lisboa", mapUrl: "https://www.google.com/maps/search/?api=1&query=Casa%20do%20Alentejo%2C%20Lisboa", mapLabel: "Mapa" }] },
    { id: "own-4", label: "", heading: "Dormir cerca", blocks: [{ type: "stays", nightsText: "16–18 ene · 2 noches · 2 personas", items: [{ hotelId: "sample1", price: "196 €", priceNote: "Precio del 22 dic", name: "Hotel de ejemplo Baixa", photoUrl: "https://static.cupid.travel/hotels/119467751.jpg", area: "Rua Augusta, Lisboa", stars: 4, rating: "8,7", note: "A 5 minutos andando de la fiesta", mapUrl: "https://www.google.com/maps/search/?api=1&query=Rua%20Augusta%2C%20Lisboa", mapLabel: "Mapa" }, { hotelId: "sample2", price: null, priceNote: "Sin precio para estas noches", name: "Pensión de ejemplo Alfama", photoUrl: "https://static.cupid.travel/hotels/20431964.jpg", area: "Alfama, Lisboa", stars: 3, rating: "9,1", note: "La tranquila, a 15 minutos", mapUrl: "https://www.google.com/maps/search/?api=1&query=Alfama%2C%20Lisboa", mapLabel: "Mapa" }] }] },
    { id: "own-7", label: "", heading: "Cómo llegar", blocks: [{ type: "flights", datesText: "16–18 ene · ida y vuelta · por persona", items: [{ origin: "MAD", destination: "LIS", from: "Madrid", to: "Lisboa", note: null, price: "desde 85 €", priceNote: "Precio del 22 dic", details: "Aerolínea de ejemplo · directo · 1 h 20 min" }, { origin: "LON", destination: "LIS", from: "Londres", to: "Lisboa", note: "Para la familia de Tom", price: null, priceNote: "Sin precio para estas fechas" }] }] },
    { id: "own-8", label: "", heading: "El año pasado", blocks: [{ type: "photo", url: "https://static.cupid.travel/hotels/119467751.jpg", width: 1200, height: 800, caption: "La terraza, antes de que llegara todo el mundo" }] },
    { id: "own-9", label: "", heading: "El regalo", blocks: [{ type: "pay", url: "https://hihodl.xyz/pay/ejemplo", title: "Un viaje para Marta", note: "Entre todos, lo que quieras", amount: null, label: "Pagar" }] },
    { id: "own-6", label: "", heading: "Qué llevar", blocks: [{ type: "table", columns: ["Qué", "Quién", "Cuándo"], rows: [["Hielo", "Pablo", "Antes de las 18:00"], ["Altavoz", "Inés", "Por la tarde"]] }] },
    { id: "own-5", label: "", heading: "Preguntas", blocks: [{ type: "qa", items: [{ q: "¿Puedo llevar a alguien?", a: "Sí, avísanos antes del 10 de enero." }, { q: "¿Hay que vestirse de algo?", a: "De ti, pero con brillo." }] }, { type: "button", label: "Fotos del año pasado", url: "https://example.com/fotos" }] },
  ],
};

/** A shared conversation. */
const CHAT: PageView = {
  id: "chat",
  kind: "list",
  title: "Compara tres hoteles en Lisboa para dos personas, del…",
  subtitle: null,
  asOf: "2026-12-29T11:05:00.000Z",
  locale: "es-ES",
  theme: { mood: "calm", accent: "#5B8CFF", ground: { kind: "gradient", id: "lake" } },
  sections: [
    {
      id: "own-1",
      label: "",
      heading: "",
      blocks: [
        {
          type: "chat",
          name: "Yuna",
          messages: [
            { me: true, text: "Compara tres hoteles en Lisboa para dos personas, del viernes 15 al domingo 17 de enero. Dime cuál elegirías tú." },
            { me: false, text: "Estos son los tres que mejor encajan:" },
            { me: false, text: "• Hotel de ejemplo Baixa · ★ 8,7 · Desayuno incluido · 196 €\n• Pensión de ejemplo Alfama · ★ 9,1 · Solo habitación · 148 €\n• Hotel de ejemplo Chiado · ★ 8,9 · Desayuno incluido · 231 €" },
            { me: false, text: "Yo elegiría la pensión de Alfama: tiene la mejor nota y es la más barata." },
            { me: true, text: "¿Está lejos del centro?" },
            { me: false, text: "A unos 15 minutos andando." },
          ],
        },
      ],
    },
  ],
};

/** Each sample on a different ground; ?ground=<id> in the gallery puts all of them on one. */
export const GALLERY_PAGES: Array<{ id: string; note: string; page: PageView }> = [
  { id: "calm", note: "calm · Lake (HiChat's ground, the default)", page: page("calm", "calm", { kind: "gradient", id: "lake" }, C.eating_out, "My money · November") },
  { id: "bold", note: "bold · Night", page: page("bold", "bold", { kind: "gradient", id: "night" }, C.travel, "My money · November") },
  { id: "editorial", note: "editorial · Dusk", page: page("editorial", "editorial", { kind: "gradient", id: "dusk" }, C.bills, "November, in money") },
  {
    id: "empty",
    note: "empty period · calm · colour Violet",
    page: {
      ...page("empty", "calm", { kind: "colour", id: "violet" }, "#5B8CFF", "My money · December"),
      subtitle: "1 Dec – 31 Dec 2026",
      sections: [{ id: "numbers", label: "SPENDING · DECEMBER", heading: "The numbers.", blocks: [{ type: "text", body: "Nothing spent in this period." }] }],
    },
  },
  { id: "list", note: "list · calm · Lake · a wedding to prepare (links are example.com)", page: WEDDING },
  { id: "own", note: "a page of the maker's own sections · bold · Dusk", page: PARTY },
  { id: "chat", note: "a shared conversation · Lake", page: CHAT },
];
