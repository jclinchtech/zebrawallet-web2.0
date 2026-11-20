import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/about-us/","/contact-us/","/statistics/","/privacy-policy/","/terms-of-service/","/account-deletion/"].map(path=>({url:`${siteUrl}${path}`,changeFrequency:"monthly",priority:path==="/"?1:.6}));}
