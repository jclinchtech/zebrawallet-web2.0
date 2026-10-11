import Image from "next/image";
import { Send, ReceiptText, Phone } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { HeroArt } from "@/components/hero-art";
import { pageMetadata } from "@/lib/site";
export const metadata=pageMetadata("No Internet, no airtime, no USSD. No problem. Transact with ZebraWallet.","Everyday banking through the built-in ZebraWallet app on your feature phone. Send money, pay bills and buy airtime without mobile data.","/");
const services=[{Icon:Send,title:"Send money",copy:"To family, friends and businesses."},{Icon:ReceiptText,title:"Pay bills",copy:"Take care of your everyday essentials."},{Icon:Phone,title:"Buy airtime",copy:"Top up and stay connected."}];
export default function Home(){return <>
  <section className="home-hero dark"><div className="wrap hero-layout">
    {/* Owner-confirmed access proposition, with short copy and responsive headline breaks. */}
    <div className="hero-copy"><h1><span className="hero-condition">No Internet,</span><span className="hero-condition">no airtime, no USSD.</span><span className="hero-resolution">No problem.</span></h1><p className="hero-tagline">Transact with ZebraWallet.</p><p className="hero-description">Send money, pay bills and buy airtime through the built-in ZebraWallet app on your feature phone.</p></div>
    <HeroArt />
    <div className="hero-actions"><ButtonLink href="https://online.zebrawallet.org/signup">Get started</ButtonLink><ButtonLink href="#how-it-works" variant="secondary">See how it works</ButtonLink></div>
  </div></section>
  <section id="services" className="services"><div className="wrap services-grid">{services.map(({Icon,title,copy})=><div className="service" key={title}><span className="service-icon"><Icon size={27} strokeWidth={1.7} aria-hidden="true"/></span><div><h2>{title}</h2><p>{copy}</p></div></div>)}</div></section>
  <section id="how-it-works" className="phone-banking"><Image src="/images/banking-detail.webp" alt="Close-up of a feature phone beside the yellow ZebraWallet emblem" fill sizes="100vw" className="banking-background"/><div className="wrap banking-layout"><div className="banking-copy"><h2>Your phone.<br/><span>Your wallet.</span></h2><p>Open the built-in ZebraWallet app. Choose your transaction. Follow the prompts on your phone.</p><p className="banking-note">Simple everyday banking, without a smartphone or mobile data.</p><ButtonLink href="/about-us/" variant="text" arrow>Meet ZebraWallet</ButtonLink></div></div></section>
  <section id="agents" className="agent-section dark"><div className="agent-image"><Image src="/images/merchant.webp" alt="Illustrative Nigerian merchant using a feature phone in his shop" fill sizes="(max-width: 767px) 100vw, 50vw"/></div><div className="agent-copy"><h2>Grow with <span>ZebraWallet.</span></h2><p>Help your community access everyday financial services.</p><ButtonLink href="/contact-us/?enquiry=agent" arrow>Become an agent</ButtonLink></div></section>
</>;}
