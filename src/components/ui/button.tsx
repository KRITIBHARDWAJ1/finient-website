/**
 * Button-styled links. Brand system: navy primary on light surfaces, gold
 * primary on navy surfaces (navy-on-gold text contrast ≈ 5.2:1). Pill shape
 * echoes the rounded bars of the logo mark. Minimum 44px tap target (GEN-07).
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { PRIMARY_CTA } from "@/lib/brand";
import { PRIMARY_CTA_HREF } from "@/content/navigation";

type Variant = "primary" | "secondary";
type Surface = "light" | "dark";

const VARIANTS: Record<Surface, Record<Variant, string>> = {
  light: {
    primary: "bg-navy text-white hover:bg-navy/90",
    secondary: "border border-navy/25 text-navy hover:border-navy hover:bg-navy/5",
  },
  dark: {
    primary: "bg-gold text-navy hover:bg-gold/90",
    secondary: "border border-cream/40 text-cream hover:border-cream hover:bg-cream/10",
  },
};

export function buttonClasses(variant: Variant = "primary", surface: Surface = "light", extra = ""): string {
  return [
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold",
    "transition-colors whitespace-nowrap",
    VARIANTS[surface][variant],
    extra,
  ].join(" ");
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  surface = "light",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  surface?: Surface;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, surface, className)}>
      {children}
    </Link>
  );
}

/** "Talk to a partner": the one primary action, same text everywhere (GEN-18). */
export function PrimaryCtaLink({ surface = "light", className = "" }: { surface?: Surface; className?: string }) {
  return (
    <ButtonLink href={PRIMARY_CTA_HREF} surface={surface} className={className}>
      {PRIMARY_CTA}
    </ButtonLink>
  );
}
