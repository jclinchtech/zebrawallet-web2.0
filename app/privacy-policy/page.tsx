import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/site";
export const metadata=pageMetadata("Privacy policy","Read ZebraWallet's existing privacy policy, including how information is collected, used and protected.","/privacy-policy/");
export default function Page(){return <LegalPage slug="privacy-policy"/>;}
