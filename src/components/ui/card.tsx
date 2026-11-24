import type { ReactNode } from "react";

type Surface = "white" | "cream" | "navy";

const SURFACES: Record<Surface, string> = {
  white: "border border-navy/10 bg-white text-navy",
  cream: "border border-navy/5 bg-cream text-navy",
  navy: "surface-dark bg-navy text-cream",
};

/**
 * Base card. `as="article"` for self-contained items (a service, a person).
 * Set `interactive` when the card contains one stretched link, so the whole
 * card is clickable and shows the focus ring (see ServiceCard).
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
      className={`relative flex flex-col rounded-2xl p-6 ${SURFACES[surface]} ${
        interactive ? "transition-shadow hover:shadow-md focus-within:shadow-md" : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
