import type { ReactNode } from "react";
import { Container } from "./container";

type Tone = "white" | "cream" | "navy";

const TONES: Record<Tone, string> = {
  white: "bg-white text-navy",
  cream: "bg-cream text-navy",
  // `surface-dark` switches the focus outline to gold for contrast on navy (globals.css).
  navy: "surface-dark bg-navy text-cream",
};

/**
 * A full-width page band. Generous, consistent vertical rhythm (TD-27);
 * `divided` draws a hairline at the top when two bands of the same tone meet.
 */
export function Section({
  children,
  tone = "white",
  divided = false,
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  divided?: boolean;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      // scroll-mt clears the sticky in-page navigation when the band is jumped to (PageNav).
      className={`scroll-mt-12 py-20 sm:py-24 lg:py-28 ${TONES[tone]} ${divided ? "border-t border-current/10" : ""} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
