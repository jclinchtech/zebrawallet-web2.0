import type { Metadata } from "next";
// Build-time and runtime metadata follow the explicitly configured public origin.
export const siteUrl = new URL(process.env.SITE_ORIGIN || "https://zebrawallet.org").origin;
export function pageMetadata(title:string,description:string,path:string):Metadata {return {title:{absolute:`${title} | ZebraWallet`},description,alternates:{canonical:`${siteUrl}${path}`},openGraph:{title:`${title} | ZebraWallet`,description,url:`${siteUrl}${path}`,type:"website",siteName:"ZebraWallet",images:[{url:"/social/zebrawallet-og.jpg",width:1200,height:630,alt:"ZebraWallet: Your money. Within reach."}]}};}
