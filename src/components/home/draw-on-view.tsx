"use client";

/**
 * Fills the `.draw-bar` bars inside it when they scroll into view, once.
 * The server renders the bars full, so without JavaScript, with reduced
 * motion, or when the block is already on screen, they are simply shown.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/motion/gsap";

export function DrawOnView({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.dataset.draw = "waiting";
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        el.dataset.draw = "drawn";
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
