/**
 * Creates the "Mulberry Silk Sleep Set" listing — the first real (non-demo)
 * product. It is created as a DRAFT with zero stock, so nothing can be sold
 * until you have real stock, real photos and the supplier's GPSR details.
 *
 *   npm run product:silk-sleep-set                     # create / update the draft
 *   npm run product:silk-sleep-set -- --publish        # make it active (checks run first)
 *
 * Before publishing, fill in the manufacturer in Admin → Products (or set
 * SILK_MANUFACTURER / SILK_EU_RESPONSIBLE) and set stock for each colour.
 * Re-running is safe: an existing listing keeps the copy, price, stock and
 * images you edited in the admin (pass --reset-copy to restore the text and
 * price below; stock and images are never touched).
 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";
import { SILK_SLEEP_SET, publishBlockers } from "../lib/launch/silk-sleep-set";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL!, max: 1 }) });

async function main() {
  const publish = process.argv.includes("--publish");
  const resetCopy = process.argv.includes("--reset-copy");
  const p = SILK_SLEEP_SET;

  const [category, collections] = await Promise.all([
    db.category.findUnique({ where: { slug: p.categorySlug } }),
    db.collection.findMany({ where: { slug: { in: [...p.collectionSlugs] } }, select: { id: true } }),
  ]);
  if (!category) console.warn(`! Category "${p.categorySlug}" not found — product will be uncategorised.`);

  const existing = await db.product.findUnique({ where: { slug: p.slug }, include: { variants: true, images: true } });
  const manufacturer = process.env.SILK_MANUFACTURER?.trim() || existing?.manufacturer || null;
  const euResponsible = process.env.SILK_EU_RESPONSIBLE?.trim() || existing?.euResponsible || null;

  const copy = {
    name: p.name,
    description: p.description,
    details: p.details,
    careInfo: p.careInfo,
    safetyInfo: p.safetyInfo,
    price: p.price,
    compareAtPrice: null, // never invent a "was" price (PAngV § 11)
    vatRate: 19,
    badge: p.badge,
    categoryId: category?.id ?? null,
    manufacturer,
    euResponsible,
  };

  const product = existing
    ? resetCopy
      ? await db.product.update({ where: { id: existing.id }, data: { ...copy, collections: { set: collections } } })
      : manufacturer !== existing.manufacturer || euResponsible !== existing.euResponsible
        ? await db.product.update({ where: { id: existing.id }, data: { manufacturer, euResponsible } })
        : existing
    : await db.product.create({
        data: {
          ...copy,
          slug: p.slug,
          status: "DRAFT",
          isDemo: false,
          collections: { connect: collections },
          images: { create: [{ url: "/images/placeholder.svg", alt: `${p.name} — photo coming soon`, sortOrder: 0 }] },
          variants: { create: p.variants.map((v, i) => ({ ...v, stock: 0, sortOrder: i })) },
        },
      });
  // Add any colour that was added to the definition later (stock 0).
  if (existing) {
    const have = new Set(existing.variants.map((v) => v.sku));
    for (const [i, v] of p.variants.entries()) {
      if (!have.has(v.sku)) await db.productVariant.create({ data: { ...v, productId: product.id, stock: 0, sortOrder: i } });
    }
  }
  console.log(`✔ ${existing ? (resetCopy ? "Reset copy of" : "Found") : "Created"} "${p.name}" (${product.status}) → /admin/products/${product.id}`);

  if (!publish) {
    console.log("  Draft only. Run again with --publish once the checklist below is clear.");
  }

  const fresh = await db.product.findUniqueOrThrow({ where: { id: product.id }, include: { variants: true, images: true } });
  const blockers = publishBlockers(fresh);
  if (blockers.length) {
    console.log("\nBefore it can go live:");
    for (const b of blockers) console.log(`  ☐ ${b}`);
    if (publish) {
      console.error("\n✘ Not published.");
      process.exitCode = 1;
    }
    return;
  }
  if (publish) {
    await db.product.update({ where: { id: product.id }, data: { status: "ACTIVE", publishedAt: fresh.publishedAt ?? new Date() } });
    console.log(`\n✔ Live at /product/${p.slug}`);
  } else {
    console.log("\nAll checks pass — run with --publish to go live.");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
