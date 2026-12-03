"use client";

/**
 * Trust-strip counter (Addendum 2: "Animate the counters once, when they first
 * scroll into view").
 *
 * The server renders the final value, so the figure is correct before
 * JavaScript loads and no counter ever sits at 0. The count-up only runs for a
 * counter that starts off screen, once, as it scrolls into view, and never
 * with reduced motion. Screen readers get the final value only.
 */
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion/gsap";

const format = (n: number) => new Intl.NumberFormat("en-IN").format(n);

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  suffixClassName = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  suffixClassName?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return; // already visible: keep the final value

    const ctx = gsap.context(() => {
      const count = { n: 0 };
      gsap.to(count, {
        n: value,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onStart: () => setShown(0),
        onUpdate: () => setShown(Math.round(count.n)),
      });
    });
    return () => ctx.revert();
  }, [value]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {prefix}
        {format(shown)}
        <span className={suffixClassName}>{suffix}</span>
      </span>
      <span className="sr-only">
        {prefix}
        {format(value)}
        {suffix}
      </span>
    </>
  );
}
