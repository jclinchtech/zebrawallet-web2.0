"use client";

import Image from "next/image";
import { Wallet, ArrowUpRight, ReceiptText, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { browserHeroMotionSources, connectHeroMotion, STATIC_HERO_MOTION } from "@/lib/hero-motion";

// Only the artwork hydrates; the headline and customer actions remain server-rendered.
export function HeroArt() {
  const artwork = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLImageElement>(null);
  const [motion, setMotion] = useState(STATIC_HERO_MOTION);
  useEffect(() => {
    const hero = artwork.current?.closest(".home-hero");
    if (!hero || !phone.current) return;
    let sources = null;
    try { sources = browserHeroMotionSources(hero, phone.current); } catch { /* Static is the safe enhancement fallback. */ }
    const connection = connectHeroMotion(sources, setMotion);
    return () => connection.dispose();
  }, []);
  return <>
    <div ref={artwork} className="hero-art" data-motion={motion.mode}>
      <div className="hero-payment-scene" aria-hidden="true">
        <div className="hero-payment-grid" />
        {/* Routes share coordinates with their moving highlights; the phone masks the processing stage. */}
        <svg className="hero-payment-paths" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
          <g className="hero-payment-desktop">
            <path d="M89 14H62V32H28" vectorEffect="non-scaling-stroke" />
            <path d="M28 40H64V58H89" vectorEffect="non-scaling-stroke" />
            <path d="M28 52H62V74H89" vectorEffect="non-scaling-stroke" />
            <path d="M28 66H56V87H89" vectorEffect="non-scaling-stroke" />
          </g>
          <g className="hero-payment-mobile">
            <path d="M6 8H18V28H50" vectorEffect="non-scaling-stroke" />
            <path d="M50 24H82V8H94" vectorEffect="non-scaling-stroke" />
            <path d="M50 42H18V56H6" vectorEffect="non-scaling-stroke" />
            <path d="M50 55H82V64H94" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
        <span className="hero-payment-track hero-payment-track--incoming" />
        <span className="hero-payment-track hero-payment-track--transfer" />
        <span className="hero-payment-track hero-payment-track--bills" />
        <span className="hero-payment-track hero-payment-track--airtime" />
      </div>
      {/* Labels have their own foreground layer; rails stay behind the phone. */}
      <div className="hero-flow-labels" aria-hidden="true">
        {/* Incoming wallet funds become the three existing feature-phone banking services. */}
        <span className="hero-flow-node hero-flow-node--wallet"><span className="hero-flow-point" /><span className="hero-flow-label"><Wallet size={12} />Wallet</span></span>
        <span className="hero-flow-node hero-flow-node--transfer"><span className="hero-flow-point" /><span className="hero-flow-label"><ArrowUpRight size={12} />Send money</span></span>
        <span className="hero-flow-node hero-flow-node--bills"><span className="hero-flow-point" /><span className="hero-flow-label"><ReceiptText size={12} />Pay bills</span></span>
        <span className="hero-flow-node hero-flow-node--airtime"><span className="hero-flow-point" /><span className="hero-flow-label"><Phone size={12} />Airtime</span></span>
      </div>
      <Image ref={phone} src="/images/hero-phone.webp" alt="Feature phone displaying the ZebraWallet app with Send money, Pay bills and Buy airtime" width={800} height={1560} sizes="(max-width: 767px) 270px, (max-width: 1100px) 300px, 370px" preload className="hero-phone" />
      <Image src="/images/zebra-yellow.png" width={220} height={220} alt="" className="hero-emblem" sizes="(max-width: 767px) 100px, 180px" />
    </div>
  </>;
}
