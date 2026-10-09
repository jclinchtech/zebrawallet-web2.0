import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import legal from "@/content/legal.json";
import sitemap from "@/app/sitemap";
describe("source preservation and project conventions",()=>{
  it("uses root App Router and root import aliases",()=>{expect(existsSync("src")).toBe(false);expect(existsSync("app/layout.tsx")).toBe(true);expect(JSON.parse(readFileSync("tsconfig.json","utf8")).compilerOptions.paths["@/*"]).toEqual(["./*"]);});
  it("retains original effective date and full legal sections",()=>{const privacy=legal["privacy-policy"].blocks.map(b=>b.text).join("\n");expect(privacy).toContain("January 3, 2023");for(const heading of ["Images and Documents","Your Data Protection Rights","Managing Cookies"])expect(privacy).toContain(heading);expect(legal["terms-of-service"].blocks.map(b=>b.text).join(" ")).toContain("Governing Law");expect(legal["account-deletion"].blocks.map(b=>b.text).join(" ")).toContain("info@zebrawallet.org");});
  it("includes all six existing routes in the sitemap",()=>{expect(sitemap().map(p=>p.url)).toEqual(["https://zebrawallet.org/","https://zebrawallet.org/about-us/","https://zebrawallet.org/contact-us/","https://zebrawallet.org/privacy-policy/","https://zebrawallet.org/terms-of-service/","https://zebrawallet.org/account-deletion/"]);});
});
