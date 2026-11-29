/**
 * Listing for the Mulberry Silk Sleep Set — see docs/launch/silk-sleep-set.md
 * for why this product, the margin maths and the launch checklist.
 *
 * Anything that depends on the supplier is marked "[confirm …]". Those markers
 * block publishing, so an unverified claim (silk weight, certification) can
 * never reach a customer by accident.
 */

export const CONFIRM_MARKER = "[confirm";

export const SILK_SLEEP_SET = {
  slug: "mulberry-silk-sleep-set",
  // Germans search "Schlafmaske" (Google Trends DE), not "Seidenschlafmaske" — lead with it.
  name: "Silk Sleep Mask Gift Set – Schlafmaske aus Seide",
  categorySlug: "accessories",
  collectionSlugs: ["calm-at-home"],
  price: 3900, // €39.00 — Germany retail for mask + scrunchie sets is roughly €20–40
  badge: "Gift idea",
  description:
    "Schlafmaske aus Seide mit 2 Scrunchies – im Geschenkkarton. A contoured silk eye mask and two skinny scrunchies, packed in a gift box. Pure mulberry silk feels cool and smooth against skin and hair, blocks out light without pressing on your eyes, and is gentle on hair overnight. An easy, considered gift — or a small luxury for yourself.",
  details: [
    "Material: 100 % Seide (Maulbeerseide) — 100% mulberry silk; filling and elastic [confirm fibre composition of filling/elastic with supplier label]",
    "Silk weight: 22 momme [confirm with supplier]",
    "In the box: 1 eye mask, 2 skinny scrunchies, gift box",
    "Mask: adjustable elastic strap, one size",
    "Certification: [confirm — only state OEKO-TEX® if the supplier provides a valid certificate number, otherwise delete this line]",
  ].join("\n"),
  careInfo: "Hand wash cold with a gentle silk detergent. Do not wring or tumble dry; dry flat away from direct sunlight. Iron on low (silk setting) if needed.",
  safetyInfo: "Not suitable for children under 3 years — small parts (scrunchies) and strap. Remove the mask if it causes discomfort.",
  variants: [
    { sku: "SILKSET-CHAMPAGNE", color: "Champagne", colorHex: "#e8d8bf" },
    { sku: "SILKSET-PATINABLUE", color: "Patina Blue", colorHex: "#6f8f9a" },
  ],
} as const;

type Checkable = {
  manufacturer: string | null;
  description: string;
  details: string | null;
  careInfo: string | null;
  safetyInfo: string | null;
  images: { url: string }[];
  variants: { stock: number; isActive: boolean }[];
};

/** Everything that must be true before the listing may go live. Empty = ready. */
export function publishBlockers(p: Checkable): string[] {
  const out: string[] = [];
  if (!p.manufacturer?.trim()) out.push("Manufacturer name, postal address and email (GPSR) — Admin → Products → Product safety.");
  const text = [p.description, p.details, p.careInfo, p.safetyInfo].filter(Boolean).join("\n");
  const unconfirmed = text.split("\n").filter((l) => l.includes(CONFIRM_MARKER));
  for (const l of unconfirmed) out.push(`Confirm or remove: “${l.trim()}”`);
  const realImages = p.images.filter((i) => !i.url.includes("placeholder"));
  if (realImages.length === 0) out.push("Upload real product photos (and remove the placeholder).");
  if (!p.variants.some((v) => v.isActive && v.stock > 0)) out.push("Receive stock and enter quantities per colour.");
  return out;
}
