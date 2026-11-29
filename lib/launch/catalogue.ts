/**
 * The launch catalogue: two products per category, chosen in
 * docs/launch/catalogue.md. Everything that depends on the supplier is marked
 * "[confirm …]" and blocks publishing until it is checked (see publishBlockers).
 *
 * Prices are final prices in cents (small business, § 19 UStG — no VAT).
 * Fibre names are given in German, as the EU textile regulation requires.
 */
import { SILK_SLEEP_SET } from "./silk-sleep-set";

export type LaunchVariant = { sku: string; size?: string; color?: string; colorHex?: string };
export type LaunchProduct = {
  slug: string;
  name: string;
  categorySlug: "women" | "kids" | "accessories" | "home-living";
  collectionSlugs: readonly string[];
  price: number;
  badge: string | null;
  description: string;
  details: string;
  careInfo: string;
  safetyInfo: string | null;
  variants: readonly LaunchVariant[];
};

const sized = (prefix: string, sizes: string[], colors: { color: string; colorHex: string }[]): LaunchVariant[] =>
  colors.flatMap((c) => sizes.map((size) => ({ sku: `${prefix}-${c.color.replace(/\s+/g, "").toUpperCase()}-${size}`, size, ...c })));

const coloured = (prefix: string, colors: { color: string; colorHex: string }[]): LaunchVariant[] =>
  colors.map((c) => ({ sku: `${prefix}-${c.color.replace(/\s+/g, "").toUpperCase()}`, ...c }));

export const LAUNCH_CATALOGUE: readonly LaunchProduct[] = [
  // ─────────────── Women ───────────────
  {
    slug: "cashmere-blend-rib-scarf",
    name: "Cashmere-Blend Rib Scarf",
    categorySlug: "women",
    collectionSlugs: ["the-everyday-edit"],
    price: 5900,
    badge: "Gift idea",
    description:
      "A generous, softly ribbed scarf in a warm cashmere blend. Long enough to wrap twice, light enough to wear every day — the kind of piece that quietly finishes every winter coat.",
    details: [
      "Material: [confirm exact composition with supplier label, e.g. 70 % Wolle, 30 % Kaschmir — the word 'cashmere' may only be used with the real percentage]",
      "Size: approx. 190 × 35 cm [confirm]",
      "Knit: rib, with finished edges",
    ].join("\n"),
    careInfo: "Hand wash cold with wool detergent or dry clean. Dry flat. Do not tumble dry.",
    safetyInfo: null,
    variants: coloured("RIBSCARF", [
      { color: "Oat", colorHex: "#d9cbb5" },
      { color: "Camel", colorHex: "#b08a5b" },
      { color: "Charcoal", colorHex: "#3a3633" },
    ]),
  },
  {
    slug: "rib-knit-lounge-set",
    name: "Rib-Knit Lounge Set",
    categorySlug: "women",
    collectionSlugs: ["the-everyday-edit", "calm-at-home"],
    price: 8900,
    badge: "New",
    description:
      "A relaxed knit top and wide-leg trouser in a soft, fine rib. Made for slow weekends and long evenings in — and polished enough to wear out for coffee.",
    details: [
      "Material: [confirm exact fibre composition with supplier label, in German, e.g. 'xx % Viskose, xx % Polyamid']",
      "Fit: relaxed top, wide-leg trouser with elasticated waist",
      "Set: top and trouser",
    ].join("\n"),
    careInfo: "Machine wash at 30 °C on a wool/delicate cycle, inside out. Dry flat.",
    safetyInfo: null,
    variants: sized("LOUNGESET", ["S", "M", "L", "XL"], [
      { color: "Oat", colorHex: "#d9cbb5" },
      { color: "Mocha", colorHex: "#6f5546" },
    ]),
  },

  // ─────────────── Kids ───────────────
  {
    slug: "organic-muslin-blanket-set",
    name: "Organic Muslin Blanket Set",
    categorySlug: "kids",
    collectionSlugs: ["calm-at-home"],
    price: 3400,
    badge: "Gift idea",
    description:
      "Three airy, breathable muslin blankets in soft, natural tones — for wrapping, feeding, tummy time and the pram. They get softer with every wash, and make a lovely gift for new parents.",
    details: [
      "Material: 100 % Baumwolle (kbA) [confirm — state GOTS only with the supplier's certificate]",
      "Size: 3 × approx. 120 × 120 cm [confirm]",
      "In the box: 3 blankets, gift band",
    ].join("\n"),
    careInfo: "Machine wash at 40 °C. Wash before first use. Tumble dry low.",
    safetyInfo:
      "For babies under 12 months, do not use as loose bedding in the cot — follow safe-sleep advice (sleeping bag, firm mattress, nothing loose in the cot). Use only under adult supervision.",
    variants: coloured("MUSLINSET", [
      { color: "Oat", colorHex: "#e3d6c2" },
      { color: "Sage", colorHex: "#a9b5a0" },
    ]),
  },
  {
    slug: "organic-rib-pyjama-set",
    name: "Organic Rib Pyjama Set",
    categorySlug: "kids",
    collectionSlugs: ["the-everyday-edit"],
    price: 3200,
    badge: null,
    description:
      "A snug, close-fitting pyjama set in stretchy organic rib cotton. No buttons, no cords — just soft, easy layers that move with them from bedtime stories to Sunday mornings.",
    details: [
      "Material: [confirm with supplier label, e.g. 95 % Baumwolle (kbA), 5 % Elasthan]",
      "Fit: close-fitting (recommended for nightwear)",
      "No drawstrings or cords",
    ].join("\n"),
    careInfo: "Machine wash at 40 °C inside out. Tumble dry low.",
    safetyInfo: "Keep away from fire and heat sources. Close-fitting nightwear is recommended for children.",
    variants: sized("KIDSPJ", ["92", "98", "104", "110", "116", "122"], [
      { color: "Oat", colorHex: "#e3d6c2" },
      { color: "Sage", colorHex: "#a9b5a0" },
    ]),
  },

  // ─────────────── Accessories ───────────────
  {
    ...SILK_SLEEP_SET,
  },
  {
    slug: "mini-crossbody-bag",
    name: "Mini Crossbody Bag",
    categorySlug: "accessories",
    collectionSlugs: ["the-everyday-edit"],
    price: 4900,
    badge: "New",
    description:
      "A neat, structured crossbody with room for the essentials — phone, cards, keys, lipstick. Wear it across the body with the adjustable strap, or shorten it to carry on the shoulder.",
    details: [
      "Material: [confirm — e.g. 'Obermaterial: Polyurethan (PU)'. Do not call it leather ('Leder') unless it is real leather]",
      "Size: approx. 20 × 13 × 6 cm [confirm]",
      "Strap: adjustable, detachable",
      "Closure: [confirm — zip or magnetic clasp]",
    ].join("\n"),
    careInfo: "Wipe clean with a soft, damp cloth. Store stuffed, away from direct sunlight.",
    safetyInfo: null,
    variants: coloured("MINIXBODY", [
      { color: "Espresso", colorHex: "#4a3529" },
      { color: "Cream", colorHex: "#efe6d6" },
      { color: "Black", colorHex: "#1f1d1b" },
    ]),
  },

  // ─────────────── Home & Living ───────────────
  {
    // Replaced the linen napkins: almost nobody searches for them, while
    // "Kuscheldecke" is a top winter search in Germany (Google Trends DE: ~8× the
    // napkins, doubling in Nov/Dec). See docs/launch/catalogue.md.
    slug: "cosy-knit-throw",
    name: "Cosy Knit Throw – Kuscheldecke",
    categorySlug: "home-living",
    collectionSlugs: ["calm-at-home"],
    price: 4900,
    badge: "Gift idea",
    description:
      "Eine weiche Kuscheldecke für lange Winterabende. A soft, generously sized throw with a gentle knitted texture — for the sofa, the reading chair or the end of the bed. Warm without weight, and the easiest gift to give.",
    details: [
      "Material: [confirm exact fibre composition with supplier label, in German, e.g. '100 % Baumwolle' or '100 % Polyester']",
      "Size: approx. 130 × 170 cm [confirm]",
      "Texture: soft knit with finished edges",
    ].join("\n"),
    careInfo: "Machine wash at 30 °C on a gentle cycle. Dry flat or tumble dry low [confirm with supplier care label].",
    safetyInfo: "Keep away from open flames and heat sources. Not for use as bedding for babies under 12 months.",
    variants: coloured("COSYTHROW", [
      { color: "Oat", colorHex: "#d9cbb5" },
      { color: "Sage", colorHex: "#a9b5a0" },
      { color: "Mocha", colorHex: "#6f5546" },
    ]),
  },
  {
    slug: "waffle-hand-towels",
    name: "Waffle Hand Towels, Set of 2",
    categorySlug: "home-living",
    collectionSlugs: ["calm-at-home"],
    price: 3900,
    badge: null,
    description:
      "Light, quick-drying waffle-weave hand towels with a crisp, honeycomb texture that softens beautifully over time. Hang them in the bathroom or kitchen for an instantly calmer, spa-like feel.",
    details: [
      "Material: [confirm with supplier label, e.g. 'xx % Leinen, xx % Baumwolle']",
      "Size: 2 × approx. 50 × 70 cm [confirm]",
      "Weave: waffle, with hanging loop",
    ].join("\n"),
    careInfo: "Machine wash at 60 °C. Tumble dry low. Do not use fabric softener.",
    safetyInfo: null,
    variants: coloured("WAFFLETWL2", [
      { color: "Natural", colorHex: "#d8ccb8" },
      { color: "White", colorHex: "#f6f3ee" },
    ]),
  },
];
