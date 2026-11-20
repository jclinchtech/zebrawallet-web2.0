import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import "./statistics.css";
import "./hero-swap.css";
const manrope=localFont({src:"../fonts/manrope-latin.woff2",variable:"--font-manrope",display:"swap",weight:"200 800"});
export const metadata: Metadata = {metadataBase:new URL(siteUrl),title:{default:"ZebraWallet | Your money. Within reach.",template:"%s | ZebraWallet"},description:"Send money, pay bills and buy airtime through the built-in ZebraWallet app on your feature phone, without mobile data.",icons:{icon:[{url:"/favicon.ico"},{url:"/icon-32.png",sizes:"32x32",type:"image/png"}],apple:"/apple-touch-icon.png"},twitter:{card:"summary_large_image",images:["/social/zebrawallet-og.jpg"]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={manrope.variable}><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></body></html>;}
