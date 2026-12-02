import type { ReactNode } from "react";

type Surface = "white" | "cream" | "navy";

const SURFACES: Record<Surface, string> = {
  white: "border border-navy/10 bg-white text-navy",
  cream: "border border-navy/[0.07] bg-cream text-navy",
  navy: "surface-dark border border-cream/10 bg-navy text-cream",
};

/**
 * Base card (TD-27): near-square corners and a hairline border, no resting
 * shadow. `as="article"` for self-contained items (a service, a person).
 * Set `interactive` when the card contains one stretched link, so the whole
 * card is clickable: the border darkens and a gold rule draws in along the top.
 */
export function Card({
  children,
  as: Tag = "div",
  surface = "white",
  interactive = false,
  className = "",
}: {
  children: ReactNode;
  as?: "div" | "article" | "li";
  surface?: Surface;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <Tag
      className={`relative flex flex-col rounded-sm p-7 ${SURFACES[surface]} ${
        interactive
          ? "transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:origin-left before:scale-x-0 before:bg-gold before:transition-transform before:duration-300 before:content-[''] hover:border-navy/30 hover:before:scale-x-100 focus-within:border-navy/30 focus-within:before:scale-x-100"
          : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
