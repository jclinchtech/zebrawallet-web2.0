import { z } from "zod";
const email=z.string().trim().max(254).email("Enter a valid email address.").refine(v=>!/[\r\n]/.test(v),"Enter a valid email address.");
const singleLine=z.string().trim().min(2,"Enter at least 2 characters.").max(100,"Use 100 characters or fewer.").refine(v=>!/[\r\n\x00]/.test(v),"Use a single line of text.");
const spamFields={website:z.string().max(200).optional(),startedAt:z.number().int().positive()};
// The browser and server share validation; only the server decides delivery outcomes.
export const contactSchema=z.object({name:singleLine,email,enquiry:z.enum(["general","agent","support"]),subject:singleLine,message:z.string().trim().min(10,"Please add a little more detail (at least 10 characters).").max(3000,"Use 3,000 characters or fewer."),...spamFields}).strict();
export const newsletterSchema=z.object({email,consent:z.literal(true,{error:"Please agree to receive ZebraWallet updates."}),...spamFields}).strict();
export type ContactInput=z.infer<typeof contactSchema>;
export type NewsletterInput=z.infer<typeof newsletterSchema>;
export const submissionResponseSchema=z.object({ok:z.boolean(),message:z.string(),code:z.string().optional(),errors:z.record(z.string(),z.string()).optional()});
