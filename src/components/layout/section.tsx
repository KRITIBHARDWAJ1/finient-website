import type { ReactNode } from "react";
import { Container } from "./container";

type Tone = "white" | "cream" | "navy";

const TONES: Record<Tone, string> = {
  white: "bg-white text-navy",
  cream: "bg-cream text-navy",
  // `surface-dark` switches the focus outline to gold for contrast on navy (globals.css).
  navy: "surface-dark bg-navy text-cream",
};

/** A full-width page band with consistent vertical spacing. */
export function Section({
  children,
  tone = "white",
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-20 ${TONES[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
