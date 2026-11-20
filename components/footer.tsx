import Link from "next/link";
import { Brand } from "./brand";
import { MotionPreference } from "./motion-preference";
const links = [{href:"/#services",text:"Services"},{href:"/about-us/",text:"About"},{href:"/contact-us/",text:"Contact"},{href:"/statistics/",text:"Statistics"},{href:"/privacy-policy/",text:"Privacy"},{href:"/terms-of-service/",text:"Terms"},{href:"/account-deletion/",text:"Account deletion"},{href:"/contact-us/#newsletter",text:"Get updates"}];
export function Footer(){return <footer className="site-footer"><div className="wrap footer-inner"><Brand/><nav aria-label="Footer navigation">{links.map(l=><Link key={l.href} href={l.href}>{l.text}</Link>)}</nav><MotionPreference/><small>© {new Date().getFullYear()} ZebraWallet.<br/>All rights reserved.</small></div></footer>;}
