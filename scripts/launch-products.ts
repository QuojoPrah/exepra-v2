/**
 * Creates the launch catalogue (lib/launch/catalogue.ts) — two products per
 * category — as DRAFTS with zero stock and a placeholder image. Nothing can be
 * sold until each product has a real manufacturer (GPSR), real photos, stock
 * and every "[confirm …]" claim checked.
 *
 *   npm run products:launch                               # create / update all drafts
 *   npm run products:launch -- --only <slug>[,<slug>]     # just some products
 *   npm run products:launch -- --only <slug> --publish    # make them active (checks run first)
 *   npm run products:launch -- --reset-copy               # restore text and price from the catalogue
 *
 * Re-running is safe: an existing product keeps the copy, price, stock and
 * images edited in the admin unless --reset-copy is passed; stock and images
 * are never touched, and missing colours/sizes are added with stock 0.
 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";
import { LAUNCH_CATALOGUE } from "../lib/launch/catalogue";
import { publishBlockers } from "../lib/launch/silk-sleep-set";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL!, max: 1 }) });

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const publish = process.argv.includes("--publish");
  const resetCopy = process.argv.includes("--reset-copy");
  const only = arg("--only")?.split(",").map((s) => s.trim()).filter(Boolean);
  const list = only ? LAUNCH_CATALOGUE.filter((p) => only.includes(p.slug)) : LAUNCH_CATALOGUE;
  if (only && list.length !== only.length) {
    const known = new Set(LAUNCH_CATALOGUE.map((p) => p.slug));
    console.error(`Unknown slug(s): ${only.filter((s) => !known.has(s)).join(", ")}`);
    process.exitCode = 1;
    return;
  }
  if (publish && !only) {
    console.error("--publish needs --only <slug>, so products go live one at a time, on purpose.");
    process.exitCode = 1;
    return;
  }

  let failed = 0;
  for (const p of list) {
    const [category, collections] = await Promise.all([
      db.category.findUnique({ where: { slug: p.categorySlug } }),
      db.collection.findMany({ where: { slug: { in: [...p.collectionSlugs] } }, select: { id: true } }),
    ]);
    if (!category) console.warn(`! Category "${p.categorySlug}" not found — "${p.name}" will be uncategorised.`);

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
    };

    const existing = await db.product.findUnique({ where: { slug: p.slug }, include: { variants: true } });
    const product = existing
      ? resetCopy
        ? await db.product.update({ where: { id: existing.id }, data: { ...copy, collections: { set: collections } } })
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
    if (existing) {
      const have = new Set(existing.variants.map((v) => v.sku));
      for (const [i, v] of p.variants.entries()) {
        if (!have.has(v.sku)) await db.productVariant.create({ data: { ...v, productId: product.id, stock: 0, sortOrder: i } });
      }
    }

    const fresh = await db.product.findUniqueOrThrow({ where: { id: product.id }, include: { variants: true, images: true } });
    const blockers = publishBlockers(fresh);
    const verb = existing ? (resetCopy ? "Reset" : "Found") : "Created";
    console.log(`\n✔ ${verb} "${p.name}" (${fresh.status}) → /admin/products/${fresh.id}`);
    for (const b of blockers) console.log(`  ☐ ${b}`);

    if (publish) {
      if (blockers.length) {
        console.error("  ✘ Not published.");
        failed++;
      } else {
        await db.product.update({ where: { id: fresh.id }, data: { status: "ACTIVE", publishedAt: fresh.publishedAt ?? new Date() } });
        console.log(`  ✔ Live at /product/${p.slug}`);
      }
    } else if (!blockers.length && fresh.status !== "ACTIVE") {
      console.log(`  All checks pass — run with --only ${p.slug} --publish to go live.`);
    }
  }
  if (failed) process.exitCode = 1;
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
