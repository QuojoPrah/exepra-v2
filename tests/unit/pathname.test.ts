import { describe, expect, it } from "vitest";
import { normalizePathname } from "@/hooks/use-site-pathname";

describe("normalizePathname", () => {
  it("treats Vercel's pre-rendered /index as the homepage", () => {
    expect(normalizePathname("/index")).toBe("/");
  });
  it("leaves other paths alone", () => {
    expect(normalizePathname("/")).toBe("/");
    expect(normalizePathname("/shop")).toBe("/shop");
    expect(normalizePathname("/indexes")).toBe("/indexes");
    expect(normalizePathname("/product/index")).toBe("/product/index");
  });
  it("falls back to the homepage when no path is known", () => {
    expect(normalizePathname(null)).toBe("/");
  });
});
