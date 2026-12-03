/**
 * Button-styled links: fully rounded, like the bars in the logo. The primary is
 * gold with a navy label on every surface (≈5.2:1); the secondary is an outline
 * that fills on hover. At least 48px high, for a comfortable tap target.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { PRIMARY_CTA } from "@/lib/brand";
import { PRIMARY_CTA_HREF } from "@/content/navigation";
import { ctaHref, ctaLabel, ctaVariant } from "@/lib/ui/cta";
import { isRouteLive } from "@/lib/routes";
import type { Cta } from "@/content/types/common";

type Variant = "primary" | "secondary";
type Surface = "light" | "dark";

const VARIANTS: Record<Surface, Record<Variant, string>> = {
  light: {
    primary: "bg-gold text-navy hover:bg-gold-light",
    secondary: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
  },
  dark: {
    primary: "bg-gold text-navy hover:bg-gold-light",
    secondary: "border-2 border-white/80 text-white hover:border-white hover:bg-white hover:text-navy",
  },
};

export function buttonClasses(variant: Variant = "primary", surface: Surface = "light", extra = ""): string {
  return [
    "inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 text-base font-semibold",
    "transition-colors duration-200 whitespace-nowrap",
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
  // TD-24: until the target page or form exists, show the button as
  // unavailable instead of linking to a page that 404s.
  if (!isRouteLive(href)) {
    return (
      <span
        aria-disabled="true"
        data-unavailable={href}
        className={buttonClasses(variant, surface, `${className} pointer-events-none cursor-not-allowed opacity-50`)}
      >
        {children}
        <span className="sr-only"> (not yet available)</span>
      </span>
    );
  }
  return (
    <Link href={href} className={buttonClasses(variant, surface, className)}>
      {children}
    </Link>
  );
}

/**
 * Renders any content button (Cta). Destination, label and style come from
 * src/lib/ui/cta.ts: only "Talk to a partner" is styled primary (GEN-18);
 * download and enquiry buttons go to PRIMARY_CTA_HREF until T8.
 */
export function CtaButton({ cta, surface = "light", className = "" }: { cta: Cta; surface?: Surface; className?: string }) {
  return (
    <ButtonLink href={ctaHref(cta)} variant={ctaVariant(cta)} surface={surface} className={className}>
      {ctaLabel(cta)}
    </ButtonLink>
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
