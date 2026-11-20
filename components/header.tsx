"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Brand } from "./brand";
import { Button, ButtonLink } from "./button";
import { portalLinks } from "@/lib/portal-links";
const links = [{href:"/#services",label:"Services"},{href:"/#how-it-works",label:"How it works"},{href:"/#agents",label:"For agents"},{href:"/about-us/",label:"About"},{href:"/contact-us/",label:"Contact"}];
export function Header() {
  const [open,setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (!open) return; const close = (e: KeyboardEvent) => { if(e.key === "Escape") {setOpen(false);toggle.current?.focus();} }; window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close); },[open]);
  return <header className="site-header"><div className="header-inner wrap"><Brand />
    {/* The disclosure precedes its links so Tab enters the expanded navigation. */}
    <Button ref={toggle} variant="secondary" size="small" className="menu-toggle" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}>{open?<X size={22} aria-hidden="true"/>:<Menu size={22} aria-hidden="true"/>}</Button>
    <nav aria-label="Main navigation" id="main-navigation" className={`main-nav ${open?"is-open":""}`}>
      {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={()=>setOpen(false)}>{link.label}</Link>)}
      <div className="nav-actions"><ButtonLink href={portalLinks.login} variant="text" size="small">Sign in</ButtonLink><ButtonLink href={portalLinks.signUp} size="small">Get started</ButtonLink></div>
    </nav>
  </div></header>;
}
