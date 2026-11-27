/**
 * Link that only links when its target page exists (TD-24). Otherwise it
 * renders the same text, unlinked, so nothing 404s and the design stays as is.
 * `data-unavailable` lets QA find every link still waiting for its page.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { isRouteLive } from "@/lib/routes";

export function SmartLink({
  href,
  className = "",
  unavailableClassName = "",
  onClick,
  hideWhenUnavailable = false,
  children,
}: {
  href: string;
  className?: string;
  /** Extra classes for the unlinked state (e.g. remove hover cues). */
  unavailableClassName?: string;
  onClick?: () => void;
  /** For "go somewhere" links (arrow links): render nothing until the page exists. */
  hideWhenUnavailable?: boolean;
  children: ReactNode;
}) {
  if (!isRouteLive(href) && hideWhenUnavailable) return null;
  if (isRouteLive(href)) {
    return (
      <Link href={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    // pointer-events-none: no hover cues, so unlinked text never reads as a working link.
    <span data-unavailable={href} className={`${className} ${unavailableClassName} pointer-events-none`}>
      {children}
      <span className="sr-only"> (page not yet available)</span>
    </span>
  );
}
