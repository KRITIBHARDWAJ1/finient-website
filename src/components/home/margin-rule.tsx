"use client";

/**
 * A gold ledger rule down the left margin of the bands it wraps, drawn to
 * match how far the visitor has read. Decorative; wide screens only, and
 * absent under reduced motion.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion/gsap";

export function MarginRule({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!root.current || !line.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 65%", end: "bottom 65%", scrub: 0.5 } },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative">
      <span
        ref={line}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 hidden w-0.5 origin-top bg-gold motion-reduce:!hidden xl:block"
        // Just inside the page container's left edge: 80rem is its max width.
        style={{ left: "max(0.75rem, calc((100vw - 80rem) / 2 + 0.75rem))" }}
      />
      {children}
    </div>
  );
}
