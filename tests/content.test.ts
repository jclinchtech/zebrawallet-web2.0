import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import legal from "@/content/legal.json";
import sitemap from "@/app/sitemap";
import { portalLinks } from "@/lib/portal-links";
import { pageMetadata } from "@/lib/site";
describe("source preservation and project conventions",()=>{
  it("leads homepage browser metadata with ZebraWallet without duplicating the brand suffix",()=>{
    const home = readFileSync("app/page.tsx","utf8");
    const exactTitle = "ZebraWallet | No Internet, no airtime, no USSD. No problem. Transact with ZebraWallet.";
    expect(home).toContain(exactTitle);
    expect(home).toContain("exactTitle: true");
    const homeMeta = pageMetadata(exactTitle,"desc","/",{exactTitle:true});
    expect(homeMeta.title).toEqual({absolute:exactTitle});
    expect(homeMeta.openGraph?.title).toBe(exactTitle);
    const subMeta = pageMetadata("About us","desc","/about-us/");
    expect(subMeta.title).toEqual({absolute:"About us | ZebraWallet"});
  });
  it("uses root App Router and root import aliases",()=>{expect(existsSync("src")).toBe(false);expect(existsSync("app/layout.tsx")).toBe(true);expect(JSON.parse(readFileSync("tsconfig.json","utf8")).compilerOptions.paths["@/*"]).toEqual(["./*"]);});
  it("retains original effective date and full legal sections",()=>{const privacy=legal["privacy-policy"].blocks.map(b=>b.text).join("\n");expect(privacy).toContain("January 3, 2023");for(const heading of ["Images and Documents","Your Data Protection Rights","Managing Cookies"])expect(privacy).toContain(heading);expect(legal["terms-of-service"].blocks.map(b=>b.text).join(" ")).toContain("Governing Law");expect(legal["account-deletion"].blocks.map(b=>b.text).join(" ")).toContain("info@zebrawallet.org");});
  it("includes all seven public routes in the sitemap",()=>{expect(sitemap().map(p=>p.url)).toEqual(["https://zebrawallet.org/","https://zebrawallet.org/about-us/","https://zebrawallet.org/contact-us/","https://zebrawallet.org/statistics/","https://zebrawallet.org/privacy-policy/","https://zebrawallet.org/terms-of-service/","https://zebrawallet.org/account-deletion/"]);});
  it("keeps customer portal destinations in one configuration module",()=>{expect(portalLinks.signUp).toBe("https://online.zebrawallet.org/signup");expect(portalLinks.login).toBe("https://online.zebrawallet.org/");expect(portalLinks).toHaveProperty("accountRecovery");expect(portalLinks.accountRecovery).toBeNull();for(const file of ["app/page.tsx","app/about-us/page.tsx","components/header.tsx"])expect(readFileSync(file,"utf8")).not.toContain("online.zebrawallet.org");});
  it("includes all requested hero services with static accessible and reduced-motion fallbacks",()=>{const component=readFileSync("components/hero-service-swap.tsx","utf8");const services=readFileSync("lib/services.ts","utf8");const styles=readFileSync("app/hero-swap.css","utf8");for(const service of ["Bill payment","Mobile Top-Up","Disbursement","Collections","Fund Deposit","Fund Transfer"])expect(services).toContain(service);expect(component).toContain("aria-hidden=\"true\"");expect(component).toContain("Services include");expect(styles).toContain("data-motion=\"running\"");expect(styles).toContain("data-reduce-motion=\"true\"");expect(styles).toContain("prefers-reduced-motion: reduce");});
  it("shows the hero's six services in the homepage overview and expands service context on About",()=>{const home=readFileSync("app/page.tsx","utf8");const about=readFileSync("app/about-us/page.tsx","utf8");expect(home).toContain("publicServices.map");expect(home).toContain("services-heading");expect(about).toContain("mobile top-ups, fund transfers and deposits, business collections and disbursements");expect(about).toContain("offerings.map");});
});
