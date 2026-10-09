"use client";

import Image from "next/image";
import { Wallet, ArrowUpRight, Check, Send } from "lucide-react";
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
        <svg className="hero-payment-paths" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
          <path className="hero-payment-desktop" d="M56 15H91V75" vectorEffect="non-scaling-stroke" />
          <path className="hero-payment-mobile" d="M6 8H95V68H6" vectorEffect="non-scaling-stroke" />
          <path className="hero-payment-tablet" d="M91 8V23H97V75H91V90" vectorEffect="non-scaling-stroke" />
          <path className="hero-payment-second" d="M91 75H56V15" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* Generic flow stages decorate the product, without inventing a live transaction. */}
        <span className="hero-flow-node hero-flow-node--wallet"><span className="hero-flow-point" /><span className="hero-flow-label"><Wallet size={12} />Wallet</span></span>
        <span className="hero-flow-node hero-flow-node--transfer"><span className="hero-flow-point" /><span className="hero-flow-label"><ArrowUpRight size={12} />Transfer</span></span>
        <span className="hero-flow-node hero-flow-node--processed"><span className="hero-flow-point" /><span className="hero-flow-label"><Check size={12} />Processed</span></span>
        <span className="hero-flow-node hero-flow-node--sent"><span className="hero-flow-point" /><span className="hero-flow-label"><Send size={12} />Sent</span></span>
        <span className="hero-payment-track hero-payment-track--first" />
        <span className="hero-payment-track hero-payment-track--second hero-payment-second" />
      </div>
      <Image ref={phone} src="/images/hero-phone.webp" alt="Feature phone displaying the ZebraWallet app with Send money, Pay bills and Buy airtime" width={800} height={1560} sizes="(max-width: 767px) 270px, (max-width: 1100px) 300px, 370px" preload className="hero-phone" />
      <Image src="/images/zebra-yellow.png" width={220} height={220} alt="" className="hero-emblem" sizes="(max-width: 767px) 100px, 180px" />
    </div>
  </>;
}
