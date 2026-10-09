import { describe, expect, it } from "vitest";
import localImageLoader from "../image-loader";

describe("local responsive image boundary", () => {
  it("selects adequate mobile and desktop phone variants", () => {
    expect(localImageLoader({src: "/images/hero-phone.webp", width: 384})).toBe("/images/hero-phone-400.webp");
    expect(localImageLoader({src: "/images/hero-phone.webp", width: 740})).toBe("/images/hero-phone.webp");
  });
  it("uses prepared portrait and scene variants and caps large requests", () => {
    expect(localImageLoader({src: "/images/isa-aliyushata.webp", width: 320})).toBe("/images/isa-aliyushata-450.webp");
    expect(localImageLoader({src: "/images/merchant.webp", width: 1000})).toBe("/images/merchant-1440.webp");
    expect(localImageLoader({src: "/images/merchant.webp", width: 4000})).toBe("/images/merchant.webp");
    expect(localImageLoader({src: "/images/zebra-yellow.png", width: 360})).toBe("/images/zebra-yellow-512.png");
  });
  it("rejects remote URLs, traversal, query strings and unapproved files", () => {
    for (const src of ["https://evil.example/image", "//evil.example/image", "/images/../secret", "/images/hero-phone.webp?target=other", "/images/unknown.webp"]) {
      expect(() => localImageLoader({src, width: 400})).toThrow();
    }
  });
});
