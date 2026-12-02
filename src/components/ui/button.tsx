/**
 * Button-styled links (TD-27). Navy primary on light surfaces, gold primary on
 * navy surfaces (navy-on-gold text contrast ≈ 5.2:1); secondary is a hairline
 * outline. Near-square corners, a measured 48px height (44px minimum tap
 * target, GEN-07) and an arrow on primary actions that nudges on hover.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { PRIMARY_CTA } from "@/lib/brand";
import { PRIMARY_CTA_HREF } from "@/content/navigation";
import { ctaHref, ctaLabel, ctaVariant } from "@/lib/ui/cta";
import { isRouteLive } from "@/lib/routes";
import type { Cta } from "@/content/types/common";
import { ArrowRightIcon } from "./icons";

type Variant = "primary" | "secondary";
type Surface = "light" | "dark";

const VARIANTS: Record<Surface, Record<Variant, string>> = {
  light: {
    primary: "bg-navy text-white hover:bg-ink",
    secondary: "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white",
  },
  dark: {
    primary: "bg-gold text-navy hover:bg-[#c9993a]",
    secondary: "border border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-navy",
  },
};

export function buttonClasses(variant: Variant = "primary", surface: Surface = "light", extra = ""): string {
  return [
    "group/button inline-flex min-h-12 items-center justify-center gap-3 rounded-xs px-6 text-[0.9375rem] font-medium tracking-[0.005em]",
    "transition-colors duration-200 whitespace-nowrap",
    VARIANTS[surface][variant],
    extra,
  ].join(" ");
}

/** Arrow shown on primary buttons; slides 3px on hover (no movement under reduced motion). */
function ButtonArrow() {
  return (
    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover/button:translate-x-[3px] motion-reduce:transition-none" />
  );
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
  const arrow = variant === "primary" ? <ButtonArrow /> : null;
  if (!isRouteLive(href)) {
    return (
      <span
        aria-disabled="true"
        data-unavailable={href}
        className={buttonClasses(variant, surface, `${className} pointer-events-none cursor-not-allowed opacity-50`)}
      >
        {children}
        {arrow}
        <span className="sr-only"> (not yet available)</span>
      </span>
    );
  }
  return (
    <Link href={href} className={buttonClasses(variant, surface, className)}>
      {children}
      {arrow}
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
