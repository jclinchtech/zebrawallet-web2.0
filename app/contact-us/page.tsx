import { Mail, Phone, MapPin } from "lucide-react";
import { ContactForm, NewsletterForm } from "@/components/forms";
import { contactConfigured, newsletterConfigured, formsAvailable } from "@/lib/providers";
import { pageMetadata } from "@/lib/site";
export const metadata=pageMetadata("Contact us","Contact ZebraWallet for customer support, general questions and agent enquiries. Find our verified email, telephone and Abuja address.","/contact-us/");
export const dynamic="force-dynamic";
export default async function Contact({searchParams}:{searchParams:Promise<{enquiry?:string|string[]}>}){
  const params=await searchParams;const enquiry=params.enquiry==="agent"?"agent":"general";
  return <><section className="page-intro page-intro--compact dark"><div className="wrap"><h1>Let’s talk.<br/><span>We’re within reach.</span></h1><p>Questions about ZebraWallet? Interested in becoming an agent? We’re here to help.</p></div></section>
  <section className="section"><div className="wrap contact-grid"><div className="contact-details"><h2>A real conversation<br/>starts here.</h2><p>Get in touch with our team.</p><address><div className="contact-method"><Mail size={22} aria-hidden="true"/><div><span>Email us</span><a href="mailto:info@zebrawallet.org">info@zebrawallet.org</a></div></div><div className="contact-method"><Phone size={22} aria-hidden="true"/><div><span>Call us</span><a href="tel:+2348078810668">+234 (0) 807 881 0668</a></div></div><div className="contact-method"><MapPin size={22} aria-hidden="true"/><div><span>Our address</span>TH17 Bellavue Estate, Phase 2,<br/>Life Camp, F.C.T. Abuja.</div></div></address></div><ContactForm available={formsAvailable(contactConfigured())} enquiry={enquiry}/></div></section>
  <section id="newsletter" className="section dark newsletter"><div className="wrap newsletter-layout"><div><h2>A little closer<br/>to <span>what’s next.</span></h2><p>Get news and updates from ZebraWallet, straight to your inbox.</p></div><NewsletterForm available={formsAvailable(newsletterConfigured())}/></div></section></>;
}
