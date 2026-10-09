import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode, Ref } from "react";

type Variant = "primary" | "secondary" | "text";
type Shared = { children: ReactNode; variant?: Variant; size?: "regular" | "small"; arrow?: boolean; className?: string };
type ButtonProps = Shared & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; ref?: Ref<HTMLButtonElement> };
type LinkProps = Shared & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
function classes(variant: Variant = "primary", size = "regular", className = "") {
  return `button button--${variant} button--${size} ${className}`;
}
export function Button({ children, variant, size, arrow, loading = false, className, disabled, ...props }: ButtonProps) {
  return <button className={classes(variant, size, className)} disabled={disabled || loading} aria-busy={loading} {...props}>
    {loading && <LoaderCircle className="button-spinner" size={17} aria-hidden="true" />}{children}{arrow && !loading && <ArrowRight size={17} aria-hidden="true" />}
  </button>;
}
export function ButtonLink({ children, variant, size, arrow, className, href, ...props }: LinkProps) {
  return <Link href={href} className={classes(variant, size, className)} {...props}>{children}{arrow && <ArrowRight size={17} aria-hidden="true" />}</Link>;
}
