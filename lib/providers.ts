import { createHash } from "node:crypto";
import nodemailer from "nodemailer";
import { z } from "zod";
import type { ContactInput } from "./form-schema";
import { RequestError } from "./form-security";
export function contactConfigured(){return Boolean(process.env.SMTP_HOST&&process.env.SMTP_USER&&process.env.SMTP_PASS&&process.env.SMTP_FROM);}
export function newsletterConfigured(){return Boolean(process.env.MAILCHIMP_API_KEY&&process.env.MAILCHIMP_SERVER_PREFIX&&process.env.MAILCHIMP_AUDIENCE_ID);}
export function formsAvailable(provider:boolean){return provider&&(process.env.NODE_ENV!=="production"||Boolean(process.env.SITE_ORIGIN&&process.env.UPSTASH_REDIS_REST_URL&&process.env.UPSTASH_REDIS_REST_TOKEN&&process.env.RATE_LIMIT_SALT&&process.env.TRUST_PROXY_IP==="true"));}
export async function sendContact(input:ContactInput){
  if(!contactConfigured())throw new RequestError(503,"unavailable","The contact form is temporarily unavailable. Please email info@zebrawallet.org.");
  const sender=z.email().safeParse(process.env.SMTP_FROM);if(!sender.success)throw new RequestError(503,"unavailable","The contact form is temporarily unavailable.");
  const port=Number(process.env.SMTP_PORT||587);if(![465,587].includes(port))throw new RequestError(503,"unavailable","The contact form is temporarily unavailable.");
  const transport=nodemailer.createTransport({host:process.env.SMTP_HOST,port,secure:port===465,requireTLS:port===587,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},connectionTimeout:8000,greetingTimeout:8000,socketTimeout:10000,tls:{minVersion:"TLSv1.2"}});
  try{
    const info=await transport.sendMail({from:{name:"ZebraWallet website",address:sender.data},to:"info@zebrawallet.org",replyTo:{name:input.name,address:input.email},subject:`[Website / ${input.enquiry}] ${input.subject}`,text:`Name: ${input.name}\nEmail: ${input.email}\nEnquiry: ${input.enquiry}\n\n${input.message}`,disableFileAccess:true,disableUrlAccess:true});
    if(!info.accepted?.includes("info@zebrawallet.org"))throw new Error("Recipient not accepted");
    console.info("contact.accepted",{messageId:info.messageId});
    return "Your message was accepted for delivery to our team.";
  }finally{transport.close();}
}
const memberSchema=z.object({id:z.string(),email_address:z.string(),status:z.enum(["subscribed","unsubscribed","cleaned","pending","transactional","archived"])});
// status_if_new requests double opt-in without changing an existing member's status.
export async function subscribeNewsletter(email:string,fetcher:typeof fetch=fetch){
  if(!newsletterConfigured())throw new RequestError(503,"unavailable","Newsletter sign-up is temporarily unavailable. Please check back later.");
  const dc=process.env.MAILCHIMP_SERVER_PREFIX!,audience=process.env.MAILCHIMP_AUDIENCE_ID!,key=process.env.MAILCHIMP_API_KEY!;
  if(!/^us\d{1,3}$/.test(dc)||! /^[a-f0-9]{6,20}$/i.test(audience)||!key.endsWith(`-${dc}`))throw new RequestError(503,"unavailable","Newsletter sign-up is temporarily unavailable.");
  const hash=createHash("md5").update(email.toLowerCase()).digest("hex");
  const response=await fetcher(`https://${dc}.api.mailchimp.com/3.0/lists/${audience}/members/${hash}`,{method:"PUT",headers:{Authorization:`Basic ${Buffer.from(`zebrawallet:${key}`).toString("base64")}`,"Content-Type":"application/json"},body:JSON.stringify({email_address:email.toLowerCase(),status_if_new:"pending"}),signal:AbortSignal.timeout(10000),cache:"no-store"});
  if(!response.ok)throw new RequestError(502,"provider","We couldn’t confirm your subscription. Please check your inbox before trying again.");
  const member=memberSchema.safeParse(await response.json());
  if(!member.success||member.data.email_address.toLowerCase()!==email.toLowerCase())throw new Error("Unexpected provider response");
  switch(member.data.status){case "pending":return "Please check your inbox and confirm your subscription.";case "subscribed":return "You’re already subscribed to ZebraWallet updates.";default:throw new RequestError(409,"subscription","We can’t subscribe this address through this form. Contact info@zebrawallet.org for help.");}
}
