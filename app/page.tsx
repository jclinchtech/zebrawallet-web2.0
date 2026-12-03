import Image from "next/image";
import { Send, ReceiptText, Phone, ArrowLeftRight, Wallet, CircleDollarSign } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { HeroArt } from "@/components/hero-art";
import { HeroServiceSwap } from "@/components/hero-service-swap";
import { Statistics } from "@/components/statistics";
import { getStoredStatistics } from "@/lib/statistics-server";
import { pageMetadata } from "@/lib/site";
import { portalLinks } from "@/lib/portal-links";
import { publicServices } from "@/lib/services";
import "@/app/inclusion.css";

// Lead browser tab title with ZebraWallet so truncated tabs retain brand identity.
export const metadata = pageMetadata("ZebraWallet | No Internet, no airtime, no USSD. No problem. Transact with ZebraWallet.", "Everyday banking through the built-in ZebraWallet app on your feature phone. Send money, pay bills and buy airtime without mobile data.", "/", { exactTitle: true });
const serviceIcons = { receipt: ReceiptText, phone: Phone, send: Send, collect: CircleDollarSign, deposit: Wallet, transfer: ArrowLeftRight } as const;

export const dynamic = "force-dynamic";
export default async function Home() {
  const initialStatistics = await getStoredStatistics();
  return <>
    <section className="home-hero dark"><div className="wrap hero-layout">
      {/* Keep the proposition concise while the service names lead the visual hierarchy. */}
      <div className="hero-copy"><p className="hero-proposition"><span className="hero-condition">No Internet, no airtime, no USSD.</span><span className="hero-resolution">No problem.</span></p><p className="hero-tagline">Transact with ZebraWallet.</p><h1 className="hero-service-heading"><HeroServiceSwap /></h1></div>
      <HeroArt />
      <div className="hero-actions"><ButtonLink href={portalLinks.signUp}>Get started</ButtonLink><ButtonLink href="#how-it-works" variant="secondary">See how it works</ButtonLink></div>
    </div></section>
    <section id="services" className="services"><div className="wrap"><div className="services-heading"><h2>Everyday services.<br /><span>Within reach.</span></h2><p>Handle personal payments and business transactions through ZebraWallet. Use the built-in ZebraWallet app on your feature phone. No mobile data required.</p></div><div className="services-grid">{publicServices.map(({ icon, label, description }) => { const Icon = serviceIcons[icon]; return <article className="service" key={label}><span className="service-icon"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></span><div><h3>{label}</h3><p>{description}</p></div></article>; })}</div></div></section>
    {/* The team's stated inclusion ambition is a goal, not a reported achievement. */}
    <section className="inclusion" aria-labelledby="inclusion-title"><div className="wrap inclusion-layout"><div><h2 id="inclusion-title">A more inclusive<br /><span>financial future.</span></h2><div className="inclusion-pattern" aria-hidden="true"><i /><i /><i /><i /><i /></div></div><p>By 2027, ZebraWallet aims to bridge the financial inclusion gap by bringing <strong>1.5 million unbanked and financially underserved women and SMEs</strong> into the formal financial ecosystem through accessible, affordable and technology-driven financial solutions.</p></div></section>
    <section id="how-it-works" className="phone-banking"><Image src="/images/banking-detail.webp" alt="Close-up of a feature phone beside the yellow ZebraWallet emblem" fill sizes="100vw" className="banking-background" /><div className="wrap banking-layout"><div className="banking-copy"><h2>Your phone.<br /><span>Your wallet.</span></h2><p>Open the built-in ZebraWallet app. Choose your transaction. Follow the prompts on your phone.</p><p className="banking-note">Simple everyday banking, without a smartphone or mobile data.</p><ButtonLink href="/about-us/" variant="text" arrow>Meet ZebraWallet</ButtonLink></div></div></section>
    <Statistics initial={initialStatistics} />
    <section id="agents" className="agent-section dark"><div className="agent-image"><Image src="/images/merchant.webp" alt="Illustrative Nigerian merchant using a feature phone in his shop" fill sizes="(max-width: 767px) 100vw, 50vw" /></div><div className="agent-copy"><h2>Grow with <span>ZebraWallet.</span></h2><p>Help your community access everyday financial services.</p><ButtonLink href="/contact-us/?enquiry=agent" arrow>Become an agent</ButtonLink></div></section>
  </>;
}
