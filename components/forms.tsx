"use client";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Button } from "./button";
import { contactSchema, newsletterSchema, submissionResponseSchema, type ContactInput, type NewsletterInput } from "@/lib/form-schema";
type Status={state:"idle"|"loading"|"error"|"success"|"unknown";message:string};
function useSubmission(endpoint:string){
  const [status,setStatus]=useState<Status>({state:"idle",message:""});const locked=useRef(false);
  async function submit(payload:ContactInput|NewsletterInput){
    if(locked.current)return;locked.current=true;setStatus({state:"loading",message:"Sending…"});
    try{
      const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:AbortSignal.timeout(35000)});
      const parsed=submissionResponseSchema.safeParse(await response.json());
      if(!parsed.success)throw new Error("Unrecognized delivery result");
      const result=parsed.data;
      if(response.ok&&result.ok){setStatus({state:"success",message:result.message});return result;}
      const unknown=result.code==="provider";
      setStatus({state:unknown?"unknown":"error",message:result.message});locked.current=unknown;return result;
    }catch{setStatus({state:"unknown",message:"We couldn’t confirm this submission. Please contact info@zebrawallet.org before submitting again."});}
  }
  return {status,submit,locked:status.state==="loading"||status.state==="success"||status.state==="unknown"};
}
function FormStatus({status}:{status:Status}){return <div role="status" aria-live="polite" aria-atomic="true">{status.message&&<p className="form-status" data-state={status.state==="unknown"?"error":status.state}>{status.message}</p>}</div>;}
function Unavailable({newsletter=false}:{newsletter?:boolean}){return <p className="form-unavailable">{newsletter?"Newsletter sign-up is temporarily unavailable. Please check back later.":<>The contact form is temporarily unavailable. Email <a href="mailto:info@zebrawallet.org">info@zebrawallet.org</a> or call <a href="tel:+2348078810668">+234 (0) 807 881 0668</a>.</>}</p>;}
export function ContactForm({available,enquiry}:{available:boolean;enquiry:"general"|"agent"}){
  const {register,handleSubmit,setValue,setError,formState:{errors}}=useForm<ContactInput>({resolver:zodResolver(contactSchema),defaultValues:{name:"",email:"",enquiry,subject:enquiry==="agent"?"Agent enquiry":"",message:"",website:"",startedAt:0},mode:"onSubmit"});
  const {status,submit,locked}=useSubmission("/api/contact/");
  useEffect(()=>{setValue("startedAt",Date.now());},[setValue]);
  async function onSubmit(values:ContactInput){const result=await submit(values);if(result?.errors){for(const field of ["name","email","enquiry","subject","message"] as const){if(result.errors[field])setError(field,{message:result.errors[field]});}}}
  return <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact ZebraWallet">
    <h2>{enquiry==="agent"?"Become a ZebraWallet agent.":"Send us a message."}</h2>{!available&&<Unavailable/>}
    <fieldset disabled={!available||locked} className="form-fieldset"><legend className="honeypot">Your contact enquiry</legend><div className="form-fields">
      <div className="field"><label htmlFor="contact-name">Your name</label><input id="contact-name" autoComplete="name" maxLength={100} {...register("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name?"name-error":undefined}/>{errors.name&&<span id="name-error" className="field-error">{errors.name.message}</span>}</div>
      <div className="field"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" autoComplete="email" maxLength={254} {...register("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?"email-error":undefined}/>{errors.email&&<span id="email-error" className="field-error">{errors.email.message}</span>}</div>
      <div className="field field--full"><label htmlFor="contact-enquiry">How can we help?</label><select id="contact-enquiry" {...register("enquiry")} aria-invalid={Boolean(errors.enquiry)} aria-describedby={errors.enquiry?"enquiry-error":undefined}><option value="general">General enquiry</option><option value="agent">Become an agent</option><option value="support">Customer support</option></select>{errors.enquiry&&<span id="enquiry-error" className="field-error">{errors.enquiry.message}</span>}</div>
      <div className="field field--full"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" maxLength={100} {...register("subject")} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject?"subject-error":undefined}/>{errors.subject&&<span id="subject-error" className="field-error">{errors.subject.message}</span>}</div>
      <div className="field field--full"><label htmlFor="contact-message">Your message</label><textarea id="contact-message" rows={5} maxLength={3000} {...register("message")} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message?"message-error":"message-help"}/><span id="message-help" className="form-note">Please don’t include your PIN, password or account credentials.</span>{errors.message&&<span id="message-error" className="field-error">{errors.message.message}</span>}</div>
    </div><div className="honeypot" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" tabIndex={-1} autoComplete="off" {...register("website")}/></div><input type="hidden" {...register("startedAt",{valueAsNumber:true})}/></fieldset>
    <Button type="submit" loading={status.state==="loading"} disabled={!available||locked} arrow>{status.state==="success"?"Message accepted":"Send message"}</Button><FormStatus status={status}/><p className="form-note">Your information is handled under our <Link href="/privacy-policy/">privacy policy</Link>.</p>
  </form>;
}
export function NewsletterForm({available}:{available:boolean}){
  const {register,handleSubmit,setValue,setError,formState:{errors}}=useForm<NewsletterInput>({resolver:zodResolver(newsletterSchema),defaultValues:{email:"",website:"",startedAt:0},mode:"onSubmit"});
  const {status,submit,locked}=useSubmission("/api/newsletter/");
  useEffect(()=>{setValue("startedAt",Date.now());},[setValue]);
  // Keep provider field errors attached to their controls for screen-reader users.
  async function onSubmit(values:NewsletterInput){const result=await submit(values);if(result?.errors){for(const field of ["email","consent"] as const){if(result.errors[field])setError(field,{message:result.errors[field]});}}}
  return <form className="form newsletter-form" onSubmit={handleSubmit(onSubmit)} noValidate aria-label="ZebraWallet newsletter">
    {!available&&<Unavailable newsletter/>}<fieldset className="form-fieldset" disabled={!available||locked}><legend className="honeypot">Newsletter details</legend><div className="field"><label htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" autoComplete="email" maxLength={254} {...register("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?"newsletter-email-error":undefined}/>{errors.email&&<span id="newsletter-email-error" className="field-error">{errors.email.message}</span>}</div><label className="consent"><input type="checkbox" {...register("consent")} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent?"consent-error":undefined}/><span>I agree to receive ZebraWallet updates by email. Read our <Link href="/privacy-policy/">privacy policy</Link>. Unsubscribe anytime.</span></label>{errors.consent&&<span id="consent-error" className="field-error">{errors.consent.message}</span>}<div className="honeypot" aria-hidden="true"><label htmlFor="newsletter-website">Website</label><input id="newsletter-website" tabIndex={-1} autoComplete="off" {...register("website")}/></div><input type="hidden" {...register("startedAt",{valueAsNumber:true})}/></fieldset>
    <Button type="submit" disabled={!available||locked} loading={status.state==="loading"} arrow>{status.state==="success"?"Request confirmed":"Sign me up"}</Button><FormStatus status={status}/><p className="form-note">New subscriptions begin after you confirm by email.</p>
  </form>;
}
