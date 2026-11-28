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
