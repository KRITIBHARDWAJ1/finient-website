"use client";

/**
 * The hero section, plus its opening sequence on the first visit of a session:
 * the logo's six bars grow in on navy, then sweep right and uncover the film;
 * the headline rises line by line; the Sample MIS card settles and its bars fill.
 *
 * Only the cover, the headline lines and the card animate. The sub-head and
 * buttons are in place and clickable from the first frame, and nothing blocks
 * the page. Whether the sequence plays is decided before paint (hero-intro.ts);
 * here the timeline takes over and, when it ends, every inline style is reverted.
 */
import { useEffect, useRef, type ComponentProps } from "react";
import { HERO_INTRO_ATTRIBUTE, markIntroPlayed } from "@/lib/motion/hero-intro";
import { gsap } from "@/lib/motion/gsap";

/** Past this point (ms since navigation) the hero is already on screen; starting the sequence would replay it. */
const LATEST_START = 2500;

export function HeroIntro({ children, ...props }: ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.getAttribute(HERO_INTRO_ATTRIBUTE) !== "play") return;
    try {
      markIntroPlayed(window.sessionStorage);
    } catch {
      // sessionStorage itself can throw when storage is blocked; the intro may then replay.
    }
    const finish = () => html.removeAttribute(HERO_INTRO_ATTRIBUTE);
    if (performance.now() > LATEST_START) return finish();

    html.setAttribute(HERO_INTRO_ATTRIBUTE, "running");
    let done = false;
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            done = true;
            finish();
            ctx.revert();
          },
        })
        .fromTo("[data-intro-bar]", { scaleX: 0 }, { scaleX: 1, duration: 0.35, stagger: 0.04 })
        .to("[data-intro-band]", { x: (_: number, band: HTMLElement) => band.offsetWidth, duration: 0.7, stagger: 0.04, ease: "power2.inOut" }, 0.3)
        .fromTo('[data-intro-part="line"]', { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, duration: 0.6, stagger: 0.1, ease: "power4.out" }, 0.85)
        .fromTo('[data-intro-part="card"]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 1.35)
        .fromTo("[data-intro-share]", { scaleX: 0 }, { scaleX: 1, duration: 0.5, stagger: 0.05 }, 1.5);
    }, ref);

    return () => {
      ctx.revert();
      // Unmounted mid-sequence (or React's development double effect): let a remount play it.
      if (done) finish();
      else html.setAttribute(HERO_INTRO_ATTRIBUTE, "play");
    };
  }, []);

  return (
    <section ref={ref} {...props}>
      {children}
    </section>
  );
}
