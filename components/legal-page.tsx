import legal from "@/content/legal.json";
import { ButtonLink } from "./button";
type LegalSlug=keyof typeof legal;
const titles:Record<LegalSlug,string>={"privacy-policy":"Privacy policy","terms-of-service":"Terms of service","account-deletion":"Account deletion"};
// Preserve source wording while keeping the original cookie-information destination usable.
function SourceText({text}:{text:string}){const parts=text.split("allaboutcookies.org");return parts.length===1?text:<>{parts[0]}<a href="https://allaboutcookies.org/">allaboutcookies.org</a>{parts[1]}</>;}
// Render escaped source text in full; section navigation never substitutes for policy content.
export function LegalPage({slug}:{slug:LegalSlug}){
  const blocks=legal[slug].blocks;
  const sections=blocks.flatMap((b,i)=>b.tag==="H2"?[{title:b.text,id:`section-${i}`}]:[]);
  return <><section className="page-intro page-intro--compact dark"><div className="wrap"><h1>{titles[slug]}<span>.</span></h1></div></section><section className="section"><div className="wrap legal-layout"><aside className="legal-contents"><h2>On this page</h2><nav aria-label={`${titles[slug]} contents`}>{sections.map(s=><a href={`#${s.id}`} key={s.id}>{s.title}</a>)}</nav>{slug==="account-deletion"&&<ButtonLink href="mailto:info@zebrawallet.org" variant="text" arrow>Email the team</ButtonLink>}</aside><article className="legal-copy">{blocks.map((b,i)=>b.tag==="H2"?<h2 id={`section-${i}`} key={i}>{b.text}</h2>:<p key={i}><SourceText text={b.text}/></p>)}</article></div></section></>;
}
