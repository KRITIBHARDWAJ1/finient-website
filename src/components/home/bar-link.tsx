/**
 * A text link that ends in a short gold bar, which lengthens on hover. Renders
 * nothing until its target page exists, like every "go somewhere" link.
 */
import type { ReactNode } from "react";
import { SmartLink } from "@/components/ui/smart-link";

export function BarLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <SmartLink
      hideWhenUnavailable
      href={href}
      className={`group inline-flex min-h-12 items-center gap-3 font-semibold [font-stretch:105%] ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="capsule h-2 w-7 bg-gold transition-transform duration-300 group-hover:scale-x-[1.7] motion-reduce:transition-none"
      />
    </SmartLink>
  );
}
