import Image from "next/image";
import Link from "next/link";
export function Brand() {
  return <Link href="/" className="brand" aria-label="ZebraWallet home"><Image src="/images/brand-icon.png" width={40} height={40} alt="" priority /><span>Zebra<span className="brand-wallet">Wallet</span></span></Link>;
}
