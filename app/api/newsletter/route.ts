import { newsletterSchema } from "@/lib/form-schema";
import { checkSpam, failure, rateLimit, readSubmission } from "@/lib/form-security";
import { subscribeNewsletter } from "@/lib/providers";
export const runtime="nodejs";
export async function POST(request:Request){try{
  const input=newsletterSchema.safeParse(await readSubmission(request));
  if(!input.success)return Response.json({ok:false,code:"validation",message:"Please check the highlighted fields.",errors:Object.fromEntries(input.error.issues.map(i=>[i.path[0],i.message]))},{status:400});
  checkSpam(input.data);await rateLimit(request,"newsletter",input.data.email.toLowerCase());
  const message=await subscribeNewsletter(input.data.email);
  return Response.json({ok:true,message},{headers:{"Cache-Control":"no-store"}});
}catch(error){return failure(error);}}
