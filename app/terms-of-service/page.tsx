import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/site";
export const metadata=pageMetadata("Terms of service","Read the terms governing use of the ZebraWallet website.","/terms-of-service/");
export default function Page(){return <LegalPage slug="terms-of-service"/>;}
