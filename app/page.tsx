import Image from "next/image";
import { Send, ReceiptText, Phone, ArrowLeftRight, Wallet, CircleDollarSign } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { HeroArt } from "@/components/hero-art";
import { HeroCommitment } from "@/components/hero-commitment";
import { HeroServiceSwap } from "@/components/hero-service-swap";
import { Statistics } from "@/components/statistics";
import { getInitialStatistics } from "@/lib/statistics-api";
import { pageMetadata } from "@/lib/site";
import { portalLinks } from "@/lib/portal-links";
import { publicServices } from "@/lib/services";

// Lead browser tab title with ZebraWallet so truncated tabs retain brand identity.
export const metadata = pageMetadata("ZebraWallet | No Internet, no airtime, no USSD. No problem. Transact with ZebraWallet.", "Everyday banking through the built-in ZebraWallet app on your feature phone. Send money, pay bills and buy airtime without mobile data.", "/", { exactTitle: true });
const serviceIcons = { receipt: ReceiptText, phone: Phone, send: Send, collect: CircleDollarSign, deposit: Wallet, transfer: ArrowLeftRight } as const;

export default async function Home() {
  const initialStatistics = await getInitialStatistics();
  return <>
    <section className="home-hero dark"><div className="wrap hero-layout">
      {/* Owner-confirmed access proposition, with short copy and responsive headline breaks. */}
      <div className="hero-copy"><h1><span className="hero-condition">No Internet,</span><span className="hero-condition">no airtime, no USSD.</span><span className="hero-resolution">No problem.</span></h1><p className="hero-tagline">Transact with ZebraWallet.</p><HeroServiceSwap /><p className="hero-description">Use the built-in ZebraWallet app on your feature phone. No mobile data required.</p></div>
      <HeroArt />
      <div className="hero-actions"><ButtonLink href={portalLinks.signUp}>Get started</ButtonLink><ButtonLink href="#how-it-works" variant="secondary">See how it works</ButtonLink></div>
      <HeroCommitment />
    </div></section>
    <section id="services" className="services"><div className="wrap"><div className="services-heading"><h2>Everyday services.<br /><span>Within reach.</span></h2><p>Handle personal payments and business transactions through ZebraWallet.</p></div><div className="services-grid">{publicServices.map(({ icon, label, description }) => { const Icon = serviceIcons[icon]; return <article className="service" key={label}><span className="service-icon"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></span><div><h3>{label}</h3><p>{description}</p></div></article>; })}</div></div></section>
    <section id="how-it-works" className="phone-banking"><Image src="/images/banking-detail.webp" alt="Close-up of a feature phone beside the yellow ZebraWallet emblem" fill sizes="100vw" className="banking-background" /><div className="wrap banking-layout"><div className="banking-copy"><h2>Your phone.<br /><span>Your wallet.</span></h2><p>Open the built-in ZebraWallet app. Choose your transaction. Follow the prompts on your phone.</p><p className="banking-note">Simple everyday banking, without a smartphone or mobile data.</p><ButtonLink href="/about-us/" variant="text" arrow>Meet ZebraWallet</ButtonLink></div></div></section>
    <Statistics initial={initialStatistics} />
    <section id="agents" className="agent-section dark"><div className="agent-image"><Image src="/images/merchant.webp" alt="Illustrative Nigerian merchant using a feature phone in his shop" fill sizes="(max-width: 767px) 100vw, 50vw" /></div><div className="agent-copy"><h2>Grow with <span>ZebraWallet.</span></h2><p>Help your community access everyday financial services.</p><ButtonLink href="/contact-us/?enquiry=agent" arrow>Become an agent</ButtonLink></div></section>
  </>;
}
