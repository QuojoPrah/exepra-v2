import { describe, expect, it } from "vitest";
import { SILK_SLEEP_SET, publishBlockers } from "@/lib/launch/silk-sleep-set";

const ready = {
  manufacturer: "Example Silk GmbH\nMusterstraße 1, 10115 Berlin, Germany\nhello@example.com",
  description: "A silk set.",
  details: "Material: 100 % Seide (Maulbeerseide)",
  careInfo: "Hand wash cold.",
  safetyInfo: null,
  images: [{ url: "https://res.cloudinary.com/x/silk.jpg" }],
  variants: [{ stock: 10, isActive: true }],
};

describe("publishBlockers", () => {
  it("passes a complete listing", () => {
    expect(publishBlockers(ready)).toEqual([]);
  });

  it("requires GPSR manufacturer details", () => {
    expect(publishBlockers({ ...ready, manufacturer: "  " })[0]).toMatch(/GPSR/);
  });

  it("blocks unconfirmed supplier claims", () => {
    const b = publishBlockers({ ...ready, details: "Silk weight: 22 momme [confirm with supplier]" });
    expect(b).toHaveLength(1);
    expect(b[0]).toMatch(/22 momme/);
  });

  it("requires a real photo and sellable stock", () => {
    const b = publishBlockers({ ...ready, images: [{ url: "/images/placeholder.svg" }], variants: [{ stock: 5, isActive: false }, { stock: 0, isActive: true }] });
    expect(b).toHaveLength(2);
  });

  it("the shipped definition is not publishable as-is", () => {
    const p = SILK_SLEEP_SET;
    const b = publishBlockers({ manufacturer: null, description: p.description, details: p.details, careInfo: p.careInfo, safetyInfo: p.safetyInfo, images: [{ url: "/images/placeholder.svg" }], variants: [{ stock: 0, isActive: true }] });
    expect(b.length).toBeGreaterThanOrEqual(5);
  });

  it("lists the textile fibre in German (Textilkennzeichnungsverordnung)", () => {
    expect(SILK_SLEEP_SET.details).toContain("100 % Seide");
  });
});

describe("launch catalogue", () => {
  it("has exactly two products for each category", async () => {
    const { LAUNCH_CATALOGUE } = await import("@/lib/launch/catalogue");
    const counts = LAUNCH_CATALOGUE.reduce<Record<string, number>>((a, p) => ({ ...a, [p.categorySlug]: (a[p.categorySlug] ?? 0) + 1 }), {});
    expect(counts).toEqual({ women: 2, kids: 2, accessories: 2, "home-living": 2 });
  });

  it("uses unique slugs and SKUs, and unique colour/size combinations per product", async () => {
    const { LAUNCH_CATALOGUE } = await import("@/lib/launch/catalogue");
    const slugs = LAUNCH_CATALOGUE.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const skus = LAUNCH_CATALOGUE.flatMap((p) => p.variants.map((v) => v.sku));
    expect(new Set(skus).size).toBe(skus.length);
    for (const p of LAUNCH_CATALOGUE) {
      const combos = p.variants.map((v) => `${v.color ?? ""}|${v.size ?? ""}`);
      expect(new Set(combos).size, p.slug).toBe(combos.length);
    }
  });

  it("is never publishable straight from the catalogue", async () => {
    const { LAUNCH_CATALOGUE } = await import("@/lib/launch/catalogue");
    for (const p of LAUNCH_CATALOGUE) {
      const b = publishBlockers({ manufacturer: null, description: p.description, details: p.details, careInfo: p.careInfo, safetyInfo: p.safetyInfo, images: [{ url: "/images/placeholder.svg" }], variants: [{ stock: 0, isActive: true }] });
      expect(b.some((x) => x.includes("[confirm")), `${p.slug} should have at least one claim to confirm`).toBe(true);
    }
  });

  it("keeps prices plausible and in whole cents", async () => {
    const { LAUNCH_CATALOGUE } = await import("@/lib/launch/catalogue");
    for (const p of LAUNCH_CATALOGUE) {
      expect(Number.isInteger(p.price)).toBe(true);
      expect(p.price).toBeGreaterThanOrEqual(1000);
      expect(p.price).toBeLessThanOrEqual(20000);
    }
  });
});
