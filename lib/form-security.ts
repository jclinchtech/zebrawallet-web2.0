import { createHmac } from "node:crypto";
export class RequestError extends Error {constructor(public status:number,public code:string,message:string){super(message);}}
const MAX_BYTES=8192;
export async function readSubmission(request:Request):Promise<unknown>{
  const configured=process.env.SITE_ORIGIN;
  const trusted=process.env.NODE_ENV==="production"?configured:(configured||"http://127.0.0.1:3100");
  if(!trusted)throw new RequestError(503,"unavailable","This form is temporarily unavailable. Please email info@zebrawallet.org.");
  let origin:string;try{origin=new URL(trusted).origin;}catch{throw new RequestError(503,"unavailable","This form is temporarily unavailable.");}
  if(request.headers.get("origin")!==origin)throw new RequestError(403,"origin","Please submit this form from the ZebraWallet website.");
  if(request.headers.get("sec-fetch-site")==="cross-site")throw new RequestError(403,"origin","Please submit this form from the ZebraWallet website.");
  if(!request.headers.get("content-type")?.startsWith("application/json"))throw new RequestError(415,"format","Please submit the website form.");
  if(Number(request.headers.get("content-length")||0)>MAX_BYTES)throw new RequestError(413,"size","Your submission is too long.");
  const reader=request.body?.getReader();if(!reader)throw new RequestError(400,"body","Please complete the form.");
  const chunks:Uint8Array[]=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX_BYTES){await reader.cancel();throw new RequestError(413,"size","Your submission is too long.");}chunks.push(value);}
  try{return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;}catch{throw new RequestError(400,"body","The submission could not be read. Please reload the page.");}
}
export function checkSpam(fields:{website?:string;startedAt:number},now=Date.now()){
  if(fields.website||now-fields.startedAt<1500||now-fields.startedAt>86_400_000)throw new RequestError(400,"spam","Please reload the form and try again.");
}
const localLimits=new Map<string,{count:number;expires:number}>();
// Local fallback is development-only. Production requires the shared atomic Redis limiter.
export async function rateLimit(request:Request,scope:string,identity:string,fetcher:typeof fetch=fetch){
  const production=process.env.NODE_ENV==="production";
  const url=process.env.UPSTASH_REDIS_REST_URL,token=process.env.UPSTASH_REDIS_REST_TOKEN,salt=process.env.RATE_LIMIT_SALT;
  if(production&&(!url||!token||!salt||process.env.TRUST_PROXY_IP!=="true"))throw new RequestError(503,"unavailable","This form is temporarily unavailable. Please email info@zebrawallet.org.");
  const key=`zw:${scope}:${createHmac("sha256",salt||"local-development").update(identity).digest("hex")}`;
  const limit=scope==="contact"?3:4;const ttl=900;
  if(url&&token){
    const target=new URL(url);if(target.protocol!=="https:"||!target.hostname.endsWith(".upstash.io"))throw new RequestError(503,"unavailable","This form is temporarily unavailable.");
    const script="local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n";
    let result:unknown;
    try{const r=await fetcher(url,{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify(["EVAL",script,"1",key,String(ttl)]),signal:AbortSignal.timeout(4000),cache:"no-store"});if(!r.ok)throw new Error("limiter unavailable");result=await r.json();}catch{throw new RequestError(503,"unavailable","This form is temporarily unavailable. Please use our email contact.");}
    if(typeof result!=="object"||result===null||!("result" in result)||typeof result.result!=="number")throw new RequestError(503,"unavailable","This form is temporarily unavailable.");
    if(result.result>limit)throw new RequestError(429,"rate","Too many requests. Please try again in 15 minutes.");
  }else{
    const now=Date.now();for(const [k,v] of localLimits)if(v.expires<now)localLimits.delete(k);
    if(localLimits.size>=2000)throw new RequestError(429,"rate","Too many requests. Please try again later.");
    const state=localLimits.get(key)||{count:0,expires:now+ttl*1000};state.count++;localLimits.set(key,state);
    if(state.count>limit)throw new RequestError(429,"rate","Too many requests. Please try again in 15 minutes.");
  }
  // A deployment must overwrite this header at its trusted reverse proxy before opting in.
  if(process.env.TRUST_PROXY_IP==="true"){
    const ip=request.headers.get("x-real-ip");
    if(!ip||ip.length>64)throw new RequestError(503,"unavailable","This form is temporarily unavailable.");
    if(scope!=="network")await rateLimit(request,"network",ip,fetcher);
  }
}
export function failure(error:unknown){
  const known=error instanceof RequestError;
  return Response.json({ok:false,code:known?error.code:"provider",message:known?error.message:"We couldn’t confirm delivery. Please email info@zebrawallet.org before submitting again."},{status:known?error.status:502,headers:{"Cache-Control":"no-store",...(known&&error.status===429?{"Retry-After":"900"}:{})}});
}
